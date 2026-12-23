// Injects the official AdSense loader script into <head> of every exported
// HTML page. Runs automatically after `next build` (npm postbuild).
// No-op unless NEXT_PUBLIC_ADSENSE_CLIENT is set at build time.
import fs from 'node:fs';
import path from 'node:path';

const client = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT || '').trim();
if (!/^ca-pub-\d{16}$/.test(client)) {
  if (client) {
    console.error(`[inject-adsense] Invalid NEXT_PUBLIC_ADSENSE_CLIENT "${client}" (expected ca-pub- followed by 16 digits). Aborting.`);
    process.exit(1);
  }
  console.log('[inject-adsense] NEXT_PUBLIC_ADSENSE_CLIENT not set - skipping.');
  process.exit(0);
}

const OUT = path.join(process.cwd(), 'out');
if (!fs.existsSync(OUT)) {
  console.error('[inject-adsense] out/ not found. Run next build first.');
  process.exit(1);
}

const snippet = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`;

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '_next') continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, acc);
    else if (entry.name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

let injected = 0;
let skipped = 0;
for (const file of walk(OUT)) {
  const html = fs.readFileSync(file, 'utf8');
  if (html.includes('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js')) {
    skipped++;
    continue;
  }
  const idx = html.indexOf('</head>');
  if (idx === -1) {
    console.error(`[inject-adsense] No </head> in ${path.relative(OUT, file)}`);
    process.exit(1);
  }
  fs.writeFileSync(file, html.slice(0, idx) + snippet + html.slice(idx));
  injected++;
}

console.log(`[inject-adsense] client=${client} | injected into ${injected} HTML files, already present in ${skipped}.`);
