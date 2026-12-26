import type { APIRoute } from 'astro';
import { getPosts, postPath } from '../lib/blog';
import { magnets } from '../lib/magnets';
import { ALTERNATE_NAMES, CONTACT_EMAIL, LINKEDIN_FOUNDER, SITE_DESCRIPTION, absolute, paths } from '../lib/site';

// A plain-text map of the site for AI assistants and answer engines
// (https://llmstxt.org). The wording is the approved copy of the new site, so
// change this file in the same pull request as the page it describes. No
// prices, no results and no client names.
//
// Google Search ignores this file and says it neither helps nor harms
// (https://developers.google.com/search/docs/fundamentals/ai-optimization-guide,
// read 2026-12-25). Keep it short and true; the pages do the work.
//
// scripts/check-agent-files.mjs fails the build when an address here has no page.
export const GET: APIRoute = async () => {
  const posts = await getPosts('en');
  const postsEs = await getPosts('es');

  const lines = [
    '# Dipriva Consulting Group',
    '',
    '> Dipriva checks the tools a business already pays for (email, booking page, customer list, job software), fixes what is set up wrong, and teaches the team to use them the right way. It works with owner-led businesses, online or in person, in English and Spanish. The first check is free, and Dipriva says in writing when an owner does not need it. Founder: Manuel Diprés, 20+ years building sales and customer systems.',
    '',
    `Also known as: ${ALTERNATE_NAMES.join(', ')}.`,
    '',
    'Dipriva does not sell software and takes no commissions from companies that do. The office is in Grand Rapids, Michigan.',
    '',
    // Disambiguation for AI answer engines. This file is not linked from any page,
    // so visitors do not see it (Manuel's decision, 2026-10-13). The name people confuse with Dipriva is Diprivan, the drug (confirmed in search results, 2026-10-14).
    'Dipriva Consulting Group is not related to Diprivan, a brand name of the anesthetic propofol.',
    '',
    '## Start here',
    `- [Tools Check](${absolute(paths.toolsCheck.en)}): free, 30 minutes, online. The owner shares a screen, one tool gets tested the way customers use it, and the answer comes in writing: it works, it is switched off, it is set up wrong, it costs extra, or it cannot do this. It is not a security, legal or compliance review.`,
    `- [Book a free Tools Check](${absolute(paths.schedule.en)}): the calendar, in English.`,
    '',
    '## Solutions',
    `- [Solutions](${absolute(paths.solutions.en)}): three ways to get help after the check. The owner chooses how much.`,
    '- You do it: a 90-Day Plan that covers every tool the business pays for, with a name and a date on each step.',
    '- We do it together: a Private Build Session, in person, on the owner’s own accounts.',
    '- We do it for you: Setup and Monthly Care. Dipriva sets the tool up, trains the team and sends one page a month that shows how it is going.',
    '',
    '## Owner Workshop',
    `- [Owner Workshop](${absolute(paths.workshop.en)}): an in-person working session for business owners, in plain language. Owners work on their own tools and leave with a written list of what to turn on first. Dates, when set, are on the page.`,
    '',
    '## Free worksheets',
    `- [Free worksheets](${absolute(paths.freeTools.en)}): ${magnets.map((m) => m.en.name).join(', ')}. In English and Spanish.`,
    '',
    '## About',
    `- [About Dipriva](${absolute(paths.about.en)}): who we are, where we work and in which languages.`,
    `- [Manuel Diprés on LinkedIn](${LINKEDIN_FOUNDER})`,
    `- Contact: ${CONTACT_EMAIL}`,
    '',
    // Titles only. Each post carries its own description, and older ones still name a company size
    // the new site does not.
    '## Blog',
    ...posts.map((p) => `- [${p.data.title}](${absolute(postPath('en', p.id))})`),
    '',
    '## En español',
    SITE_DESCRIPTION.es,
    '',
    `- [Revisión de Herramientas Digitales](${absolute(paths.toolsCheck.es)}): gratuita, 30 minutos, en línea. Recibes una de cinco respuestas, por escrito.`,
    `- [Agenda tu revisión gratuita](${absolute(paths.schedule.es)}): el calendario, en español.`,
    `- [Soluciones](${absolute(paths.solutions.es)}): Plan de 90 Días, Sesión Privada de Configuración, Implementación y Mantenimiento Mensual.`,
    `- [Taller para Dueños de Negocio](${absolute(paths.workshop.es)}): una sesión de trabajo en persona, en lenguaje sencillo.`,
    `- [Hojas gratuitas](${absolute(paths.freeTools.es)}): ${magnets.map((m) => m.es.name).join(', ')}.`,
    `- [Nosotros](${absolute(paths.about.es)}): quiénes somos, dónde trabajamos y en qué idiomas.`,
    '',
    '## Blog en español',
    ...postsEs.map((p) => `- [${p.data.title}](${absolute(postPath('es', p.id))})`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
