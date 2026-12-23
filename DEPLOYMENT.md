# Deployment Guide

The site is a **fully static export** (`out/`). Any static host works. Primary target is GitHub Pages root site (`https://asset-income-app.github.io/`), free and zero-config; Cloudflare Pages and Vercel are drop-in alternatives.

## 1. Build

```bash
npm ci
npm run build        # next build -> out/, then postbuild: node scripts/inject-adsense.mjs
```

`npm run build` automatically runs the `postbuild` script `scripts/inject-adsense.mjs`:

- If `NEXT_PUBLIC_ADSENSE_CLIENT` is empty → logs `skipping` and does nothing.
- If it is set but does not match `^ca-pub-\d{16}$` → prints an error and exits 1 (build fails).
- Otherwise injects `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-…" crossorigin="anonymous"></script>` right before `</head>` in every `out/**/*.html` (skips `_next/`; idempotent).

> Why a postbuild script instead of `next/script`? In Next.js 14 static export, `strategy="beforeInteractive"` only emits a `<link rel="preload">` + a `self.__next_s.push(...)` queue in the body — not a literal `<script async src=adsbygoogle.js>` tag in `<head>`, which AdSense site verification expects. The postbuild script guarantees the literal tag is present in the served HTML.

### Environment variables (all optional)

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://asset-income-app.github.io` | Canonical origin used in sitemap, robots, canonical/OG tags, JSON-LD |
| `NEXT_PUBLIC_BASE_PATH` | *(empty)* | Sub-path prefix, e.g. `/ai-tools-directory` for GitHub Pages project sites. Empty for a root domain |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | *(empty)* | AdSense publisher ID `ca-pub-…` (exactly 16 digits). Empty = no ads, no script |
| `NEXT_PUBLIC_ADSENSE_SLOT` | *(empty)* | Default AdSense ad unit slot ID (allows ad units to render) |

Windows Git Bash note: always prefix with `MSYS_NO_PATHCONV=1` when passing values that start with `/` (such as `NEXT_PUBLIC_BASE_PATH=""` or `/repo`), otherwise MSYS rewrites them into Windows paths.

## 2. GitHub Pages root site (current setup, free)

The site is served from the user/organization Pages repo `asset-income-app/asset-income-app.github.io` (`main` branch = built `out/`), so the live URL is the clean origin `https://asset-income-app.github.io/` — required for AdSense (a site URL must not contain a sub-path).

```bash
# Git Bash on Windows
MSYS_NO_PATHCONV=1 NEXT_PUBLIC_SITE_URL="https://asset-income-app.github.io" NEXT_PUBLIC_BASE_PATH="" npm run build
# with AdSense (after approval):
# MSYS_NO_PATHCONV=1 NEXT_PUBLIC_SITE_URL="https://asset-income-app.github.io" NEXT_PUBLIC_BASE_PATH="" \
#   NEXT_PUBLIC_ADSENSE_CLIENT="ca-pub-XXXXXXXXXXXXXXXX" NEXT_PUBLIC_ADSENSE_SLOT="1234567890" npm run build

cd out
touch .nojekyll                       # next build wipes out/.git and .nojekyll every time
git init -q -b main
git add -A
git -c user.name="asset-income-app" -c user.email="asset-income-app@users.noreply.github.com" commit -q -m "Deploy: <summary>"
git remote add origin https://github.com/asset-income-app/asset-income-app.github.io.git
git -c http.schannelCheckRevoke=false push -f origin main
```

Pages is auto-enabled on a `<owner>.github.io` repo. Poll the build status with the API if needed:

```bash
curl --ssl-no-revoke -s -H "Authorization: Bearer $TOKEN" \
  https://api.github.com/repos/asset-income-app/asset-income-app.github.io/pages/builds/latest
```

### Old project repo (`asset-income-app/ai-tools-directory`, `gh-pages`)

