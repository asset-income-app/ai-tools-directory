# AI Tools Directory

A curated directory of **121 AI tools** across **14 categories** — chatbots, image generation, video, audio, coding assistants, writing, productivity and more. Static site built with Next.js 14 and exported to plain HTML for free hosting.

Live site: https://asset-income-app.github.io/ai-tools-directory/

## Features

- **121 AI Tools / 14 Categories** — every listing has pricing model, tags, features and a locally hosted cover image
- **Content expansion pages** — 121 alternatives pages (`/alternatives/[id]/`), 22 head-to-head comparisons (`/compare/`, `/compare/[slug]/`) and a free/freemium hub (`/free-ai-tools/`); 295 static pages total
- **SEO Optimized** — per-page metadata & canonical URLs, Open Graph / Twitter cards, JSON-LD (`SoftwareApplication`, `FAQPage`, `BreadcrumbList`, `CollectionPage`, `ItemList`), `sitemap.xml` (288 URLs), `robots.txt`, IndexNow key
- **Content-rich tool pages** — auto-generated FAQ, related tools by shared tags/category, breadcrumb navigation
- **Compliant & monetization-ready** — About, Contact, Submit, Privacy pages; Google AdSense slots only render when `NEXT_PUBLIC_ADSENSE_CLIENT` is configured (no placeholder ads)
- **Fully static** — `output: 'export'`, no server needed; deployable to GitHub Pages, Cloudflare Pages, Vercel, or any static host
- **Responsive** — mobile navigation and adaptive grids

## Project Structure

```
ai-tools-directory/
├── app/
│   ├── page.tsx                  # Home (stats, featured, latest)
│   ├── categories/               # All categories
│   ├── category/[slug]/          # Category detail + CollectionPage JSON-LD
│   ├── tool/[id]/                # Tool detail + SoftwareApplication/FAQ JSON-LD
│   ├── alternatives/[id]/        # "{Tool} Alternatives" page for all 121 tools
│   ├── compare/                  # Comparison hub (22 pairs)
│   ├── compare/[slug]/           # "A vs B" head-to-head comparison pages
│   ├── free-ai-tools/            # Free & freemium tools hub
│   ├── search/                   # Client-side search (noindex)
│   ├── trending/                 # Featured AI Tools
│   ├── new/                      # New AI Tools
│   ├── about/ contact/ submit/ privacy/
│   ├── layout.tsx                # Root metadata, JSON-LD, optional AdSense script
│   ├── icon.svg  robots.ts  sitemap.ts
├── components/                   # Header, Footer, ToolCard, SearchBar, CategoryNav, AdSlot
├── data/
│   ├── tools.json                # 121 tools
│   ├── categories.json           # 14 categories
│   └── comparisons.json          # 22 curated comparison pairs
├── lib/
│   ├── data.ts                   # Data helpers (categories, featured, related tools, alternatives, comparisons)
│   ├── pricing.ts                # Pricing labels, badge classes, pricing-mix summaries
│   ├── site.ts                   # SITE_URL, BASE_PATH, withBase(), absUrl(), ADSENSE_CLIENT
│   └── tool-content.ts           # FAQ / pricing copy generators
├── public/
│   ├── images/tools/<id>.jpg     # 121 generated cover cards (800x450)
│   ├── og-image.png              # 1200x630 social preview
│   └── <indexnow-key>.txt        # IndexNow verification key
└── types/index.ts
```

## Tech Stack

- **Framework**: Next.js 14.2.5 (App Router, static export)
- **Language**: TypeScript 5.5
- **Styling**: Tailwind CSS 3.4
- **Hosting**: GitHub Pages (primary), any static host otherwise

## Getting Started

```bash
npm install
npm run dev      # local dev at http://localhost:3000
npm run build    # static export to out/
npm run lint
```

### Environment Variables

All optional — sensible defaults are built in.

```env
# Canonical site origin (used for canonical URLs, OG tags, sitemap)
NEXT_PUBLIC_SITE_URL=https://asset-income-app.github.io/ai-tools-directory

# Sub-path deployment (e.g. GitHub Pages project sites). Leave empty for a root domain.
NEXT_PUBLIC_BASE_PATH=/ai-tools-directory

# Google AdSense — when empty, no ad units or script are rendered
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_ADSENSE_SLOT=1234567890
```

## Deployment

### GitHub Pages (free)

```bash
NEXT_PUBLIC_SITE_URL=https://<user>.github.io/<repo> \
NEXT_PUBLIC_BASE_PATH=/<repo> \
npm run build
# push the contents of out/ to the gh-pages branch of the repository
```

Then enable Pages for the `gh-pages` branch in repository Settings → Pages (or via the API).

### Cloudflare Pages / Vercel (optional)

- Build command: `npm run build`
- Output directory: `out`
- For a root domain, leave `NEXT_PUBLIC_BASE_PATH` empty and set `NEXT_PUBLIC_SITE_URL` to the domain.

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
  "url": "https://chat.openai.com",
  "pricing": "freemium",
  "features": ["Natural conversation", "..."],
  "imageUrl": "/images/tools/chatgpt.jpg",
  "featured": true,
  "dateAdded": "2024-01-15",
  "lastUpdated": "2024-03-20"
}
```

`pricing` is one of `free | freemium | paid | free-trial`. Categories live in `data/categories.json` (id, slug, name, description, icon). Comparison pairs live in `data/comparisons.json` (`{ slug, a, b }` referencing tool ids).

## Contributing

Suggest a tool or report a correction via GitHub Issues on the repository (see the `/submit/` page on the live site).

## License

MIT
