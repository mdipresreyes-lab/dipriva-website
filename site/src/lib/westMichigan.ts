/**
 * West Michigan page, English and Spanish. Its one job: show people searching nearby that
 * Dipriva is local and works in both languages.
 *
 * Rules this page keeps:
 * - It never calls anyone a West Michigan client. Past work carries no location.
 * - The free check is online. Build sessions and workshops are the in-person part.
 * - It names free local help, because some owners need only that.
 */
import type { Lang } from './copy';

export const westMichiganPath = (lang: Lang) =>
  lang === 'es' ? '/es/industrias/oeste-de-michigan/' : '/industries/west-michigan/';

type Localized = {
  meta: { title: string; description: string };
  crumb: string;
  line: string;
  h1: readonly [string, string];
  sub: string;
  local: { h2: string; items: { title: string; body: string }[] };
  office: { h2: string; body: string; map: string };
  faq: { h2: string; items: { q: string; a: string }[] };
  closing: { h2: string; body: string };
};

export const westMichigan: Record<Lang, Localized> = {
  en: {
    meta: {
      title: 'Help With Your Business Tools in West Michigan | Dipriva',
      description:
        'Dipriva is in Grand Rapids. We check the tools your business already pays for, AI features included, in English and Spanish. The first check is free.',
    },
    crumb: 'West Michigan',
    line: 'For owner-led businesses in Grand Rapids and West Michigan',
    h1: ['Someone local to check ', 'the tools you already pay for.'],
    sub: 'Our office is in Grand Rapids. We check your email, booking page, customer list or job software with you, in English or Spanish, and tell you in writing what to fix, or that it already works.',
    local: {
      h2: 'What being nearby changes.',
      items: [
        {
          title: 'We can sit down with you.',
          body: 'Private Build Sessions and Owner Workshops happen in person. The free check stays online, so it takes 30 minutes and not half a day.',
        },
        {
          title: 'We test in English and Spanish.',
          body: 'If some of your customers write in Spanish, we look at what your tools send back to them.',
        },
        {
          title: 'We’ll name the free help.',
          body: 'The Michigan Small Business Development Center gives owners free advice, and Grand Rapids Community College runs AI workshops. If that’s all you need, we’ll say so.',
        },
      ],
    },
    office: {
      h2: 'Where to find us.',
      body: 'We meet in person by arrangement. Book a check or write first, and we’ll agree on a day.',
      map: 'Open in Google Maps',
    },
    faq: {
      h2: 'Questions owners here ask.',
      items: [
        {
          q: 'Do you only work with West Michigan businesses?',
          a: 'No. We work online with owners anywhere, and in person by arrangement, in English or Spanish.',
        },
        {
          q: 'Can you come to my business?',
          a: 'Yes, for a Private Build Session, by arrangement. It starts with the free Tools Check online.',
        },
        {
          q: 'Do you help with AI?',
          a: 'Yes, starting with the AI features inside the tools you already use. We help you decide which ones to turn on, which need a person watching, and which to leave off.',
        },
      ],
    },
    closing: { h2: 'Start with one tool.', body: 'The check is free, it’s online, and the answer comes in writing.' },
  },
  es: {
    meta: {
      title: 'Ayuda con tus herramientas en West Michigan | Dipriva',
      description:
        'Dipriva está en Grand Rapids. Revisamos las herramientas digitales que tu negocio ya paga, incluidas sus funciones de IA, en español y en inglés. Empieza gratis.',
    },
    crumb: 'West Michigan',
    line: 'Para negocios dirigidos por sus dueños en Grand Rapids y West Michigan',
    h1: ['Alguien de aquí para revisar ', 'las herramientas digitales que ya pagas.'],
    sub: 'Nuestra oficina está en Grand Rapids. Revisamos contigo tu correo, tu página de citas, tu lista de clientes o el programa con que manejas tus trabajos, en español o en inglés, y te decimos por escrito qué corregir, o que ya funciona.',
    local: {
      h2: 'Lo que cambia al estar cerca.',
      items: [
        {
          title: 'Podemos sentarnos contigo.',
          body: 'Las Sesiones Privadas de Configuración y los Talleres para Dueños de Negocio son en persona. La revisión gratuita es en línea, para que te tome 30 minutos y no medio día.',
        },
        {
          title: 'Probamos en español y en inglés.',
          body: 'Si algunos de tus clientes escriben en español, miramos qué les contestan tus herramientas.',
        },
        {
          title: 'Te decimos dónde hay ayuda gratis.',
          body: 'El Michigan Small Business Development Center asesora gratis a dueños de negocio, y Grand Rapids Community College ofrece talleres de IA. Si eso es todo lo que necesitas, te lo decimos.',
        },
      ],
    },
    office: {
      h2: 'Dónde encontrarnos.',
      body: 'Nos reunimos en persona previo acuerdo. Agenda una revisión o escríbenos primero, y acordamos el día.',
      map: 'Abrir en Google Maps',
    },
    faq: {
      h2: 'Lo que preguntan los dueños de aquí.',
      items: [
        {
          q: '¿Solo trabajan con negocios de West Michigan?',
          a: 'No. Trabajamos en línea con dueños en cualquier lugar, y en persona previo acuerdo, en español o en inglés.',
        },
        {
          q: '¿Pueden venir a mi negocio?',
          a: 'Sí, para una Sesión Privada de Configuración, previo acuerdo. Todo empieza con la revisión gratuita en línea.',
        },
        {
          q: '¿Ayudan con la IA?',
          a: 'Sí, empezando por las funciones de IA que ya traen tus herramientas. Te ayudamos a decidir cuáles activar, cuáles necesitan que una persona las vigile y cuáles dejar apagadas.',
        },
      ],
    },
    closing: { h2: 'Empieza por una herramienta.', body: 'La revisión es gratuita, es en línea, y la respuesta llega por escrito.' },
  },
};
