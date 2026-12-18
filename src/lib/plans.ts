import type { Locale } from "@/i18n/config";
import { getCurrencyOverride } from "./currency-choice";
export type Plan = "none" | "starter" | "monthly" | "lifetime";
/** What can be bought: Starter and Pro (stored as "monthly") are monthly subscriptions, À vie a one-off payment. */
export type Offer = Exclude<Plan, "none">;

/**
 * The paid trial (0,99 € for 3 days) is no longer sold since 2026-10-30. Kept for subscriptions started before:
 * their first invoice opened TRIAL_CREDITS analyses.
 */
export const TRIAL_DAYS = 3;
export const TRIAL_CREDITS = 1;

/**
 * Hard ceiling on what one customer can cost in AI calls per calendar month, in euros, by plan.
 * Every call is priced from its real token usage and recorded on the user; once the ceiling is near, analyses stop until next month.
 */
// Starter: its analyses run on the light model (about 1 centime each), so a month of daily analyses stays under 0,50 €.
// Pro: unlimited analyses on the light model; the 5 € ceiling is only reached by automated use.
const BUDGET_EUR: Record<Plan, number> = { none: 7, starter: 0.5, monthly: 5, lifetime: 5 };
export const budgetFor = (plan: Plan | undefined) => BUDGET_EUR[plan ?? "none"] ?? BUDGET_EUR.none;
/** The highest of the ceilings, for the admin's spend warnings. */
export const MONTHLY_BUDGET_EUR = Math.max(...Object.values(BUDGET_EUR));

/** Typical cost of one analysis, in euros (measured on real reports; keep it pessimistic). */
export const ANALYSIS_COST_EUR = 0.2;

/**
 * Worst case for a single analysis: the chart reading (16 000 output tokens at Opus prices, plus the image and prompt,
 * about 0,34 €), its news side on the mid-size model (up to 2 web searches and their results read as input, 6 000 output
 * tokens, about 0,15 €) and the light model's first look. An analysis only starts if this much budget is left, so the
 * ceiling is never crossed.
 */
export const MAX_CALL_COST_EUR = 0.5;
/** Worst case for an analysis on the light model (16 000 output tokens, image, first look). */
export const LIGHT_MAX_CALL_COST_EUR = 0.03;

/** The monthly credits older accounts were granted (À vie had 30 a month until 2026-11-18, when it became unlimited). */
export const MONTHLY_CREDITS = 30;
/** Pro and À vie have no analysis count (for personal, non-automated use; their cost ceiling stops automated use). */
export const isUnlimited = (plan: Plan | undefined) => plan === "monthly" || plan === "lifetime";
/** Starter: analyses per day. */
export const STARTER_DAILY_CREDITS = 1;

export const OPUS_MODEL = "claude-opus-5-5";
export const SONNET_MODEL = "claude-sonnet-5-5";
export const HAIKU_MODEL = "claude-haiku-5-5";

/**
 * Every chart is read by the light model, on every pack (since 2026-11-12, at the owner's request: cost first; a chart
 * reading costs about 0,3 centime). The news side (web search, mid-size model) was withdrawn on 2026-11-17, also at
 * the owner's request. Pro stays unlimited; its 5 € ceiling (BUDGET_EUR) only stops automated use.
 */
export function analysisSetup(_plan?: Plan, _spentEur?: number, _dayEur?: number) {
  return { model: HAIKU_MODEL, maxCost: LIGHT_MAX_CALL_COST_EUR };
}

/** Which offers can ask the AI a question about an analysis (one a day). */
export const hasChat = (plan: Plan | undefined) => plan === "monthly" || plan === "lifetime";
export const CHAT_QUESTIONS_PER_DAY = 1;

/**
 * Prices by currency (doubled on 2026-12-18 to test the US market; subscribers keep their price). The euro grid applies to the French, English, Spanish, Italian and German site; the Japanese,
 * Korean, Vietnamese, Indonesian and Portuguese (Brazilian) sites show and charge their own currency, at prices set for
 * local purchasing power (Japan and Korea about the euro value, Vietnam, Indonesia and Brazil about 40 % lower). Format with formatPrice() for the visitor's language.
 */
