# QorBusiness — Website Developer Handover

Marketing/product website for the QorBusiness "QorBusiness" ecosystem: eight business apps
(QorWeb, QorLink, QorHR, QorTime, QorDocSuite, QorShield, QorProp, QorFix),
each with its own product page, command centre preview, and 3-tier pricing.

---

## 1. Tech Stack

- **React 18 + TypeScript** (Vite 5)
- **Tailwind CSS 3** + shadcn/ui component primitives
- **Framer Motion** — scroll/entrance animations
- **React Router** — client-side routing
- No backend, no database — a fully static site

## 2. Run Locally

```bash
npm install
npm run dev        # starts Vite dev server (default http://localhost:5173)
```

## 3. Build for Production

```bash
npm install
npm run build      # outputs the static site to dist/
```

The `dist/` folder is the complete deployable site (HTML + CSS + JS + images).

## 4. Project Layout

```
src/
  data/apps.ts          ← ALL content lives here: app names, copy, features,
                          pricing tiers, command-centre widget data, quotes.
                          Edit this file to change any text/price/feature.
  pages/
    Home.tsx            ← landing page (hero, icon shelf, ecosystem, QorBusiness One)
    AppPage.tsx         ← template used for ALL 8 product pages
  components/
    AppIcon.tsx         ← renders an app icon (served from /public/icons)
    DeviceShot.tsx      ← icon + reflection + shadow "product shot"
    CommandCentre.tsx   ← per-app dashboard mock (charts, stats, lists)
    charts.tsx          ← LineChart / BarChart / Ring primitives
    Nav.tsx, Footer.tsx, Reveal.tsx
  assets/icons/         ← source PNG icons (also copied to public/icons)
public/
  icons/                ← app icons served at /icons/<name>.png (stable URLs)
```

**Routes:** `/` (home) and `/apps/:appId` for each of the 8 apps.
App ids: `qorweb, qorlink, qorhr, qortime, qordocsuite, qorshield, qorprop, qorfix`.

## 5. Deployment (important — SPA routing)

This is a single-page app. The host must serve `index.html` for unknown
paths (so `/apps/qorhr` etc. work on refresh/direct link).

- **Netlify:** `dist/_redirects` is already included → just drag the `dist` folder in.
- **Vercel / Cloudflare Pages:** auto-detects Vite SPAs. Build cmd `npm run build`, output dir `dist`.
- **Apache / cPanel:** `dist/.htaccess` is already included — upload `dist` contents to web root.
- **Nginx:** `try_files $uri /index.html;` in the server block.

## 6. Common Edits

| Want to change… | Where |
|---|---|
| App name / tagline / features / quote | `src/data/apps.ts` (that app's block) |
| Pricing tiers & prices | `src/data/apps.ts` → `tiers` array |
| Command-centre dashboard widgets | `src/data/apps.ts` → `widgets` array |
| Homepage headline / ecosystem copy | `src/pages/Home.tsx` |
| Per-app page layout | `src/pages/AppPage.tsx` |
| An app icon | replace file in `public/icons/` AND `src/assets/icons/` |

## 7. Notes

- Annual/monthly pricing toggle: monthly is auto-computed as annual × 1.2
  (`monthlyOf` in `AppPage.tsx`).
- Icons are served from `/public/icons` for stable, un-hashed URLs.
- Fonts: system font stack (SF Pro-style), no external font downloads.

## Currency (added July 2026)

- USD is the primary currency; a **$ / £ toggle** lives in the top nav.
- GBP prices are set per tier via the `gbp` field in `src/data/apps.ts` (not
  auto-converted — they are deliberate market price points).
- The currency state lives in `src/components/Currency.tsx`
  (`CurrencyProvider` / `useCurrency`); any price display should read
  `symbol` + (`tier.gbp` when currency is GBP, else `tier.price`).
- To add a third currency, extend the `Currency` type and add a field per tier.

## Support experience (added July 2026)

- Each product page ends with an Apple-style support section
  (`src/components/Support.tsx`), replacing the old tutorial/demo cards.
- **AI Assistant** (left panel): a working chat-style guide. Suggested
  questions and their step-by-step answers live per app in
  `src/data/apps.ts` → `support` array (`q`, `steps`, `goto`).
  Free-text questions are keyword-matched to the nearest walkthrough;
  unknown questions get a graceful fallback pointing to Contact Support.
- **Contact Support** (right panel): one button that expands into live chat,
  screenshot, screen recording, and remote session options. These are
  front-end only — wire them to your support platform (e.g. Intercom,
  Zendesk) when ready.
