# Syrian Telecom website

Arabic-first, bilingual (AR / EN) rebuild of syriantelecom.com.sy, addressing the findings of the
August 2026 digital-experience assessment: responsive layouts, clean URLs, task-based journeys,
a decision-ready FiberNet catalogue, accessibility and a light first load.

## Run

```bash
npm install
cp .env.example .env.local   # optional: ST_API_BASE_URL, NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000 → redirects to /ar (or /en by Accept-Language)
npm run check                # typecheck + lint + unit tests
npm run test:e2e             # every screen in a real browser (first time: npx playwright install chromium)
npm run build && npm start   # production
docker build -t syrian-telecom-web . && docker run -p 3000:3000 -e ST_API_BASE_URL=… syrian-telecom-web
```

The site runs as a Node server (Server Actions keep the API URL and session tokens off the browser),
so it deploys to Vercel or any Docker host, not to a static host. Online transactions: see
[docs/INTEGRATIONS.md](docs/INTEGRATIONS.md). Missing business content: [docs/CONTENT_GAPS.md](docs/CONTENT_GAPS.md).

## Demo mode (until the APIs exist)

```bash
ST_DEMO_MODE=1 npm run dev
```

Every online service answers with realistic **sample data**, labelled on screen as such, so each
screen can be seen, designed and tested. It never touches the network, a real `ST_API_BASE_URL`
always wins, and a normal production build ignores it (only a design-preview build,
`NEXT_PUBLIC_PREVIEW=1`, may use it). Inputs choose the scenario:

| Try | Result |
|---|---|
| any landline ending `0000` | not found |
| any landline ending `9999` | service error (retry + 199) |
| availability: number ending even / odd | FiberNet + ADSL / nothing, ADSL suggested |
| availability by area | ADSL only |
| bill: number ending `1` / `2` / other | paid / partly paid / unpaid |
| Tarassul: number ending even / odd | port free / no port |
| complaint | reference `DEMO-…`, then trackable |
| track: reference starting `DEMO404` | not found |
| sign in | username `demo`, password `demo` |

Scenarios live in `lib/demo/fixtures.ts`; they return the same JSON as the proposed API contract,
so the real normalisers and screens run unchanged.

## Testing

| Layer | Command | Covers |
|---|---|---|
| Types + lint | `npm run typecheck`, `npm run lint` | typos, wrong types, React rule violations |
| Unit | `npm test` (Vitest, < 1 s) | validation, phone formats, normalisers, API error mapping, token refresh (10 parallel 401s → 1 refresh), demo-mode guard, Server Actions |
| End-to-end | `npm run test:e2e` (Playwright) | every page in AR + EN on desktop and mobile: 200, `lang`/`dir`, no console errors, no horizontal scroll; every state of the six services; 404s; language switch; axe WCAG 2.1 AA |
| Performance | CI: Lighthouse (`lighthouserc.json`) | performance ≥ 85, accessibility ≥ 95, LCP < 2.5 s, CLS < 0.1, TBT < 300 ms, JS < 300 KB |

### Testing commands

```bash
# everything quick, before every commit
npm run check                     # typecheck + lint + unit tests

# one layer at a time
npm run typecheck                 # TypeScript (generates Next route types first)
npm run lint                      # ESLint
npm test                          # unit tests once (Vitest)
npm run test:watch                # unit tests, re-run on every save

# end-to-end (real browser, desktop + mobile)
npx playwright install chromium   # first time only
npm run test:e2e                  # builds, starts a demo-mode server on :3200, runs every test

# end-to-end against a server you already run (faster while working)
NEXT_PUBLIC_PREVIEW=1 ST_DEMO_MODE=1 npx next dev -p 3124    # terminal 1 (demo mode is needed for the service tests)
E2E_BASE_URL=http://localhost:3124 npm run test:e2e           # terminal 2

# narrow it down
npm run test:e2e -- tests/e2e/pages.spec.ts                   # one file
npm run test:e2e -- --project=mobile                          # one device: desktop | mobile
npm run test:e2e -- -g "bill inquiry"                         # tests whose name matches
npm run test:e2e -- --ui                                      # Playwright UI: watch each step
```

Against `next dev`, the first visit to a page compiles it, so a test can occasionally time out
when the whole suite runs in parallel. Re-run that one test (`-g "…"`); against `npm run test:e2e`
(a production build) this does not happen.

CI (`.github/workflows/ci.yml`) runs all of them on every push and pull request.
When you add a page: add it to `lib/routes.ts` and it is tested automatically.
When you add a service: add its scenarios to `lib/demo/fixtures.ts` and a block to `tests/e2e/services.spec.ts`.

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 App Router (`app/[lang]/…`), React 19, TypeScript strict, `@/*` alias |
| Server state | TanStack React Query 5 (`app/providers.tsx`) |
| API layer | Server Actions → `lib/apiFetch.ts` → `lib/server/sessionAuth.ts` (httpOnly cookies, de-duplicated refresh) |
| Forms | react-hook-form + zod; the same schema validates in the browser and again in the Server Action |
| Styling | Design tokens (`styles/tokens.css`) + component CSS, Tailwind v4 utilities for new UI (no preflight) |
| Motion | CSS scroll engine (`motion/`) for the homepage, framer-motion for results, toasts (`MotionConfig reducedMotion="user"`) |
| Fonts | `next/font/google` (Alexandria, IBM Plex Sans Arabic): self-hosted, preloaded, no layout shift |
| Quality | ESLint 9, `tsc --noEmit`, Vitest, Playwright + axe, Lighthouse CI, Docker (standalone output) |

