# Syrian Telecom website

Arabic-first, bilingual (AR / EN) rebuild of syriantelecom.com.sy, addressing the findings of the
August 2026 digital-experience assessment: responsive layouts, clean URLs, task-based journeys,
a decision-ready FiberNet catalogue, accessibility and a light first load.

## Run

```bash
npm install        # .npmrc sets legacy-peer-deps (skips R3F's optional React Native peers)
npm run dev        # http://localhost:5173  → redirects to /ar
npm run build      # typecheck + production build into dist/
npm run preview
```

Deploy `dist/` behind any static host with an SPA fallback to `index.html`.
Online transactions need a backend: see [INTEGRATIONS.md](INTEGRATIONS.md).
Missing business content is tracked in [CONTENT_GAPS.md](CONTENT_GAPS.md).

## Structure

```
src/
  i18n/locale.tsx        locale context, /ar|/en routing helpers, bilingual T type
  content/               all facts: site.ts (nav, contact), catalog.ts (FiberNet), news.ts
  services/integrations.ts  the only place that talks to a backend
  components/            Header, Footer, Logo, Icon (single icon system), ui.tsx primitives
  three/                 HeroVisual (capability gate + SVG fallback), HeroScene (R3F)
  pages/                 one file per route; pages.css = shared page patterns
  styles/                tokens.css (design tokens), base.css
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
| `src/assets/logo.jpeg` | Official logo (source). |
| `src/assets/web/logo.webp` | Same logo, trimmed, white backdrop made transparent (mark unaltered). Only placed on light surfaces: header capsule, footer plate. Never recoloured. |
| `src/assets/full-landing.jpg` → `web/hero-city-ribbon.webp` | Homepage hero. |
| `src/assets/landingpage-img.jpg` → `web/city-dusk.webp` | Internal page heroes, FiberNet feature panel, news cards, coverage art. |
| `src/assets/landing-vector.png` → `web/ribbon.webp` | Light-ribbon motif: feature panel, packages, customer-service panel, news card. |

Originals are kept; the WebP derivatives cut image weight from ~2.3 MB to ~300 KB.

## Homepage

Follows the design reference's composition (`src/pages/Home.tsx`):

1. **Hero**: dusk photograph with the ribbon, "Connecting a better tomorrow", glass dock of six tasks.
2. **Internet**: FiberNet feature with a layered photo + ribbon panel and the confirmed "up to 100 Mbps" (Premium).
3. **Packages**: Lite / VIP / VIP+ / Premium as glass cards over the ribbon (no prices: not published).
4. **Services**: ADSL, landline, business, e-services.
5. **Coverage**: availability check by landline number.
6. **Customer service**: six everyday tasks on a navy panel.
7. **News carousel** and the "Together we protect it" campaign.
8. **Finale**: first step, call 199, four-step journey.

Motion: staged hero entrance (image settles, headline rises word by word, dock follows), scroll parallax
on the hero, ribbon and globe via the shared `--p` scroll engine (`src/motion/scroll.ts`), one-shot
section reveals (`useReveal` + `.reveal-up`), refined hover states. Everything is static and fully usable
under `prefers-reduced-motion`.

## Performance (production build)

- Initial JS ~109 KB gzip; each internal page 1–3.5 KB gzip. No WebGL or 3D libraries.
- CSS ~17 KB gzip. Fonts woff2, subset by unicode-range.
- Images: WebP, hero `fetchpriority=high`, everything below the fold lazy-loaded.
