# Changelog

## 2026-12-23 — AdSense readiness audit, root-domain migration & quality pass

### Domain & deployment
- Moved the site from `https://asset-income-app.github.io/ai-tools-directory/` to the clean root origin **`https://asset-income-app.github.io/`** (new repo `asset-income-app.github.io`, `main` = built `out/`) — AdSense does not accept site URLs containing a sub-path
- Old repo `ai-tools-directory` (`gh-pages`) now serves static meta-refresh + canonical redirect pages for every old path (305 redirect pages), a JS `404.html` that strips the `/ai-tools-directory` prefix, and the new `sitemap.xml`
- `lib/site.ts` default `SITE_URL` is now the root origin; production build needs no `basePath`
- IndexNow resubmitted for all 292 root URLs

### Data cleanup (121 → 115 tools)
- Removed 6 stale/duplicate listings: `playht`, `moonbeam-ai`, `feathr`, `feature-form`, `hour-one`, `jasper-art` (+ their cover images)
- Re-verified and patched tool URLs / names (Surfer, MarketMuse (Siteimprove), Jacquard (formerly Phrasee), Drift (Salesloft), Amazon Q Developer, Replit AI, Munch Studio, Quso.ai (formerly Vidyo.ai), …); rebrand comparison slug `eleven-labs-vs-playht` → `eleven-labs-vs-resemble-ai`
- All 115 tools set `lastUpdated: 2026-12-23`; pricing mix: 11 free / 73 freemium / 31 paid; 16 featured; 111 unique URL hosts; no duplicate descriptions

### New content (292 indexable pages, sitemap 288 → 292)
- **14 original guides** (`/guides/` hub + `/guides/[slug]/`, 1,200–1,700 words each): how to choose an AI tool, free vs freemium vs paid, chatbots, coding assistants, image generators, video tools, writing tools, meeting/productivity tools, marketing workflow, workflow automation, tools for students, how we review AI tools, design tools, data analysis tools — with Article + BreadcrumbList + FAQPage JSON-LD
- **Editorial copy for all 14 categories** (`data/category-copy.ts`): intro, "What to look for" checklist, FAQ + FAQPage JSON-LD on category pages
- Related-guide internal linking on tool, alternatives and comparison pages; guides linked from free-tools, categories, trending, new, home

### SEO & metadata
- `lib/seo.ts`: `pageMetadata()` helper (title/template handling, canonical, Open Graph, Twitter card, per-page image)
- New/rewritten pages: `/terms/` (768 words), `/about/` (671 words), `/privacy/` (1,010 words: AdSense/Google partner-sites disclosure, cookies, GDPR/UK/CCPA, opt-out links), `/contact/` (email + GitHub issue), `/submit/`, `/categories/`, `/trending/`, `/new/` — all with pageMetadata + JSON-LD
- `app/not-found.tsx`: custom 404 with navigation (noindex)
- `/search/`: static H1 fallback via Suspense so exported HTML is not empty; `robots.ts` no longer disallows `/search/` (page itself is `noindex, follow`)
- Tool pages: info card (pricing model, category, topics, last checked), `dateModified` in SoftwareApplication JSON-LD

### AdSense integration
- `scripts/inject-adsense.mjs` + npm `postbuild`: injects the literal `<script async src=".../adsbygoogle.js?client=ca-pub-…" crossorigin="anonymous">` before `</head>` in every exported HTML file when `NEXT_PUBLIC_ADSENSE_CLIENT` is set (validated `^ca-pub-\d{16}$`; no-op otherwise; idempotent)
- Removed `next/script` AdSense block from `app/layout.tsx` (in static export it did not produce a literal script tag in `<head>`)
- `components/AdSlot.tsx`: renders and pushes only when both client ID and slot ID are configured

### Verification
- Static audit of `out/`: 749 files / 295 HTML / 36.9 MB — 0 missing titles, descriptions, canonicals, og:image, twitter:card, viewport, GSC meta, alt text; 0 H1≠1; 0 JSON-LD errors; 0 broken internal links (13,062 checked); sitemap = indexable pages = 292
- Headless Edge (CDP) check: 23 pages × 2 viewports (desktop 1280×900, mobile 390×844) — 0 horizontal overflow, 0 console errors, 0 hydration errors, 1 H1 per page; mobile hamburger menu and desktop search verified; screenshots reviewed
- Dummy AdSense build (`ca-pub-0000000000000000`): script tag present once in `<head>` of all 295 pages, ad slots render, layout unchanged

## 2026-12-23 — Content expansion (alternatives, comparisons, free tools)

