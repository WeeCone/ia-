import "server-only";
import { BLACK_FRIDAY, STARTER_TEST } from "./promo";
import { productFor } from "./stripe-products";
import { getStripe } from "./stripe";

/**
 * The Stripe coupon behind the Black Friday offer, made the first time it is needed: a percentage off the first invoice
 * only, valid until the offer's end whatever the code does (Stripe refuses it afterwards).
 */
let coupon: Promise<string> | undefined;

export function blackFridayCoupon() {
  coupon ??= (async () => {
    const stripe = getStripe();
    try {
      return (await stripe.coupons.retrieve(BLACK_FRIDAY.couponId)).id;
    } catch {
      return (
        await stripe.coupons.create({
          id: BLACK_FRIDAY.couponId,
          name: "Black Friday – Starter, 1er mois",
          percent_off: BLACK_FRIDAY.percentOff,
          duration: "once",
          redeem_by: Math.floor(BLACK_FRIDAY.endsAt / 1000),
        })
      ).id;
    }
  })().catch((err) => {
    coupon = undefined;
    throw err;
  });
  return coupon;
}

/**
 * The code behind the Starter test e-mail, made the first time the mailing runs: a coupon (first invoice only, Starter
 * product only, expires with the offer) and the customer-facing promotion code that carries it. Returns the code.
 */
export async function starterTestCode() {
  const stripe = getStripe();
  try {
    await stripe.coupons.retrieve(STARTER_TEST.couponId);
  } catch {
    await stripe.coupons.create({
      id: STARTER_TEST.couponId,
      name: "Test Starter, 1er mois",
      percent_off: STARTER_TEST.percentOff,
      duration: "once",
      redeem_by: Math.floor(STARTER_TEST.endsAt / 1000),
      applies_to: { products: [await productFor("starter")] },
    });
  }
  const found = await stripe.promotionCodes.list({ code: STARTER_TEST.code, active: true, limit: 1 });
  if (!found.data[0]) {
    await stripe.promotionCodes.create({
      promotion: { type: "coupon", coupon: STARTER_TEST.couponId },
      code: STARTER_TEST.code,
      expires_at: Math.floor(STARTER_TEST.endsAt / 1000),
    });
  }
  return STARTER_TEST.code;
}
