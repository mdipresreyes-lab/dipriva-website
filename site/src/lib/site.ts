import type { Lang } from './copy';

export const SITE_URL = 'https://www.dipriva.com';
export const ORG_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const IS_PRODUCTION = import.meta.env.PUBLIC_IS_PRODUCTION === true;

export const CONTACT_EMAIL = 'support@dipriva.com';
/** Microsoft Bookings, the free 30-minute Tools Check. One page per language, live since 2026-12-25. */
export const BOOKING_URLS: Record<Lang, string> = {
  en: 'https://bookings.cloud.microsoft/book/DiprivaAppointments@dipriva.com/',
  es: 'https://bookings.cloud.microsoft/book/DiprivaCitas@dipriva.com/',
};
/** The one LinkedIn company URL: footer, company page and Organization sameAs all read this constant. */
export const LINKEDIN_COMPANY = 'https://www.linkedin.com/company/112996520';
export const LINKEDIN_FOUNDER = 'https://www.linkedin.com/in/manueldipres/';
/** Dipriva Studio, the client review and approval workspace for TikTok (separate Worker). */
export const STUDIO_URL = 'https://studio.dipriva.com';

export const homePath = (lang: Lang) => (lang === 'es' ? '/es/' : '/');

/**
 * Fixed URLs. The English paths are printed in downloads and social posts and
 * reviewed by LinkedIn and Meta, so they never change. Spanish pages use
 * Spanish slugs under /es/.
 */
export const paths = {
  schedule: { en: '/schedule/', es: '/es/agendar/' },
  privacy: { en: '/privacy/', es: '/es/privacidad/' },
  about: { en: '/about/', es: '/es/nosotros/' },
  clientForm: { en: '/client_form/', es: '/es/formulario-de-cliente/' },
  blog: { en: '/blog/', es: '/es/blog/' },
  toolsCheck: { en: '/tools-check/', es: '/es/revision-de-herramientas/' },
  solutions: { en: '/solutions/', es: '/es/soluciones/' },
  services: { en: '/services/', es: '/es/servicios/' },
  workshop: { en: '/workshop/', es: '/es/taller/' },
  freeTools: { en: '/free-tools/', es: '/es/recursos-gratis/' },
  accessibility: { en: '/accessibility/', es: '/es/accesibilidad/' },
  terms: { en: '/terms/', es: '/es/terminos/' },
} as const;

export const schedulePath = (lang: Lang = 'en') => paths.schedule[lang];

export const absolute = (path: string) => new URL(path, SITE_URL).toString();

/** Confirmed by Manuel 2026-10-13. Must match the Google Business Profile word for word. */
export const ADDRESS = {
  /** Full street line, exactly as on the Google Business Profile (structured data). */
  street: '2435 Eastern Ave SE Suite 202',
  /** The same address split for display: building, then suite. */
  line1: '2435 Eastern Ave SE',
  line2: 'Suite 202',
  city: 'Grand Rapids',
  region: 'MI',
  postalCode: '49507',
  country: 'US',
} as const;
export const FOUNDING_YEAR = '2019';
/** Registered company that operates the Dipriva Consulting Group brand. Shown in the footer and the privacy policy. */
export const LEGAL_NAME = 'Dipriva LLC';
/** Google Business Profile as a Maps link (built from its CID; both forms resolve). */
export const GBP_URL = 'https://www.google.com/maps?cid=1081221801602927364';
export const INSTAGRAM_URL = 'https://www.instagram.com/dipriva_consulting_group/';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61595351429088';

/**
 * One sentence that says what Dipriva does: the approved description of the new homepage.
 * agents.txt and llms.txt read it from here, so people and AI tools get the same claim.
 */
export const SITE_DESCRIPTION = {
  en: 'Dipriva checks the tools your business already pays for, fixes what’s wrong and teaches your team to use them. The first check is free.',
  es: 'Dipriva revisa las herramientas digitales que tu negocio ya paga, corrige lo que está mal y le enseña a tu equipo a usarlas. La primera revisión es gratuita.',
} as const;

/** Names people search for. They belong in structured data, never in hidden page text. */
export const ALTERNATE_NAMES = ['Dipriva', 'Dipriva Consulting'];

/**
 * The organization, website and founder entities shared by every page.
 *
 * Left out on purpose: telephone. Manuel has no public number to share (2026-10-13).
 */
export function coreGraph() {
  return [
    {
      '@type': 'ProfessionalService',
      '@id': ORG_ID,
      name: 'Dipriva Consulting Group',
      alternateName: ALTERNATE_NAMES,
      legalName: LEGAL_NAME,
      foundingDate: FOUNDING_YEAR,
      address: {
        '@type': 'PostalAddress',
        streetAddress: ADDRESS.street,
        addressLocality: ADDRESS.city,
        addressRegion: ADDRESS.region,
        postalCode: ADDRESS.postalCode,
        addressCountry: ADDRESS.country,
      },
      url: `${SITE_URL}/`,
      logo: absolute('/apple-touch-icon.png'),
      image: absolute('/og-image.png'),
      description: SITE_DESCRIPTION.en,
      slogan: 'Use your tools the right way.',
      founder: { '@id': FOUNDER_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      knowsLanguage: ['en', 'es'],
      knowsAbout: [
        'Business software setup',
        'AI features in business software',
        'Customer follow-up',
        'Bilingual customer service in English and Spanish',
        'Team training',
      ],
      sameAs: [LINKEDIN_COMPANY, INSTAGRAM_URL, FACEBOOK_URL, GBP_URL],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: CONTACT_EMAIL,
        availableLanguage: ['English', 'Spanish'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: 'Dipriva Consulting Group',
      alternateName: ALTERNATE_NAMES,
      inLanguage: ['en', 'es'],
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: 'Manuel Diprés',
      jobTitle: 'Founder',
      worksFor: { '@id': ORG_ID },
      knowsLanguage: ['en', 'es'],
      url: absolute(`${paths.about.en}#manuel`),
      sameAs: [LINKEDIN_FOUNDER],
    },
  ];
}

/**
 * One Service node per thing an owner can get, for the pages that describe them. No offers or
 * prices: prices never appear on the site, in the page or in the data behind it.
 */
export function serviceNode(id: string, name: string, description: string, lang: Lang, page: string) {
  return {
    '@type': 'Service',
    '@id': `${absolute(page)}#${id}`,
    name,
    description,
    url: absolute(page),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'United States' },
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: absolute(paths.schedule[lang]), availableLanguage: ['English', 'Spanish'] },
  };
}

/** The page itself. */
export function webPage(path: string, meta: { title: string; description: string }, lang: Lang, extra: object = {}) {
  const url = absolute(path);
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...extra,
  };
}

/** Questions and answers exactly as the page shows them. */
export function faqPage(path: string, items: readonly { q: string; a: string }[], lang: Lang) {
  const url = absolute(path);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: lang,
    isPartOf: { '@id': `${url}#webpage` },
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

/** Home, then the crumbs, in order. */
export function breadcrumbs(lang: Lang, crumbs: { label: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ label: lang === 'es' ? 'Inicio' : 'Home', path: homePath(lang) }, ...crumbs].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absolute(c.path),
    })),
  };
}

export function graph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export function formatDate(date: Date | null, lang: Lang = 'en') {
  if (!date) return null;
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-US' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export const readingMinutes = (words: number) => Math.max(1, Math.round(words / 230));