### New pages (295 static pages total, sitemap 143 → 288 URLs)
- `/alternatives/[id]/` for all 121 tools: top 8 alternatives ranked by shared tags + category (not paid placement), at-a-glance table, ToolCard grid, how-to-choose section, 4 auto-generated FAQs, `ItemList` + `BreadcrumbList` + `FAQPage` JSON-LD
- `/compare/` hub + 22 `/compare/[slug]/` pages: quick overview cards, side-by-side comparison table, key differences derived from directory data (pricing, category, features, tag overlap), "Which should you choose?" lists, 4 FAQs, `ItemList` + `BreadcrumbList` + `FAQPage` JSON-LD
- `/free-ai-tools/`: 12 completely free tools + 77 freemium tools grouped by category, 4 FAQs, `CollectionPage` + `ItemList` + `BreadcrumbList` + `FAQPage` JSON-LD

### Internal linking
- Home: "Popular AI Tool Comparisons" section (8 comparisons) + free tools callout
- Tool pages: "See Alternatives" button, "Compare {tool} with" sidebar card
- Footer → Resources: Free AI Tools, AI Tool Comparisons
- Sitemap: +2 static, +22 comparison, +121 alternatives URLs

### Data & helpers
- `data/comparisons.json`: 22 curated comparison pairs, validated against tool ids
- `lib/pricing.ts`: pricing labels, badge classes, `describePricingMix()`
- `lib/data.ts`: `getAlternatives`, `getFreeTools`, `getComparisons`, `getComparisonBySlug`, `getComparisonsForTool`

## 2026-12-23 — Launch-ready overhaul

### Data cleanup
- Removed 5 duplicate/misleading listings (synthesia-translate, synthesia-labs, invideo-ai, resemble-clone, elevenlabs-dubbing) → **121 tools**
- Removed the empty `text-generation` category → **14 categories**
- Removed fabricated `rating` field from all tools (no fake review scores)
- Curated `featured` down from 48 to 16 editor-picked tools
- Fixed Cursor URL; all tool images now self-hosted at `/images/tools/<id>.jpg`

### Visuals & assets
- Generated 121 branded cover cards (800x450 JPEG) with per-category color gradients and initials — replaces unreliable third-party hotlinked images
- Added `public/og-image.png` (1200x630) and `app/icon.svg` favicon
- Removed unused `public/schema.json`

### Pages & content
- Home: real stats (121 tools / 14 categories / tag count), 8 featured tools, CTAs
- Tool pages: metadata + canonical, Open Graph image, 4 auto-generated FAQs, related tools scored by shared tags + category, breadcrumbs
- Category pages: CollectionPage + ItemList JSON-LD, breadcrumbs
- New static pages: `/about/`, `/contact/`, `/submit/`, `/privacy/` (AdSense-compliant cookie disclosure)
- `/trending/` renamed in UI to **Featured AI Tools**; `/new/` = New AI Tools; `/search/` split into server page + client component with `noindex`

### SEO
- `lib/site.ts` central config: `SITE_URL`, `BASE_PATH`, `absUrl()`, `withBase()`
- `sitemap.ts` now uses canonical `SITE_URL`, includes all static pages, categories and tools with trailing slashes
- `robots.ts` points to the real sitemap URL; disallows `/search/`
- JSON-LD: `WebSite` + `Organization` (site-wide), `SoftwareApplication` + `BreadcrumbList` + `FAQPage` (tool pages), `CollectionPage` + `ItemList` + `BreadcrumbList` (category pages)
- IndexNow verification key added to `public/`

### Monetization & compliance
- `components/AdSlot.tsx`: ads render only when `NEXT_PUBLIC_ADSENSE_CLIENT` is set — no placeholder-ca-pub units in production by default
- AdSense script loaded in `app/layout.tsx` only when configured
- Removed hardcoded `ca-pub-XXXXXXXXXXXXXXXX` from Header/Footer

### Deployment
- `next.config.js`: optional `basePath` via `NEXT_PUBLIC_BASE_PATH` for GitHub Pages sub-path hosting
- Docs rewritten for 121 tools / 14 categories and real env vars

### Fixes after first deploy
- Removed the manual `<head>` element from `app/layout.tsx` (AdSense script is now rendered via `next/script` in the body). The raw `<head>` caused a React hydration mismatch that made the whole root fall back to client rendering, wiping `<title>` and stylesheets intermittently
- Tool hero image now uses a 16:9 `aspect-video` container so generated covers are not cropped

## 2025-07-24 — Initial import
- Initial directory with tools data, category pages, search and static export config
