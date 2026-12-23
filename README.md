# AI Tools Directory

A curated directory of **115 AI tools** across **14 categories** — chatbots, image generation, video, audio, coding assistants, writing, productivity and more. Static site built with Next.js 14 and exported to plain HTML for free hosting.

Live site: https://asset-income-app.github.io/

## Features

- **115 AI Tools / 14 Categories** — every listing has pricing model, tags, features and a locally hosted cover image (111 unique tool-URL hosts, no duplicate listings or descriptions)
- **Content expansion** — 115 alternatives pages (`/alternatives/[id]/`), 22 head-to-head comparisons (`/compare/`, `/compare/[slug]/`), a free/freemium hub (`/free-ai-tools/`), **14 original guides** (`/guides/[slug]/`, 1,200–1,700 words each) and editorial copy on every category page; **295 static HTML pages** (292 indexable + search + 404)
- **SEO Optimized** — per-page metadata via `lib/seo.ts`, canonical URLs, Open Graph / Twitter cards, JSON-LD (`WebSite`, `Organization`, `SoftwareApplication`, `FAQPage`, `BreadcrumbList`, `CollectionPage`, `ItemList`, `AboutPage`, `ContactPage`, `WebPage`), `sitemap.xml` (292 URLs), `robots.txt`, IndexNow key
- **Content-rich tool pages** — pricing/category/last-checked info card, auto-generated FAQ, related tools by shared tags/category, "Further reading" guide links, breadcrumb navigation
- **Compliant & monetization-ready** — About (671 words), Contact, Submit, Privacy (1,010 words, AdSense/GDPR/CCPA sections), Terms (768 words), custom 404
- **AdSense ready** — `npm run build` automatically runs `scripts/inject-adsense.mjs` (postbuild), which literally injects `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-…" crossorigin="anonymous">` into `<head>` of every exported HTML file, only when `NEXT_PUBLIC_ADSENSE_CLIENT` is set and matches `^ca-pub-\d{16}$`. Ad units (`components/AdSlot.tsx`) render only when both the client ID and a slot ID are configured
- **Fully static** — `output: 'export'`, no server needed; deployable to GitHub Pages, Cloudflare Pages, Vercel, or any static host
- **Responsive** — mobile navigation (with working hamburger menu) and adaptive grids; verified at 1280×900 and 390×844 with zero horizontal overflow

## Project Structure

```
ai-tools-directory/
├── app/
│   ├── page.tsx                  # Home (stats, featured, newest, compare teasers)
│   ├── categories/               # All categories + editorial block
│   ├── category/[slug]/          # Category detail + editorial copy + related guides + FAQ
│   ├── tool/[id]/                # Tool detail + info card + further reading + FAQ
│   ├── alternatives/[id]/        # "{Tool} Alternatives" page for all 115 tools
│   ├── compare/                  # Comparison hub (22 pairs)
│   ├── compare/[slug]/           # "A vs B" head-to-head comparison pages
│   ├── guides/                   # Guides hub
│   ├── guides/[slug]/            # 14 original long-form guides with Article + FAQ JSON-LD
│   ├── free-ai-tools/            # Free & freemium tools hub
│   ├── search/                   # Client-side search (noindex, static H1 fallback)
│   ├── trending/                 # Featured AI Tools
│   ├── new/                      # New AI Tools
│   ├── about/ contact/ privacy/ terms/ submit/
│   ├── not-found.tsx             # Custom 404 (exported to out/404.html)
│   ├── layout.tsx                # Root metadata, WebSite + Organization JSON-LD
│   ├── icon.svg  robots.ts  sitemap.ts
├── components/                   # Header, Footer, ToolCard, SearchBar, CategoryNav, AdSlot, RichText
├── data/
│   ├── tools.json                # 115 tools
│   ├── categories.json           # 14 categories
│   ├── comparisons.json          # 22 curated comparison pairs
│   ├── category-copy.ts          # Editorial intro / checklist / FAQ per category
│   ├── guide-types.ts            # Guide block types
│   ├── guides-a.ts guides-b.ts guides-c.ts
│   └── guides.ts                 # 14 guides (merged, sorted)
├── lib/
│   ├── data.ts                   # Data helpers (categories, tools, alternatives, comparisons, guides)
│   ├── pricing.ts                # Pricing labels, badge classes, pricing-mix summaries
│   ├── site.ts                   # SITE_URL, BASE_PATH, withBase(), absUrl(), ADSENSE_CLIENT
│   ├── seo.ts                    # pageMetadata() helper, DEFAULT_OG_IMAGE
│   └── tool-content.ts           # FAQ / pricing copy generators
├── scripts/
│   └── inject-adsense.mjs        # postbuild: injects AdSense loader into <head> of out/**/*.html
├── public/
│   ├── images/tools/<id>.jpg     # 115 generated cover cards (800x450)
│   ├── og-image.png              # 1200x630 social preview
│   ├── icon.svg                  # favicon
│   └── d3605a70012e6634d68c4dc2c09ef72d.txt  # IndexNow verification key
└── types/index.ts
```