## Structure

```
app/
  [lang]/                 one folder per URL; page.tsx = metadata + render a view/feature (Server Component)
    layout.tsx            <html lang dir>, fonts, providers, site chrome
    loading.tsx error.tsx not-found.tsx
  actions/                'use server' — one file per backend domain (availability, billing, tarassul, complaints, auth)
  providers.tsx           QueryClient + MotionConfig + Toast
  sitemap.ts robots.ts
features/<name>/          transactional screens: index.tsx (UI) · schema/types/normalize (or model.ts) · hooks
views/                    content pages (Home, About, Internet…) and their CSS
components/               site chrome and shared UI (Header, Footer, ui.tsx, kit.tsx, Toast, Skeleton, ResultPanel)
hooks/                    useResultMutation, useFormErrors
lib/                      coreApi, apiFetch, result, seo, server/sessionAuth, validation/
i18n/                     config.ts (pure, server-safe) · locale.tsx (client hooks, LLink)
content/                  every fact on the site (nav, catalogue, news, official texts)
motion/  styles/  assets/  public/
proxy.ts                  locale redirect + auth gate for signed-in areas
```

## URLs

Every page has a clean, shareable URL per language, e.g. `/ar/internet/fibernet/vip-plus`,
`/en/support/track?ref=…`. The language switch keeps the current page and anchor.

## Design system in brief

- **Colour**: navy `#0B1F4D`, signal blue `#1D4DB5`, orange accent `#F29111` (fills, rings and glows;
  `#A85A00` for orange text on light), cool "sky" `#EEF3FB` for light sections.
- **Two atmospheres** (`--atmo-light`, `--atmo-dark` in `tokens.css`): pale sky sections for product
  storytelling, deep navy rounded panels for service and closing moments.
- **Type**: Alexandria (display, Arabic + Latin), IBM Plex Sans Arabic (body). Self-hosted.
- **Buttons**: primary is a navy capsule with an orange filament ring and glow (`.btn--primary`, optional
  trailing arrow via `<ButtonLink arrow>`).
- **Glass**: light glass cards (service tiles, coverage, campaign) and dark glass (hero dock, task tiles,
  package cards), each with a solid fallback where `backdrop-filter` is unsupported.
- **Layout**: CSS logical properties throughout, so RTL/LTR come from one stylesheet. The hero photo
  mirrors in Arabic so the headline always sits on the start side.

## Brand assets

| File | Use |
|---|---|
| `assets/logo.jpeg` | Official logo (source). |
| `assets/web/logo.webp` | Same logo, trimmed, white backdrop made transparent (mark unaltered). Only placed on light surfaces: header capsule, footer plate. Never recoloured. |
| `assets/full-landing.jpg` → `web/hero-city-ribbon.webp` | Homepage hero. |
| `assets/landingpage-img.jpg` → `web/city-dusk.webp` | Internal page heroes, FiberNet feature panel, news cards, coverage art. |
| `assets/landing-vector.png` → `web/ribbon.webp` | Light-ribbon motif: feature panel, packages, customer-service panel, news card. |

Originals are kept; the WebP derivatives cut image weight from ~2.3 MB to ~300 KB.

## Homepage

Follows the design reference's composition (`views/Home.tsx`):

1. **Hero**: dusk photograph with the ribbon, "Connecting a better tomorrow", glass dock of six tasks.
2. **Internet**: FiberNet feature with a layered photo + ribbon panel and the confirmed "up to 100 Mbps" (Premium).
3. **Packages**: Lite / VIP / VIP+ / Premium as glass cards over the ribbon (no prices: not published).
4. **Services**: ADSL, landline, business, e-services.
5. **Coverage**: availability check by landline number.
6. **Customer service**: six everyday tasks on a navy panel.
7. **News carousel** and the "Together we protect it" campaign.
8. **Finale**: first step, call 199, four-step journey.

Motion: staged hero entrance (image settles, headline rises word by word, dock follows), scroll parallax
on the hero, ribbon and globe via the shared `--p` scroll engine (`motion/scroll.ts`), one-shot
section reveals (`useReveal` + `.reveal-up`), refined hover states. Everything is static and fully usable
under `prefers-reduced-motion`.

## Performance

- Every page is pre-rendered (SSG) for both languages; only `/account`, `/availability` and
  `/support/track` render per request (session cookie / query string).
- Each route is its own JS chunk. framer-motion loads through `LazyMotion` (engine fetched after first
  paint), and form validation (`zod/mini` + resolver) loads on first focus (`hooks/lazyZodResolver.ts`).
- Measured (Lighthouse, desktop, production build): performance 100, accessibility 100, LCP ≈ 0.27 s,
  CLS 0, 260–280 KB gzipped JS per page (React + Next runtime ≈ 120 KB of that). Budgets: `lighthouserc.json`.
- Remaining warning: the homepage weighs ≈ 2.1 MB, almost all campaign/hero imagery.
- Images: WebP, hero `fetchpriority=high`, below-the-fold lazy-loaded; static assets cached immutable.
- Fonts via `next/font`: subset, preloaded, size-adjusted fallbacks.
