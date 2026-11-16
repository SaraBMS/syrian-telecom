# Content gaps — information Syrian Telecom needs to supply

The site was built only from the current-site screenshots and the two assessment PDFs. Nothing
below was invented. Where a fact is missing, the UI tells the customer where to get it
(199 / service centres) instead of showing a made-up value. Fill these in and the UI picks them up.

| # | Gap | Where it goes | Current behaviour |
|---|---|---|---|
| 1 | **Official logo as vector** (SVG), plus an approved **reversed version** for dark backgrounds and a **horizontal lockup** | `src/assets/`, then `src/components/Logo.tsx` | The supplied 554 px JPEG is used with its white backdrop removed, always on a light surface (header capsule, footer plate) |
| 2 | **FiberNet speeds** for Lite, VIP, VIP+ (only Premium "up to 100 Mbps" is confirmed) | `src/content/catalog.ts` → `speedMbps` | "Confirmed when you check availability" |
| 3 | **FiberNet monthly prices**, installation and router costs, contract terms, FTTH/FTTB per tier | `catalog.ts` → `monthlyPriceSyp`, `installation`, `router`, `contract`, `technology` | Same pending note |
| 4 | **Best-for labels and the recommender mapping** (need → tier) | `catalog.ts` → `bestFor`, `needs`, `householdSizes` | Taken from the assessment deck's illustrative table; labelled as a suggestion in the UI. **ST must confirm.** |
| 5 | Tarassul ADSL **new tariff figures** | ADSL page | Notice that tariffs changed; routes to 199 |
| 6 | Landline **call-rate tables** (local / international, incl. the 2023-04-01 revision) and the list of **landline features** | Fixed line page | Dated notice + 199 / service centre |
| 7 | Business: POP direct-access speeds/pricing, leased-circuit capacities/terms, contents of "business features" and "other services", any sales channel besides 199 | Business page | Section structure + 199 / service centre |
| 8 | **Service-centre directory** (governorate, address, hours, coordinates) | Centres page | Head office only (Damascus – Mazzeh – Fayez Mansour St.) + 199 |
| 9 | **External URLs**: bill-payment portal, Tarassul self-service, services app (Android / iOS) | `src/content/site.ts` → `externalLinks` | Each shows the offline route; buttons appear automatically when a URL is set |
| 10 | Social handles for Instagram, Telegram, YouTube (only Facebook `syriantelecomcompany` was legible) | `site.ts` → `contact.social` | Only Facebook is shown |
| 11 | About: vision & mission text, CSR programmes, HR / vacancies, activities, tender documents, press releases, interviews | About page | One factual line per section + contact route |
| 12 | Existing **FAQ** text | FAQ page | Only questions answerable from confirmed facts or site functions |
| 13 | **News bodies and dates** (only 2023-04-01 is known) | `src/content/news.ts` | Headline + link to where the customer acts on it |
| 14 | Reporting channel for the **"معاً نحميها" campaign** | Home, Support | Assumed 199 — confirm |
| 15 | **Account**: registration flow, password reset, what an account can manage | Account page | Sign-in form (integration point); "ask at a service centre or call 199" |
| 16 | **Complaint / request stages** and what happens after submission | Complaint + Track pages | Proposed stages (received → assigned → in progress → resolved → closed) — confirm with operations |
| 17 | How a customer **applies** for FiberNet / ADSL (online subscription is not verified) | Journey copy across the site | "At a service centre or by calling 199" |
| 18 | Landline **number formats** accepted by billing | `src/services/integrations.ts` → `isValidLandline` | Assumes `0` + 8–9 digits |
| 19 | **High-resolution photography** (≥ 2560 px wide) and imagery for homes, devices, service centres | `src/assets/` | The three supplied 1331 px images are reused across sections; the hero softens slightly on screens wider than ~1600 px |

## Brief vs. source conflict

The brief asks for "the brand's red" as the accent. Every source (logo, current site, both PDFs)
shows Syrian Telecom as **navy blue and orange**. The design keeps the real navy/orange identity.
If a red brand refresh is intended, change the tokens in `src/styles/tokens.css`.
