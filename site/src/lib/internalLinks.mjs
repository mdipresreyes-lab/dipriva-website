/**
 * Internal links in blog Markdown end in a slash, the one URL form this site uses
 * (trailingSlash: 'always'): `/strategy` becomes `/strategy/` and
 * `https://www.dipriva.com/strategy` becomes `https://www.dipriva.com/strategy/`.
 *
 * Left alone: links that already end in a slash, links to a file (the last path segment has an
 * extension, such as /llms.txt or a PDF), hash-only and mailto links, and links to other sites.
 * Query strings and hashes are kept.
 */
const INTERNAL = /^(https?:\/\/(?:www\.)?dipriva\.com)?(\/(?!\/)[^?#]*)([?#].*)?$/i;

export function withTrailingSlash(href) {
  if (typeof href !== 'string') return href;
  const m = href.match(INTERNAL);
  if (!m) return href;
  const [, origin = '', pathname, rest = ''] = m;
  if (pathname.endsWith('/')) return href;
  const last = pathname.split('/').pop() ?? '';
  if (/\.[a-z0-9]{1,8}$/i.test(last)) return href;
  return `${origin}${pathname}/${rest}`;
}

/**
 * Pages that moved for good when the new site opened (December 2026): old address, new address.
 * One list, three readers: links in posts are rewritten here at build time, the blog gate counts an
 * old link as its new page, and write-edge-files.mjs turns every pair into a permanent redirect.
 */
export const MOVED = {
  '/services/corporate-strategy/': '/services/',
  '/services/startup-operations/': '/services/',
  '/services/ai-automation/': '/solutions/',
  '/about/manuel-dipres/': '/about/',
  '/es/servicios/estrategia-corporativa/': '/es/servicios/',
  '/es/servicios/operaciones-de-startups/': '/es/servicios/',
  '/es/servicios/ia-y-automatizacion/': '/es/soluciones/',
  '/es/nosotros/manuel-dipres/': '/es/nosotros/',
};

/** The address a link should carry today: the slash form, and the new page when the old one moved. */
export function currentLink(href) {
  const slashed = withTrailingSlash(href);
  const m = typeof slashed === 'string' ? slashed.match(INTERNAL) : null;
  if (!m) return slashed;
  const [, origin = '', pathname, rest = ''] = m;
  return MOVED[pathname] ? `${origin}${MOVED[pathname]}${rest}` : slashed;
}

/** Apply both rules to every <a href="..."> in rendered HTML. */
export function fixInternalLinks(html) {
  return html.replace(/(<a\s[^>]*?\bhref=")([^"]*)(")/g, (_m, open, href, close) => `${open}${currentLink(href)}${close}`);
}
