import { FieldValue } from "firebase-admin/firestore";
import { timingSafeEqual } from "node:crypto";
import { connection } from "next/server";
import { sendStarterTestEmail } from "@/lib/email";
import { adminAuth, adminDb } from "@/lib/firebase-admin";
import { unsubscribeUrl } from "@/lib/marketing";
import { STARTER_TEST } from "@/lib/promo";
import { starterTestCode } from "@/lib/promo-server";
import { appUrl } from "@/lib/stripe";
import { DEFAULT_LOCALE, hasLocale } from "@/i18n/config";

/** Bearer secret of the scheduler (CRON_SECRET), the same as the reminders'. Without it set, the route answers as if it did not exist. */
function authorised(request: Request) {
  const expected = process.env.CRON_SECRET?.trim();
  if (!expected || expected.length < 32) return false;
  const given = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim() ?? "";
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Sends the Starter test offer (first month at 5 % of the price, code STARTER1) once to each account that agreed to
 * receive offers (marketingConsent) and has not bought. Each account gets it once (starterTestAt). Run by hand:
 *   ?dry=1            lists how many would receive it, sends nothing (and creates nothing at Stripe);
 *   ?to=a@b.c[&l=fr]  sends one test copy to that address, in that language, with no unsubscribe link of a real account;
 *   (neither)         sends for real, up to 200 accounts per run (run again for the rest).
 */
export async function POST(request: Request) {
  await connection();
  if (!authorised(request)) return new Response(null, { status: 404 });
  if (Date.now() > STARTER_TEST.endsAt) return Response.json({ error: "L'offre est terminée." }, { status: 410 });
  const params = new URL(request.url).searchParams;
  const base = appUrl(request);

  const to = params.get("to");
  if (to) {
    const lang = params.get("l");
    const locale = hasLocale(lang) ? lang : DEFAULT_LOCALE;
    const sent = await sendStarterTestEmail(to, null, await starterTestCode(), base, locale, `${base}/`);
    return Response.json({ test: true, to, locale, sent });
  }

  const dry = params.get("dry") === "1";
  const snap = await adminDb.collection("users").where("marketingConsent", "==", true).get();
  const result = { consenting: snap.size, sent: 0, skipped: 0, failed: 0, dry };
  const code = dry ? STARTER_TEST.code : await starterTestCode();
  let batch = 0;

  for (const doc of snap.docs) {
    const data = doc.data();
    const bought = data.plan !== "none" || Boolean(data.stripeCustomerId);
    if (bought || data.starterTestAt || typeof data.unsubscribeToken !== "string" || batch >= 200) {
      result.skipped++;
      continue;
    }
    if (dry) {
      result.sent++;
      continue;
    }
    const user = await adminAuth.getUser(doc.id).catch(() => null);
    if (!user?.email) {
      result.skipped++;
      continue;
    }
    batch++;
    const locale = hasLocale(data.locale) ? data.locale : DEFAULT_LOCALE;
    // Claimed before sending, so a second run never sends the same mail twice; released if the send fails.
    await doc.ref.update({ starterTestAt: FieldValue.serverTimestamp() });
    const ok = await sendStarterTestEmail(user.email, user.displayName ?? null, code, base, locale, unsubscribeUrl(base, doc.id, data.unsubscribeToken, locale));
    if (ok) result.sent++;
    else {
      result.failed++;
      await doc.ref.update({ starterTestAt: FieldValue.delete() });
    }
  }
  return Response.json(result);
}