export type Currency = "eur" | "jpy" | "krw" | "vnd" | "idr" | "brl";
export const OFFER_PRICES: Record<Currency, Record<Offer, number>> = {
  eur: { starter: 20, monthly: 38, lifetime: 198 },
  jpy: { starter: 3000, monthly: 5960, lifetime: 29600 },
  krw: { starter: 29800, monthly: 55800, lifetime: 278000 },
  vnd: { starter: 298000, monthly: 558000, lifetime: 2980000 },
  idr: { starter: 198000, monthly: 378000, lifetime: 1980000 },
  brl: { starter: 79.8, monthly: 139.8, lifetime: 699.8 },
};
export const LOCALE_CURRENCY: Record<Locale, Currency> = { fr: "eur", en: "eur", es: "eur", ja: "jpy", ko: "krw", vi: "vnd", id: "idr", it: "eur", de: "eur", pt: "brl" };
export const isCurrency = (value: string | null | undefined): value is Currency => !!value && value in OFFER_PRICES;

/** The euro grid, for the admin's estimates and the French texts. */
export const OFFER_PRICE_EUR = OFFER_PRICES.eur;
/** What existing subscribers still pay (the grid before it doubled on 2026-12-18), for the admin's revenue estimates. */
export const LEGACY_PRICE_EUR: Record<Offer, number> = { starter: 10, monthly: 19, lifetime: 99 };

/** Stripe counts yen, won and dong in whole units, euros, reais and rupiah in hundredths. */
const ZERO_DECIMAL: Currency[] = ["jpy", "krw", "vnd"];
export const toStripeAmount = (currency: Currency, amount: number) => (ZERO_DECIMAL.includes(currency) ? Math.round(amount) : Math.round(amount * 100));
export const fromStripeAmount = (currency: string, amount: number) => (ZERO_DECIMAL.includes(currency as Currency) ? amount : amount / 100);

/** The currency a language's site shows: its own, or euros for a European-Portuguese reader (chosen in the browser). */
export const currencyFor = (locale: Locale): Currency => (locale === "pt" && getCurrencyOverride() === "eur" ? "eur" : LOCALE_CURRENCY[locale]);

/** A pack's price in the currency of a language's site. */
export function offerPrice(locale: Locale, offer: Offer) {
  const currency = currencyFor(locale);
  return { currency, amount: OFFER_PRICES[currency][offer] };
}

/** Rough euro value of an amount in another currency, for the admin's revenue counters only (not for billing). */
const EUR_PER_UNIT: Record<Currency, number> = { eur: 1, jpy: 0.006, krw: 0.00065, vnd: 0.000035, idr: 0.000055, brl: 0.16 };
export const approxEur = (currency: string, amount: number) => amount * (EUR_PER_UNIT[currency as Currency] ?? 1);

export const PLAN_LABELS: Record<Plan, string> = { none: "Aucune offre", starter: "Starter", monthly: "Pro", lifetime: "À vie" };

/** Month key ("2026-10") used to refill lifetime credits once per calendar month. */
export function creditPeriod(date = new Date()) {
  return date.toISOString().slice(0, 7);
}

/** The period a plan's credits refill on: each day for Starter, each month otherwise. */
export function periodFor(plan: Plan | undefined, date = new Date()) {
  return plan === "starter" ? date.toISOString().slice(0, 10) : creditPeriod(date);
}

type CreditState = { plan?: Plan; credits?: number; creditsPeriod?: string };

/** Credits actually available: Pro and À vie are unlimited, Starter gets a fresh one each day. */
export function availableCredits({ plan, credits = 0, creditsPeriod }: CreditState) {
  if (isUnlimited(plan)) return Number.POSITIVE_INFINITY;
  if (plan === "starter" && creditsPeriod !== periodFor("starter")) return STARTER_DAILY_CREDITS;
  return credits;
}
