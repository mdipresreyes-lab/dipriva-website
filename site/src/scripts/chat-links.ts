/**
 * Finds the addresses in one of Lea's replies, so the chat window can show them
 * as links. Only Dipriva's own pages, its two booking pages and the support
 * address become links; any other address stays plain text, because the reply
 * comes from a model.
 */
export type ChatLink = { href: string; label: string };

const ADDRESS = /https:\/\/[^\s<>"]+|support@dipriva\.com/g;
const OWN_HOSTS = new Set(['www.dipriva.com', 'dipriva.com']);

/** `calendars` maps each booking page to its button text, because that address is too long to read in a chat bubble. */
function toLink(address: string, calendars: Record<string, string>): ChatLink | null {
  if (!address.startsWith('https:')) return { href: `mailto:${address}`, label: address };
  const page = address.replace(/\/$/, '');
  if (calendars[`${page}/`]) return { href: `${page}/`, label: calendars[`${page}/`] };
  try {
    const url = new URL(address);
    return OWN_HOSTS.has(url.hostname) ? { href: url.href, label: page.replace(/^https:\/\/(www\.)?/, '') } : null;
  } catch {
    return null;
  }
}

export function linkParts(reply: string, calendars: Record<string, string>): (string | ChatLink)[] {
  const parts: (string | ChatLink)[] = [];
  let from = 0;
  for (const match of reply.matchAll(ADDRESS)) {
    const address = match[0].replace(/[.,;:!?)\]*]+$/, '');
    const link = toLink(address, calendars);
    if (!link) continue;
    parts.push(reply.slice(from, match.index), link);
    from = match.index + address.length;
  }
  parts.push(reply.slice(from));
  return parts.filter((part) => part !== '');
}
