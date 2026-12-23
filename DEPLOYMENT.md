# Deployment Guide

The site is a **fully static export** (`out/`). Any static host works. Primary target is GitHub Pages (free, zero-config); Cloudflare Pages and Vercel are drop-in alternatives.

## 1. Build

```bash
npm ci
npm run build        # outputs to ./out
```

### Environment variables (all optional)

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://asset-income-app.github.io/ai-tools-directory` | Canonical origin used in sitemap, robots, canonical/OG tags, JSON-LD |
| `NEXT_PUBLIC_BASE_PATH` | *(empty)* | Sub-path prefix, e.g. `/ai-tools-directory` for GitHub Pages project sites |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | *(empty)* | AdSense publisher ID `ca-pub-…`. Empty = no ads, no script |
| `NEXT_PUBLIC_ADSENSE_SLOT` | *(empty)* | Default AdSense ad unit slot ID |

## 2. GitHub Pages (recommended, free)

1. Build with the correct base path:

   ```bash
   NEXT_PUBLIC_SITE_URL=https://<owner>.github.io/<repo> \
   NEXT_PUBLIC_BASE_PATH=/<repo> \
   npm run build
   ```

2. Publish `out/` to the `gh-pages` branch:

   ```bash
   cd out
   git init -b gh-pages
   git add -A
   git commit -m "Deploy"
   git remote add origin https://github.com/<owner>/<repo>.git
   git push -f origin gh-pages
   ```

3. Enable Pages (Settings → Pages → Source: `gh-pages` / `/`), or via API:

   ```bash
   curl -X POST -H "Authorization: Bearer $TOKEN" \
     https://api.github.com/repos/<owner>/<repo>/pages \
     -d '{"source":{"branch":"gh-pages","path":"/"}}'
   ```

4. Verify: `curl -I https://<owner>.github.io/<repo>/` → 200; check `/sitemap.xml`, `/robots.txt`, a tool page and an image URL.

> GitHub Pages serves `404.html` from the site root for unknown paths; Next.js exports `out/404.html` automatically.

## 3. Cloudflare Pages (optional)

```bash
npx wrangler login          # interactive, one-time
npx wrangler pages deploy out --project-name=ai-tools-directory
```

- For a root domain (no `basePath`), rebuild with `NEXT_PUBLIC_BASE_PATH=""` and `NEXT_PUBLIC_SITE_URL=https://<your-domain>`.
- Cloudflare Pages has a 20,000-file limit per project (not an issue for this site: `out/` is ~180 files + 121 images).

## 4. Vercel (optional)

`vercel.json` is included (static build, security headers, long-cache for `/images/*`). Import the repo in Vercel; framework preset "Next.js"; no env vars needed unless you use a custom domain (then set `NEXT_PUBLIC_SITE_URL`).

## 5. After deployment checklist

- [ ] `https://<site>/` returns 200 with correct `<title>` and canonical URL
- [ ] `https://<site>/sitemap.xml` lists 8 static pages + 14 categories + 121 tools
- [ ] `https://<site>/robots.txt` references the sitemap and disallows `/search/`
- [ ] Tool page JSON-LD validates (Rich Results Test): `SoftwareApplication`, `FAQPage`, `BreadcrumbList`
- [ ] Images load: `/images/tools/<id>.jpg` and `/og-image.png`
- [ ] IndexNow key file reachable at `https://<site>/<key>.txt`
- [ ] Submit sitemap in Google Search Console (user account required)
- [ ] Submit URL list to IndexNow (Bing/Yandex/Seznam/Naver):

  ```bash
  curl -X POST https://api.indexnow.org/indexnow \
    -H "Content-Type: application/json" \
    -d '{"host":"<host>","key":"<key>","keyLocation":"https://<site>/<key>.txt","urlList":[...]}'
  ```

- [ ] After AdSense approval: set `NEXT_PUBLIC_ADSENSE_CLIENT` (+ slot) and rebuild/redeploy

## Notes

- `trailingSlash: true` — every route is a directory with `index.html`; keep trailing slashes in canonical URLs and sitemap.
- Internal links use `next/link` (auto-prefixed with `basePath`); static images use `withBase()` from `lib/site.ts`.
- Search page is `noindex, follow` and excluded from the sitemap.
