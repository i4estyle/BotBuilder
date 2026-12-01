import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const projectRoot = process.cwd();
const outputRoot = path.join(projectRoot, 'dist', 'spa');

const vercelConfig = JSON.parse(await readFile(path.join(projectRoot, 'vercel.json'), 'utf8'));
const sitemapXml = await readFile(path.join(outputRoot, 'sitemap.xml'), 'utf8');

// 1. Verify clean app-shell.html for /admin/* and 404 fallback.
const appShell = await readFile(path.join(outputRoot, 'app-shell.html'), 'utf8');
assert.match(appShell, /noindex,\s*nofollow/i, 'app-shell.html must have noindex, nofollow');
assert.match(
  appShell,
  /<div\s+id=(?:"q-app"|'q-app'|q-app)\s*><\/div>/i,
  'app-shell.html must keep #q-app empty',
);

const catchAll = vercelConfig.rewrites.at(-1);
assert.equal(catchAll?.source, '/(.*)', 'Last vercel.json rewrite must be /(.*)');
assert.equal(
  catchAll?.destination,
  '/app-shell.html',
  'Catch-all rewrite must point to /app-shell.html',
);

// 2. Verify every URL in sitemap.xml has prerendered HTML, valid JSON-LD, unique title, and matching Vercel rewrite.
const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert(
  locMatches.length >= 13,
  `Expected at least 13 URLs in sitemap.xml, got ${locMatches.length}`,
);

const seenTitles = new Set();

for (const loc of locMatches) {
  const url = new URL(loc);
  const routePath = url.pathname === '/' ? '/' : url.pathname.replace(/\/+$/, '');
  const htmlPath =
    routePath === '/'
      ? path.join(outputRoot, 'index.html')
      : path.join(outputRoot, ...routePath.slice(1).split('/'), 'index.html');

  const html = await readFile(htmlPath, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  assert(titleMatch?.[1], `Missing <title> in ${routePath}`);
  assert(
    !seenTitles.has(titleMatch[1]),
    `Duplicate <title> detected on ${routePath}: ${titleMatch[1]}`,
  );
  seenTitles.add(titleMatch[1]);

  assert.match(
    html,
    new RegExp(`rel="canonical"\\s+href="${loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'i'),
    `Canonical URL mismatch on ${routePath}`,
  );

  assert.match(html, /<h1[\s>]/i, `Missing prerendered <h1> inside #q-app on ${routePath}`);

  const jsonLdMatches = [
    ...html.matchAll(
      /<script[^>]*type=(?:"application\/ld\+json"|application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  assert(jsonLdMatches.length >= 2, `Expected global + page JSON-LD on ${routePath}`);
  for (const [, rawJson] of jsonLdMatches) {
    assert.doesNotThrow(() => JSON.parse(rawJson), `Invalid JSON-LD syntax on ${routePath}`);
  }

  if (routePath !== '/') {
    const expectedDest = `${routePath}/index.html`;
    const rewrite = vercelConfig.rewrites.find((r) => r.source === routePath);
    assert(rewrite, `Missing vercel.json rewrite for ${routePath}`);
    assert.equal(
      rewrite.destination,
      expectedDest,
      `vercel.json rewrite destination mismatch for ${routePath}`,
    );
  }
}

console.log(
  `SEO build verification PASSED for all ${locMatches.length} public URLs + app-shell.html.`,
);