## Tech Stack

- **Framework**: Next.js 14.2.5 (App Router, static export)
- **Language**: TypeScript 5.5
- **Styling**: Tailwind CSS 3.4
- **Hosting**: GitHub Pages root site `asset-income-app.github.io` (primary), any static host otherwise

## Getting Started

```bash
npm install
npm run dev      # local dev at http://localhost:3000
npm run build    # static export to out/ (then runs postbuild: scripts/inject-adsense.mjs)
npm run lint
```

### Environment Variables

All optional — sensible defaults are built in.

```env
# Canonical site origin (used for canonical URLs, OG tags, sitemap). Default: https://asset-income-app.github.io
NEXT_PUBLIC_SITE_URL=https://asset-income-app.github.io

# Sub-path deployment (e.g. GitHub Pages project sites). Leave empty for a root domain (default).
NEXT_PUBLIC_BASE_PATH=

# Google AdSense — when empty, no ad script, no ad units
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_ADSENSE_SLOT=1234567890
```

## Deployment

### GitHub Pages root domain (free) — current setup

```bash
# from Git Bash on Windows (MSYS_NO_PATHCONV=1 prevents "/" being rewritten to a Windows path)
MSYS_NO_PATHCONV=1 NEXT_PUBLIC_SITE_URL="https://asset-income-app.github.io" NEXT_PUBLIC_BASE_PATH="" npm run build
# optional: add NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-... (and NEXT_PUBLIC_ADSENSE_SLOT=...) to enable ads

cd out
touch .nojekyll
git init -q -b main
git add -A
git commit -m "Deploy: <summary>"
git remote add origin https://github.com/asset-income-app/asset-income-app.github.io.git
git push -f origin main
```

The root repo `asset-income-app/asset-income-app.github.io` serves the site at `https://asset-income-app.github.io/`. The old project repo `asset-income-app/ai-tools-directory` (`gh-pages` branch) now only holds redirect pages from `/ai-tools-directory/*` to the root domain.

### Cloudflare Pages / Vercel (optional)

- Build command: `npm run build`
- Output directory: `out`
- Set `NEXT_PUBLIC_SITE_URL` to the domain; leave `NEXT_PUBLIC_BASE_PATH` empty.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full manual.

## Data Model

`data/tools.json` — each tool:

```json
{
  "id": "chatgpt",
  "name": "ChatGPT",
  "description": "Longer overview of the tool...",
  "shortDescription": "Advanced AI chatbot for conversation, writing, and problem-solving",
  "category": "chatbots",
  "tags": ["chatbot", "text-generation", "conversational-ai", "openai", "gpt"],
  "url": "https://chatgpt.com/",
  "pricing": "freemium",
  "features": ["Natural conversation", "..."],
  "imageUrl": "/images/tools/chatgpt.jpg",
  "featured": true,
  "dateAdded": "2024-01-15",
  "lastUpdated": "2026-12-23"
}
```

`pricing` is one of `free | freemium | paid | free-trial` (current mix: 11 free, 73 freemium, 31 paid). Categories live in `data/categories.json` (id, slug, name, description, icon). Comparison pairs live in `data/comparisons.json` (`{ slug, a, b }` referencing tool ids). Guides live in `data/guides-a.ts` / `guides-b.ts` / `guides-c.ts` and are merged by `data/guides.ts`.

## Contributing

Suggest a tool or report a correction via GitHub Issues on the repository (see the `/submit/` page on the live site), or email 931249697@qq.com.

## License

MIT
