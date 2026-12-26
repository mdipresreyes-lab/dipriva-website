/**
 * Gate for the two files AI tools read, llms.txt and agents.txt. Fails (exit 1) when:
 *   1. either file lists an address on www.dipriva.com that this build has no page or file for,
 *      or that _redirects sends somewhere else;
 *   2. /agents.txt and /.well-known/agents.txt differ.
 *
 * Both files are generated, so a page that moves or a post that is retired can leave a dead
 * address behind without anyone seeing it. It also keeps a file that describes new pages from
 * going live before those pages do. Runs last in npm run build.
 *
 * Usage: node scripts/check-agent-files.mjs [dist folder]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'https://www.dipriva.com';
const dist = path.resolve(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist'));
const read = (name) => fs.readFileSync(path.join(dist, name), 'utf8');

const redirected = new Set(
  read('_redirects')
    .split('\n')
    .map((line) => line.trim().split(/\s+/)[0])
    .filter((from) => from && !from.startsWith('#')),
);

const failures = [];
let checked = 0;
for (const name of ['llms.txt', 'agents.txt']) {
  // An address ends at white space or at the closing parenthesis of a Markdown link.
  const addresses = new Set(read(name).match(/https:\/\/www\.dipriva\.com[^\s)]*/g) ?? []);
  if (addresses.size === 0) failures.push(`${name}: lists no address on ${HOST}`);
  for (const address of addresses) {
    checked++;
    const route = decodeURI(new URL(address).pathname);
    const file = path.join(dist, route, route.endsWith('/') ? 'index.html' : '');
    if (redirected.has(route)) failures.push(`${name}: ${route} redirects; list the page it goes to`);
    else if (!fs.existsSync(file) || !fs.statSync(file).isFile()) failures.push(`${name}: ${route} is not in this build`);
  }
}
if (read('agents.txt') !== read('.well-known/agents.txt')) failures.push('/agents.txt and /.well-known/agents.txt differ');

for (const f of failures) console.log(`FAIL  ${f}`);
console.log(`\nAgent files: ${checked} addresses in llms.txt and agents.txt checked, ${failures.length} failure(s).`);
process.exit(failures.length ? 1 : 0);
