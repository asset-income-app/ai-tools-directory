// Injects the Monetag In-Page Push zone script right after the opening <head>
// tag of every exported HTML page. Runs automatically after `next build`
// (npm postbuild), right after inject-adsense.mjs.
import fs from 'node:fs';
import path from 'node:path';

const ZONE = '12565367';
const MARKER = 'nap5k.com/tag.min.js';
const SNIPPET = `<script>(function(s){s.dataset.zone='${ZONE}',s.src='https://${MARKER}'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))</script>`;

const OUT = path.join(process.cwd(), 'out');
if (!fs.existsSync(OUT)) {
  console.error('[inject-monetag] out/ not found. Run next build first.');
  process.exit(1);
}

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
  if (html.includes(MARKER)) {
    skipped++;
    continue;
  }
  const m = /<head[^>]*>/i.exec(html);
  if (!m) {
    console.error(`[inject-monetag] No <head> in ${path.relative(OUT, file)}`);
    process.exit(1);
  }
  const idx = m.index + m[0].length;
  fs.writeFileSync(file, html.slice(0, idx) + SNIPPET + html.slice(idx));
  injected++;
}

console.log(`[inject-monetag] zone=${ZONE} | injected into ${injected} HTML files, already present in ${skipped}.`);
