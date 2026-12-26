// Accessibility test: opens every built page in Chrome and runs axe-core on it (WCAG 2.0, 2.1 and 2.2,
// levels A and AA), once as a phone in light colors and once as a computer in dark ones.
//
//   npm run build && npm run check:a11y
//
// Exit code 1 when a page has a problem. An automatic test finds only part of what can go wrong, so
// after a change to the layout, the menus, the chat or a form, also go through the page with the
// keyboard alone, zoomed in to 400%, and with a screen reader when there is one at hand.
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const axe = fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (!fs.existsSync(dist)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(2);
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const wanted = path.normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  let file = path.join(dist, wanted);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!file.startsWith(dist) || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' }).end(fs.readFileSync(file));
});
await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const base = `http://127.0.0.1:${server.address().port}`;

const pages = fs
  .readdirSync(dist, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.html'))
  .map((f) => `/${f.split(path.sep).join('/').replace(/index\.html$/, '')}`)
  .sort();

const setups = [
  { name: 'phone, light', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme: 'light' },
  { name: 'computer, dark', viewport: { width: 1280, height: 900 }, colorScheme: 'dark' },
];

// The Chrome on this machine. CHROME_PATH points to another one.
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const found = new Map();
let runs = 0;

for (const { name, ...options } of setups) {
  const context = await browser.newContext({ ...options, reducedMotion: 'reduce' });
  await context.route('**/*', (route) => (route.request().url().startsWith(base) ? route.continue() : route.abort()));
  const queue = [...pages];
  const work = async () => {
    for (let address = queue.shift(); address; address = queue.shift()) {
      const page = await context.newPage();
      await page.goto(base + address, { waitUntil: 'load' });
      // axe can't judge text over a gradient, so the faint grid behind the headings is taken away first.
      await page.addStyleTag({ content: '.grid-paper, .spotlight::before { background-image: none !important }' });
      await page.evaluate(axe);
      const problems = await page.evaluate(async () => {
        const result = await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
          resultTypes: ['violations'],
        });
        return result.violations.flatMap((v) => v.nodes.map((n) => ({ rule: v.id, help: v.help, html: n.html.replace(/\s+/g, ' ').slice(0, 160) })));
      });
      for (const { rule, help, html } of problems) {
        const key = `${rule}: ${help}\n    ${html}`;
        found.set(key, [...(found.get(key) ?? []), `${address} (${name})`]);
      }
      runs++;
      await page.close();
    }
  };
  await Promise.all([work(), work(), work()]);
  await context.close();
}

await browser.close();
server.close();

if (found.size) {
  console.error(`Accessibility test: ${found.size} problem(s) on ${pages.length} pages.\n`);
  for (const [problem, where] of found) console.error(`  ${problem}\n    on ${where.slice(0, 4).join(', ')}${where.length > 4 ? ` and ${where.length - 4} more` : ''}\n`);
  process.exit(1);
}
console.log(`Accessibility test: ${pages.length} pages, ${runs} runs, no problems found.`);
