# Changelog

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
