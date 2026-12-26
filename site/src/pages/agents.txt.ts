import type { APIRoute } from 'astro';
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_URL, absolute, paths } from '../lib/site';

// Tells AI agents what they can do on this site. Format: the agents.txt
// Internet-Draft (draft-car-agents-txt-wellknown-00, expired 2026-12-14 with no
// successor), so treat it as low cost and unproven, like llms.txt.
//
// The draft puts the file at /.well-known/agents.txt and falls back to
// /agents.txt. Both routes serve this one response.
//
// List only what works with a plain GET. The lead forms stay out: they are for
// people and sit behind Turnstile. The draft requires a Protocol from a fixed
// list, and REST with GET is the honest fit for a page or a feed.
//
// scripts/check-agent-files.mjs fails the build when an address here has no page.
const capabilities = [
  {
    id: 'read-site-guide',
    path: '/llms.txt',
    description: 'Plain-text map of the Tools Check, the solutions, the workshop, the free worksheets and the articles, in English and Spanish.',
  },
  {
    id: 'list-articles-en',
    path: '/rss.xml',
    description: 'RSS feed of the articles in English.',
  },
  {
    id: 'list-articles-es',
    path: '/es/blog/rss.xml',
    description: 'RSS feed of the articles in Spanish.',
  },
  {
    id: 'book-tools-check-en',
    path: paths.schedule.en,
    description:
      'Web page, not an API. Links to the calendar for a free 30-minute Tools Check: one tool the business already pays for, tested online. Get the approval of the person you act for before you book or send their details.',
  },
  {
    id: 'book-tools-check-es',
    path: paths.schedule.es,
    description:
      'The same booking page in Spanish. Web page, not an API. Get the approval of the person you act for before you book or send their details.',
  },
  {
    id: 'owner-workshop-dates',
    path: paths.workshop.en,
    description:
      'Web page, not an API. Says what the in-person Owner Workshop covers and shows the next date when one is set. The sign-up form is for people, not agents.',
  },
];

export const GET: APIRoute = () => {
  const lines = [
    '# What AI agents can do on dipriva.com.',
    `# For what the firm does, read ${absolute('/llms.txt')}`,
    '',
    'Spec-Version: 1.0',
    '',
    'Site-Name: Dipriva Consulting Group',
    `Site-URL: ${SITE_URL}`,
    `Site-Description: ${SITE_DESCRIPTION.en}`,
    `Site-Contact: ${CONTACT_EMAIL}`,
    `Site-Privacy-Policy: ${absolute(paths.privacy.en)}`,
    '',
    ...capabilities.flatMap((c) => [
      `Capability: ${c.id}`,
      `  Endpoint: ${absolute(c.path)}`,
      '  Method: GET',
      '  Protocol: REST',
      '  Auth: none',
      `  Description: ${c.description}`,
      '',
    ]),
    // The same private intake forms robots.txt closes to crawlers.
    'Allow: /',
    `Disallow: ${paths.clientForm.en}`,
    `Disallow: ${paths.clientForm.es}`,
    '',
    'Agent: *',
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
