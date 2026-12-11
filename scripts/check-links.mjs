// Verifies every internal link, asset reference and same-site #fragment in the built site (dist/).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(DIST);

const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
};
const resolve = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  const candidates = [join(DIST, clean), join(DIST, clean, 'index.html'), join(DIST, `${clean}.html`)];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
};

const problems = [];
let checked = 0;
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const page = '/' + relative(DIST, file).split(sep).join('/').replace(/index\.html$/, '');
  for (const m of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
    const raw = m[1].split(/\s+/)[0];
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(raw)) continue;
    checked++;
    const [pathPart, frag] = raw.split('#');
    const targetPath = pathPart === '' ? page : pathPart.startsWith('/') ? pathPart : new URL(pathPart, `https://x${page}`).pathname;
    const target = resolve(targetPath);
    if (!target) {
      problems.push(`${page}: missing target ${raw}`);
      continue;
    }
    if (frag && target.endsWith('.html') && !idsOf(target).has(frag)) problems.push(`${page}: missing anchor ${raw}`);
  }
}
console.log(`Checked ${checked} internal references across ${files.length} pages.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('No broken internal links or anchors.');