Previously the site lived at `/ai-tools-directory/`. That branch now holds static redirect pages only:

- every old page → `<meta http-equiv="refresh" content="0; url=https://asset-income-app.github.io/<same-path>">` + canonical + JS `location.replace` + visible link, `robots: noindex, follow`
- removed tools (`playht`, `moonbeam-ai`, `feathr`, `feature-form`, `hour-one`, `jasper-art`) and `eleven-labs-vs-playht` comparison → their replacement category/comparison pages on the root domain
- `404.html` → JS fallback that strips the `/ai-tools-directory` prefix and redirects to the same path on the root domain
- `sitemap.xml` (copy of the root sitemap), `robots.txt`, `images/`, `og-image.png`, `icon.svg`, IndexNow key

No need to rebuild it unless old paths change.

## 3. After deployment checklist

- [ ] `https://asset-income-app.github.io/` returns 200 with correct `<title>` and canonical URL
- [ ] `https://asset-income-app.github.io/sitemap.xml` lists 292 URLs (12 static pages + 14 categories + 115 tools + 115 alternatives + 22 comparisons + 14 guides)
- [ ] `https://asset-income-app.github.io/robots.txt` allows `/` and references the sitemap
- [ ] Tool / guide / compare pages' JSON-LD validate (Rich Results Test)
- [ ] Images load: `/images/tools/<id>.jpg` and `/og-image.png`
- [ ] IndexNow key file reachable at `https://asset-income-app.github.io/d3605a70012e6634d68c4dc2c09ef72d.txt`
- [ ] Google Search Console: URL-prefix property `https://asset-income-app.github.io/` verified (the google-site-verification meta tag is emitted site-wide by `app/layout.tsx`), sitemap submitted
- [ ] IndexNow submission:

  ```bash
  curl -X POST https://api.indexnow.org/indexnow \
    -H "Content-Type: application/json" \
    -d '{"host":"asset-income-app.github.io","key":"d3605a70012e6634d68c4dc2c09ef72d","keyLocation":"https://asset-income-app.github.io/d3605a70012e6634d68c4dc2c09ef72d.txt","urlList":[...]}'
  ```

- [ ] After AdSense approval:
  - set `NEXT_PUBLIC_ADSENSE_CLIENT` (+ `NEXT_PUBLIC_ADSENSE_SLOT` for ad units) and rebuild/redeploy;
  - add `public/ads.txt` containing `google.com, pub-<16 digits>, DIRECT, f08c47fec0942fa0` (the `pub-…` form, without the `ca-` prefix);
  - enable a Google-certified CMP (e.g. Google's own consent message) in AdSense → Privacy & messaging for EEA/UK/CH traffic.
- [ ] Before approval: no ads.txt should be published (it must reference the real publisher ID).

## 4. Cloudflare Pages (optional)

```bash
npx wrangler login          # interactive, one-time
npx wrangler pages deploy out --project-name=ai-tools-directory
```

- For a root domain (no `basePath`), rebuild with `NEXT_PUBLIC_BASE_PATH=""` and `NEXT_PUBLIC_SITE_URL=https://<your-domain>`.
- Cloudflare Pages has a 20,000-file limit per project (not an issue: `out/` is ~750 files).

## 5. Vercel (optional)

`vercel.json` is included (static build, security headers, long-cache for `/images/*`). Import the repo in Vercel; framework preset "Next.js"; no env vars needed unless you use a custom domain (then set `NEXT_PUBLIC_SITE_URL`).

## Notes

- `trailingSlash: true` — every route is a directory with `index.html`; keep trailing slashes in canonical URLs and sitemap.
- Internal links use `next/link` (auto-prefixed with `basePath`); static images use `withBase()` from `lib/site.ts`.
- Search page is `noindex, follow` and excluded from the sitemap; `404.html` is `noindex`.
- Chinese network note: Google ad domains and some external tool sites may be unreachable from mainland China — that is a local network condition, not a site bug.
