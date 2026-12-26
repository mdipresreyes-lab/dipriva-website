// Writes dist/_headers and dist/_redirects for Cloudflare static assets.
// QA builds carry X-Robots-Tag noindex on every response; production does not.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MOVED } from '../src/lib/internalLinks.mjs';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const production = process.env.PUBLIC_DEPLOY_ENV === 'production';

// Every built page, as /path/ . Cloudflare adds a missing trailing slash with a
// temporary (307) redirect on its own. Search engines treat that as temporary,
// so each page gets an explicit permanent (301) redirect from its slashless form.
function pagePaths(dir = dist, base = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const next = `${base}/${entry.name}`;
    if (fs.existsSync(path.join(dir, entry.name, 'index.html'))) out.push(`${next}/`);
    out.push(...pagePaths(path.join(dir, entry.name), next));
  }
  return out;
}
const indexNowKey = fs.readdirSync(dist).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
const indexNowKeyHeaders = indexNowKey ? [`/${indexNowKey}`, '  X-Robots-Tag: noindex', ''] : [];
const slashRedirects = pagePaths()
  .filter((p) => !p.startsWith('/_astro/'))
  .sort()
  .map((p) => `${p.slice(0, -1)} ${p} 301`);

// Agents read agents.txt from other origins, so the draft asks for open CORS.
const agentsTxtHeaders = ['/agents.txt', '/.well-known/agents.txt'].flatMap((p) => [
  p,
  '  Content-Type: text/plain; charset=utf-8',
  '  Access-Control-Allow-Origin: *',
  '  Access-Control-Allow-Methods: GET, OPTIONS',
  '',
]);

const headers = [
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
  ...(production ? ['  Strict-Transport-Security: max-age=31536000'] : ['  X-Robots-Tag: noindex, nofollow']),
  '',
  // Spanish titles live in llms.txt. Say the encoding outright so no browser or
  // crawler has to guess it.
  '/llms.txt',
  '  Content-Type: text/plain; charset=utf-8',
  '',
  ...agentsTxtHeaders,
  // The IndexNow key file is public on purpose; keep it out of search results.
  ...indexNowKeyHeaders,
  '/_astro/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '',
  // Downloads are reached through the lead form; keep the files out of search.
  '/downloads/*',
  '  X-Robots-Tag: noindex',
  '',
  '/unsubscribe/*',
  '  X-Robots-Tag: noindex, nofollow, noarchive',
  '  Referrer-Policy: no-referrer',
  '',
  '/client_form/*',
  '  X-Robots-Tag: noindex, nofollow',
  '',
  '/es/formulario-de-cliente/*',
  '  X-Robots-Tag: noindex, nofollow',
  '',
];

// Pages that moved when the new site opened, with and without the slash.
const movedRedirects = Object.entries(MOVED).flatMap(([from, to]) => [`${from} ${to} 301`, `${from.slice(0, -1)} ${to} 301`]);

// Legacy URLs. Today these live as Cloudflare redirect rules; keeping them here
// lets the rules be deleted at cutover without losing any old link.
const redirects = [
  '/home / 301',
  '/home-716983 / 301',
  '/approach-318656 / 301',
  '/impact / 301',
  '/industries / 301',
  // The booking link the first chatbot gave out (August 2026). It may still be in old emails.
  '/calendar /schedule/ 301',
  '/calendar/ /schedule/ 301',
  // The founder page is now the "Manuel" section of /about/, and the three service pages are one.
  ...movedRedirects,
  // Retired post (2026-10-13).
  '/blog/architect-the-micro-multinational-scaling-global-enterprise-without-headcount-drag/ /blog/operational-capacity-architecture-decoupling-headcount-b2b-scale/ 301',
  '/blog/architect-the-micro-multinational-scaling-global-enterprise-without-headcount-drag /blog/operational-capacity-architecture-decoupling-headcount-b2b-scale/ 301',
  // A common misspelling of agents.txt.
  '/agent.txt /agents.txt 301',
  // Permanent redirects from slashless addresses (generated from the built pages).
  ...slashRedirects,
  // The old hand-written sitemap address. Search engines may still have it on file.
  '/sitemap.xml /sitemap-index.xml 301',
  // Crawlers and feed readers still ask for /favicon.ico by name. The site
  // ships favicon.png, so send the old address to the real file.
  '/favicon.ico /favicon.png 301',
  // The old AI-crawler mirror. Remove the Cloudflare Transform Rule at cutover.
  '/bot/* /:splat 301',
  '',
];

fs.writeFileSync(path.join(dist, '_headers'), headers.join('\n'));
fs.writeFileSync(path.join(dist, '_redirects'), redirects.join('\n'));
console.log(`Edge files written for ${production ? 'production' : 'QA'}.`);
