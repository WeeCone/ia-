# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

French-speaking retail traders (crypto first, also forex, stocks, indices, commodities) who already chart on TradingView, Binance or MetaTrader and want a second reading before taking a position. Many capture charts on their phone. Range from beginners learning to read a chart to swing/intraday traders who want a disciplined plan (entry, stop, targets, invalidation) before clicking. (Inferred from the product, copy and session history; not formally surveyed.)

## Product Purpose

Scanzivo turns a screenshot of a price chart into a technical analysis in under a minute: trend, key levels drawn on the capture, visible patterns and indicators, and a directive verdict. Success: the trader leaves with one clear, numbered plan (or an explicit "wait / don't trade") and keeps coming back before each trade.

## Positioning

A verdict, not a "maybe": the AI commits to the single most probable scenario and states it as an action plan (buy on confirmation, sell on confirmation, wait, or don't trade), with entry, stop, targets, reward/risk computed from the prices, and the level that would change its mind. The alternative scenario stays available but folded. It reads only what is visible on the capture and says so.

## Operating Context

- Input: a screenshot (PNG/JPEG/WebP/GIF, 5 MB max), pasted (Ctrl+V), dropped, or picked from the phone gallery; optional free-text context.
- Output: an annotated copy of the screenshot (levels drawn at their true height) plus the report; history of past analyses with their screenshots.
- Capture-quality guidance in the client area (good vs bad capture, sharpness/size checks).
- Accounts via email/password or Google; payment via Stripe.

## Capabilities and Constraints

- Free reading, reworked 2026-11-16 to make unlocking more tempting: the overall trend (what any reader sees on the chart) is now shown free in its own field, with the trend passed to the full report so it stays consistent; level lines carry a blurred price chip; the locked plan shows its real rows (entry, stop, targets, reward/risk) with hidden values; the unlock button stays in view at the bottom of the reading. Verdict, prices, scenarios and probabilities stay locked.
- No free subscription, but a free reading before paying (since 2026-10-30): a visitor drops a chart and sees the AI's general reading (trend, structure, patterns, where the levels sit, prices hidden); the plan with numbers stays locked. The free reading runs on the smallest model with a short answer (a fraction of a cent, the visible part only); the screenshot is kept 48 h and the full report is made from it once a pack is bought, told to stay consistent with the first reading. The share shown ("environ 15 %") is the reading's words over a typical full report. No practical limit on free readings (they cost a fraction of a cent): only safety nets against abuse, 3 per connection per day (30 until 2026-11-24, when one person ran ten in a row) and 3 € of AI spend per day overall (several hundred readings).
- AI cost per analysis (since 2026-11-01): a Haiku check first stops images that are not charts for under a centime, before any credit or big model. The full chart reading stays on Opus (Starter on Sonnet). The macro and news side (Pro, À vie) runs on Sonnet with web search from the asset name and timeframe, not the image, and is cached per asset, language and Paris day, so the second Pro analysis of an asset on a given day pays no news cost. Each analysis records its real cost and output tokens (`usage`), shown in the admin Analyses tab. Safety cap per call: 0,50 €.
- Packs (since 2026-10-30, structure modelled on Visifoot's: three cards, Pro highlighted; reworked 2026-11-01): Starter 10 €/mois (1 analysis per day, reduced report on the light model: verdict, plan, probability of the favoured scenario, levels; the alternative scenario, risk notes, news side and AI questions show locked with the way up to Pro; AI cost capped at 0,50 €/month), Pro 19 €/mois (unlimited full analyses with the macro and news side, highlighted on its card, plus one question a day to the AI about an analysis; at most 5 € of AI a month: each Paris day gets what is left of a 4,50 € target divided by the days left; the top model reads the first 60 % of that share, the mid-size one the rest, then the light one (with the news side from the day's cache only); a heavy user (12 analyses a day) ends up mostly on the light model, a normal one mostly on the top one. The news side runs at most 2 web searches; this step-down is disclosed in the FAQ and CGV; a 10 € ceiling only stops automated use), À vie 99 € one-off (Pro's full analysis and AI question, 30 analyses per month refilled on the 1st, no subscription; no cap on how many are sold for now). Any pack can be bought without an account (Stripe takes the email). Prices are set inline in the checkout (OFFER_PRICE_CENTS) on the existing Stripe products; Starter's product is created on first use. "Unlimited" is only said of Pro, where it is true; never list a feature that doesn't exist. The 0,99 € trial is withdrawn; customers on older offers (trial, 19,99 € or 40 € monthly, 180 € lifetime) keep their terms.
- Prices are display copy kept in sync with Stripe (src/lib/plans.ts); never invent other plans or discounts.
- Regulatory: French financial-influencer law / AMF. No promise of gains, no performance claims; "Ce n'est pas un conseil en investissement" must stay visible. Directive wording is framed as a conditional plan, never as a recommendation to a specific person.
- Languages: French (default, unprefixed URLs), English (/en) and Spanish (/es) since 2026-10-16, Japanese (/ja), Korean (/ko), Vietnamese (/vi) and Indonesian (/id) since 2026-11-12, for the whole site, client area, AI reports, payment and legal pages. Legal translations state that the French text prevails. Copy lives in src/i18n/dictionaries; the AI keeps its choice-field values in French and writes free text in the customer's language.
- Stack: Next.js 16 (App Router, cacheComponents), Tailwind v4, Firebase App Hosting; every push to main deploys.

## Brand Commitments

- Name: Scanzivo (scanzivo.com), with its current logo (gradient scan viewfinder framing candles).
- Visual identity confirmed by the owner (2026-10-15): cyan (#00d2ff) and neon green (#00f5a0) with anthracite (#0b0e14), modern sans titling (Space Grotesk), glass panels. Public site since 2026-10-15: light ground (theme-light, darker cyan/green for contrast) with large rounded dark blocks (theme-dark), floating pill nav, big tight headlines (style inspired by kickly.io, chosen by the owner). The client area (/dashboard) uses the same light ground since 2026-10-15, with a slightly darker sidebar; a theme-adaptive --warn colour replaces fixed amber text. It should feel modern and tech.
- Rejected (2026-10-15, live for a few minutes then reverted): a "chess annotation book" redesign with board green and paper white, Bodoni serif titles, chess evaluation symbols (± ∓ = ∞) and game vocabulary. The owner disliked the green, the serif fonts, the chess theme and the sober, old-fashioned feel. Do not propose these again.
- The BTC scan demo video (public/media/btc-scan.*) stays on the homepage; its analysis results are deliberately blurred.

## Evidence on Hand

- Real product output: example analyses (src/lib/demo.ts is illustrative; marketing/analyse-sidu.json is a real report on SIDU), the annotated-chart and report components.
- Demo video: public/media/btc-scan.mp4/.webm with poster.
- Photos supplied by the owner (rights to be confirmed by the owner): public/media/hero-bull.jpg (hero), public/media/nyse-facade.jpg (faded background of the pricing section, cropped to the facade without people or shop banners).
- Customer reviews: none published yet. Real approved reviews appear automatically when they exist; never fabricate testimonials, user counts, accuracy rates or performance figures.

## Product Principles

1. Commit to one answer: every surface should feel decisive, including the honest "attendre".
2. Show the work on the trader's own chart: levels drawn where they really are beat abstract claims.
3. Honest by construction: visible-only analysis, estimates labelled as estimates, price and limits stated upfront.
4. Fast to first result: capture, drop, read in under a minute, on desktop and phone.

## Accessibility & Inclusion

WCAG 2.1 AA contrast and keyboard access on public pages; meaning never carried by bull/bear colour alone (labels accompany colours).
- No packs and no prices on the landing page, in its header or footer, or in the blog's call to action (since 2026-11-01): the visitor sees them only once a chart is dropped and read (free reading, then the packs). /pricing stays for signed-in customers and is not indexed; the home page's structured data carries no offers.
- SEO (2026-11-01): share images drawn per page ([lang]/og and blog/[slug]/og routes, at clean URLs), Open Graph and X cards on every page, Organization / WebSite / SoftwareApplication / FAQ data on the home page, Blog and BlogPosting data on the blog, hreflang with x-default, articles linked to each other in their text (`[texte](/blog/slug)`) and in "À lire aussi" (the next three, wrapping round), the blog in the header.
- News side removed for good (2026-11-17, owner's request): no web search, no macro/news section in reports, no mention in packs, FAQ, terms, gold page, blog or llms.txt. Pro = unlimited full analyses (both scenarios, risk management) and one AI question a day; Starter = reduced report. Reports made earlier no longer show a news section. Any earlier line above that describes the news side, its caching or its 5 € step-down is historical.
- Report language (2026-11-17): a report stores the language its text was written in (`locale`, the page language when it was made) and is shown whole in that language (labels, buttons, the AI question), so one report never mixes two languages. Reports made before this have no `locale` and follow the page.
- À vie unlimited (2026-11-18, owner's request): the lifetime pack is now unlimited like Pro (personal, non-automated use; same 5 € AI cost ceiling), not 30 analyses a month. Earlier lines about its 30 monthly analyses are historical.
- Marketing e-mails (2026-11-19, owner's request): reminders to accounts that have not bought a pack, only for accounts that opted in (unticked box at sign-up, or the yes/no question in the dashboard); two mails (24 h and 3 days after sign-up, once each), every mail with an unsubscribe link and List-Unsubscribe headers; sent by POST /api/cron/relances, run daily by a scheduler with the secret CRON_SECRET (not set yet: the route answers 404 until it is). Account and payment e-mails are not concerned. Free readings carry no identity, so they cannot be reminded. The legal pages still lack the company's identity and address.
- Read-only ops access (2026-11-11): /api/ops/customer, /api/ops/today and /api/ops/visits (anonymous visit counters by language, source, page and device; added 2026-11-14), for the owner's assistant. They only read, and answer 404 without the token held in the App Hosting secret opsReadToken (rotate it with firebase apphosting:secrets:set opsReadToken, then redeploy: a secret is read at rollout).
- News cache key (2026-11-11): the ticker only (`assetKey`: what precedes the first bracket or comma, letters and digits), since the reading names the same chart several ways ("XAU/USD (Gold / US Dollar, OANDA)", "XAUUSD (Gold/USD, OANDA)"); before, each spelling re-ran the web search.
- Asian languages (2026-11-12): full site, AI reports, news side and chat in ja/ko/vi/id; legal pages show the English text (reference translation, French prevails). The 16 guides exist in every language (blog-ja/ko/vi/id.ts), adapted rather than word for word: local currency in examples, local time for releases, the local regulator in the bot-scam guide (FSA, FSS/"fine", SSC, OJK/Bappebti). Japanese reading time counts characters (500 a minute). CJK text falls back to system fonts; Vietnamese uses the web fonts' vietnamese subset.
- Local currencies (2026-11-12): the ja/ko/vi/id sites show and charge yen, won, dong and rupiah (OFFER_PRICES in plans.ts, set for purchasing power: JP/KR about the euro value, VN/ID about 40 % lower; fr/en/es stay in euros). Checkout lines use the visitor's language's currency; a customer Stripe already bills in another currency falls back to euros; the one-click upgrade keeps the subscription's own currency. Stripe amounts: yen, won and dong in whole units, euros and rupiah in hundredths (toStripeAmount). The admin's revenue counters convert with rough fixed rates (approxEur), for information only.
- Gold page (2026-11-12, council's advice): scanzivo.com/gold and /en/gold under the Scanzivo brand (no sub-brand, no other domain, slug /gold everywhere, the local word in titles); other languages to follow if Search Console shows traffic. Content in src/content/gold.ts: the 1H/15m/5m routine, an illustrative reading clearly labelled as made up, what the analysis takes into account on gold, the Pro news side, tools, limits, the CFD risk warning, a FAQ; no price. Backed by real behaviour: when the first look reads gold, analyzeChart adds GOLD_RULES (round numbers, sessions, US data, stops beyond noise) and the news side prioritises the Fed, US CPI/NFP, the dollar, real yields, central-bank buying and ETF flows (isGold in analysis.ts). Linked from the header, the footer and three FR/EN guides. Decision rule: if within 8-12 weeks /gold brings more sign-ups than the home page, consider a 'Scanzivo Gold' offer.
- Gold angle (2026-11-12): the gold page exists in all 7 languages (slug /gold, local word in titles: oro, ゴールド, 금, vàng, emas), titled as a specialised analysis ("spécialisée", never "expert" or "best"), with a lede under the H1; a box on every home page sends gold traders to it; a report whose asset is gold carries a "specialised gold analysis" badge; the economic-calendar guide links to it in every language.
- Models (2026-11-12, owner's request: cost first): every chart is read by Haiku on every pack, and the AI chat answers on Haiku; the news side stays on Sonnet with web search, once a day per asset, shared. The daily/monthly model step-down of Pro is gone; the FAQ, terms and gold page no longer mention a 'most advanced model'. Pro's 5 € ceiling remains as an anti-automation stop.

## Free reading kept across payment (2026-11-19)
- The checkout sends the free reading's id (`previewId`) to the server, stored in the Stripe session metadata (`pv`). After payment (confirm route, guest claim, webhook) the server notes it on the account (`users.pendingPreviewId`); the dashboard claims it by itself. The claim is idempotent (same report back, one credit), and the browser's own memory (sessionStorage) stays as a second path.
- In-app browsers (Instagram, TikTok, Facebook, Snapchat, LINE, WeChat) get Stripe's own page instead of the embedded form.
- The free-reading dialog is full screen on phones.
- Google tags in the page head (GTM-PH9GSV3Q and AW-18582142412 via gtag.js), consent mode "denied" until the cookie banner is accepted.

## Report language, 2026-11-24
- Each account has a report language (`users.reportLocale`): chosen with the picker above the composer on the dashboard, defaults to the browser's language, else the page's. Reports (and the free reading unlocked after payment) are written in it, whatever version of the site is open.
- A finished report can be shown in another language from a picker above it: `/api/analyses/[id]/translate` translates the free texts with the light model (a fraction of a cent), keeps the result in `analyses/{id}.translations.<locale>` so asking again is free, and never changes the original. Prices, numbers, asset, time frame and choice fields are kept as they are. 20 new translations a day per account. The AI Q&A then answers in the language shown.

## Funnel steps in the audience stats (2026-11-23)
- New anonymous counters, credited to the visit's source and campaign like sign-ups and purchases: `upload` (chart dropped, dialog opened), `reading` (free reading shown), `unlock` (click to unlock / see packs). They count steps, not people.
- Shown in the admin "Visites" tab (sources and campaigns tables, new columns, "Visite → lecture" rate) and in the read-only /api/ops/visits (`funnel`, `funnelBySource`, `funnelByCampaign`).
- Device: the browser now sends a touch/narrow-screen hint; a visit is "mobile" if either the user agent or the hint says so (an iPad in "desktop site" mode used to count as a computer).

## Free reading made more visible on the landing (2026-11-25)
- The hero's button now says "Lecture gratuite" (free reading) in all 10 languages instead of "Analyser"; the "free, no card, no sign-up" line sits under the bar, larger, with a check mark. On phones the bar is two rows (prompt, then a full-width button).
- "Try it with an example chart" under the bar (signed-out visitors only): a made-up chart (src/assets/media/example-chart.png, titled EXEMPLE / USD, fictitious data) goes through the normal free reading, so it costs a reading and counts in the daily limit and in the stats like any capture.

## Black Friday 2026 (2026-11-27 to 2026-11-30)
- Starter's first month at a tenth of the price (1 € on the euro grid; 150 yen, 1 490 won, 14 900 dong, 9 900 rupiah, 3,99 R$), then the normal price, cancel any time. Shown on the Starter card (badge "Black Friday · jusqu'au 30 nov.", the promo price, "puis 10 €/mois, sans engagement") in the packs and in the payment window, in the 10 languages. Not on the landing page (no price there).
- Mechanism: a Stripe coupon `BLACKFRIDAY2026STARTER` (percent off, first invoice only, `redeem_by` = the end), created by the checkout route the first time it is needed (src/lib/promo.ts, promo-server.ts); the session metadata carries `promo: "bf2026"`. Ends Monday 30 Nov at midnight Paris (23:00 UTC): the screens go back to the normal price by themselves (the clock is read in the browser) and Stripe refuses the coupon.
- To retire it early: remove the `blackFridayActive` uses (packs, payment window, checkout route) or delete the coupon in Stripe.

## Blog, 10 new French guides (2026-11-27)
- analyse-multi-unites-de-temps, atr-volatilite-et-stop-loss, analyser-un-graphique-tradingview, price-action-pour-debutants, journal-de-trading, psychologie-du-trading, analyse-technique-forex, analyse-technique-ethereum, ichimoku-kinko-hyo, swing-trading-ou-day-trading (files src/content/blog-fr-4a..4e.ts). Aimed at searches near the Google Ads keyword plan (read a chart, TradingView, support/resistance, multi-time frame, forex, Ethereum). Each: 1 000-1 350 words, question-style h2, internal links to existing guides, one mention of Scanzivo, the investment warning at the end. French only for now; the other languages are not translated yet.

## Default pack on phones (2026-12-08)
- The pack switcher (phones and the free-reading dialog) opens on Starter (10 €/month) instead of Pro, with a filled button for the pack shown; Pro and À vie are one tap away. On wider screens the three cards are shown as before (Pro still highlighted). Reason: the first price seen decides whether a visitor goes on (19 clicks on "Débloquer", 3 payments started); a guess to be read in the step counters, not a measured fact.

## SEO « logiciel de trading IA » (2026-12-09)
- L'expression « logiciel de trading IA » (et ses équivalents : AI trading software, software de trading con IA, KI-Trading-Software…) est dans la meta description d'accueil des 10 langues, le JSON-LD SoftwareApplication et llms.txt.
- Toujours accompagnée de la précision « lit vos graphiques / ne passe aucun ordre » : l'intention de recherche courante est le robot automatique, que Scanzivo n'est pas.
- 8 nouveaux guides FR (src/content/blog-fr-5a..5d.ts) autour de ce mot-clé.

## Prix ×2 (2026-12-18)
- Test du marché américain, demandé par le propriétaire : toutes les grilles de prix doublées (OFFER_PRICES dans src/lib/plans.ts) : € 20 / 38 / 198, ¥ 3 000 / 5 960 / 29 600, ₩ 29 800 / 55 800 / 278 000, ₫ 298 000 / 558 000 / 2 980 000, Rp 198 000 / 378 000 / 1 980 000, R$ 79,8 / 139,8 / 699,8.
- Les abonnés existants gardent leur prix (leur abonnement Stripe n'est pas touché). L'admin estime leur chiffre d'affaires avec LEGACY_PRICE_EUR (10 / 19 / 99 €).
- Un abonné Starter qui passe en Pro en un clic paie le nouveau prix Pro.
- Pas de devise USD pour l'instant : les visiteurs américains paient en euros.
## Visites venant des IA (2026-12-16)
- Déjà en place : robots.txt nomme les robots OpenAI/Perplexity/Claude/Google/Apple ; track.ts range chatgpt.com (referrer ou utm_source), perplexity, claude, gemini, copilot, mistral sous leur nom dans funnelBySource (admin/ops).
- Ajouté : IndexNow (clé public/ca2afe6be8bb60cc0c94910a6da95625.txt + scripts/indexnow.mjs) pour prévenir Bing, dont dépend la recherche de ChatGPT. À lancer après chaque déploiement : `node scripts/indexnow.mjs`.
- À faire côté propriétaire : créer le compte Bing Webmaster Tools et y envoyer le sitemap.

## Visiteurs distincts des lectures gratuites (2026-12-18)
- Admin > Lectures gratuites : « Visiteurs » par jour (une empreinte anonyme par adresse et par jour, collection previewLimits), répartition 1 / 2 / 3 lectures et nombre de visiteurs ayant atteint la limite. Lecture seule, aucune donnée personnelle. Limites : plusieurs personnes derrière une adresse comptent pour une ; une même personne un autre jour recompte.

## Test Starter à 1 € par e-mail (2027-01)
- Offre : 1er mois du Starter à 5 % du prix (1 € sur la grille euro, coupon 95 %, une seule facture), code STARTER1 saisi au paiement, jusqu'au 31/01/2027 à minuit (Paris). Coupon Stripe STARTER1-2027 limité au produit Starter, créé à la demande par src/lib/promo-server.ts (starterTestCode). Le champ « code promo » est désormais affiché dans le paiement Stripe pour tous les packs (le coupon ne vaut que pour Starter).
- Envoi : POST /api/cron/starter-test (Bearer CRON_SECRET, introuvable sans ce secret). ?dry=1 compte, ?to=adresse&l=fr envoie une copie de test, sans paramètre envoie pour de bon (200 comptes max par passage, une fois par compte : starterTestAt).
- Public : uniquement les comptes avec marketingConsent=true et sans achat (ni plan ni client Stripe), lien de désinscription dans chaque mail. Les anciens clients sans accord sont exclus (le texte « vous avez accepté de recevoir nos conseils » serait faux pour eux).
- Textes dans marketing.starterTest, 10 langues.
- À faire côté propriétaire : créer le secret cronSecret (Secret Manager, 32 caractères ou plus), puis ajouter CRON_SECRET dans apphosting.yaml (sans le secret, le déploiement échouerait).
