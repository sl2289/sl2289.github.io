// Runs after `vite build`. Writes a real index.html for every route the site has, so GitHub Pages
// answers 200 (not 404 + SPA fallback) for deep links like /research or /design/ux/UX_AutoCue.
// Routes are derived from the content folders, with the same draft rule as the app (`_` prefix = skipped).
import { existsSync, mkdirSync, readFileSync, readdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const dist = 'dist';
const index = join(dist, 'index.html');
if (!existsSync(index)) throw new Error('dist/index.html not found — run `vite build` first');

const isLive = (name) => !name.startsWith('_') && !name.startsWith('.');
const routes = new Set(['research', 'design']);

// Design categories and projects
const categories = parse(readFileSync('content/design-categories.yml', 'utf8')).filter((c) => c?.id);
for (const c of categories) routes.add(`design/${c.id}`);
for (const folder of readdirSync('content/design').filter(isLive)) {
  const md = join('content/design', folder, 'index.md');
  if (!existsSync(md)) continue;
  const m = readFileSync(md, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const category = m ? parse(m[1])?.category : undefined;
  if (category) routes.add(`design/${category}/${folder}`);
}

// Optional top-level pages (src/app/pages/about.tsx → /about). Home is "/" and already exists.
if (existsSync('src/app/pages/about.tsx')) routes.add('about');

for (const route of routes) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(index, join(dir, 'index.html'));
}

// Sitemap for crawlers / link checkers.
const site = 'https://sl2289.github.io';
const urls = ['', ...routes].map((r) => `  <url><loc>${site}/${r}${r ? '/' : ''}</loc></url>`).join('\n');
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

console.log(`prerender: wrote index.html for ${routes.size} routes\n  ` + [...routes].join('\n  '));
