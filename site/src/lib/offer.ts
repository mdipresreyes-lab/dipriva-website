/**
 * The offer, in the approved words, in English and Spanish. Every page that names the
 * Tools Check, the five answers or the three ways to get help reads them from here, so
 * the same promise never appears in two versions.
 *
 * Source: the "Dipriva Site Copy" and "Voice and Tone" documents (December 2026).
 * Rules: no prices, no promised results, no client names, no em dashes. Spanish uses
 * "tú" and says "herramientas digitales" the first time on a page. When one language
 * changes, the other changes in the same commit.
 */
import type { Lang } from './copy';

type Both<T> = Record<Lang, T>;

/** The one main button. It always goes to the schedule page. */
export const CTA: Both<string> = {
  en: 'Book a free Tools Check',
  es: 'Agenda tu revisión gratuita',
};

/** The button beside it, in the other language, for the other language's schedule page. */
export const OTHER_LANGUAGE_CTA: Both<string> = {
  en: 'Agenda en español',
  es: 'Book in English',
};

/** What happens in a Tools Check. */
export const steps: Both<{ title: string; body: string }[]> = {
  en: [
    { title: 'You pick', body: 'Choose one tool your customers reach you through.' },
    { title: 'We test it together', body: 'You share your screen. We never need your password.' },
    { title: 'You keep the answer', body: 'One signed page, even when the answer is no.' },
  ],
  es: [
    { title: 'Tú eliges', body: 'Elige una herramienta por la que te escriben tus clientes.' },
    { title: 'La probamos juntos', body: 'Compartes tu pantalla. Nunca necesitamos tu contraseña.' },
    { title: 'La respuesta es tuya', body: 'Una página firmada, aunque la respuesta sea no.' },
  ],
};

/** The five answers, word for word. `next` is what the owner does with each one. */
export const answers: Both<{ title: string; body: string; next: string }[]> = {
  en: [
    { title: 'It works.', body: 'You don’t need us for this one.', next: 'Nothing. Keep the page and get back to work.' },
    { title: 'It’s switched off.', body: 'We show you where to turn it on.', next: 'Turn it on. The tool’s own support line can help.' },
    { title: 'It’s set up wrong.', body: 'We tell you what to fix first.', next: 'Fix it yourself, fix it with us, or have us do it.' },
    { title: 'It costs extra.', body: 'We tell you what to ask before you pay.', next: 'Decide if it’s worth it, with the right questions in hand.' },
    { title: 'It can’t do this.', body: 'Then we talk about a new tool, in an account you own.', next: 'Look at something new, now that you know you need it.' },
  ],
  es: [
    { title: 'Funciona.', body: 'Para esta no nos necesitas.', next: 'Nada. Guarda la página y sigue con lo tuyo.' },
    { title: 'Está desactivada.', body: 'Te mostramos dónde activarla.', next: 'Actívala. La línea de soporte de la propia herramienta puede ayudarte.' },
    { title: 'Mal configurada.', body: 'Te decimos qué corregir primero.', next: 'Corrígela por tu cuenta, con nosotros, o deja que lo hagamos por ti.' },
    { title: 'Se cobra aparte.', body: 'Te decimos qué preguntar antes de pagar.', next: 'Decide si vale la pena, con las preguntas correctas en la mano.' },
    {
      title: 'No puede hacerlo.',
      body: 'Entonces hablamos de una herramienta nueva, en una cuenta que sea tuya.',
      next: 'Busca algo nuevo, ahora que sabes que lo necesitas.',
    },
  ],
};

/** Three ways to get help after the check. `service` is the name of what the owner gets. */
export const ways: Both<{ id: string; title: string; service: string; body: string }[]> = {
  en: [
    {
      id: 'plan',
      title: 'You do it',
      service: '90-Day Plan',
      body: 'We write a 90-Day Plan that covers every tool you pay for, with a name and a date on each step.',
    },
    {
      id: 'session',
      title: 'We do it together',
      service: 'Private Build Session',
      body: 'We sit down with you in a Private Build Session, in person, and set it up on your own accounts.',
    },
    {
      id: 'setup',
      title: 'We do it for you',
      service: 'Setup and Monthly Care',
      body: 'We set it up, train your team and send one page a month that shows how it’s going.',
    },
  ],
  es: [
    {
      id: 'plan',
      title: 'Lo haces tú',
      service: 'Plan de 90 Días',
      body: 'Escribimos un Plan de 90 Días que cubre todas las herramientas que pagas, con un nombre y una fecha en cada paso.',
    },
    {
      id: 'session',
      title: 'Lo hacemos juntos',
      service: 'Sesión Privada de Configuración',
      body: 'Nos sentamos contigo en una Sesión Privada de Configuración, en persona, y la dejamos configurada en tus propias cuentas.',
    },
    {
      id: 'setup',
      title: 'Lo hacemos por ti',
      service: 'Implementación y Mantenimiento Mensual',
      body: 'Configuramos la herramienta, capacitamos a tu equipo y te enviamos una página al mes que muestra cómo va.',
    },
  ],
};

/** Where a check helps. Examples, never presented as client stories. */
export const examples: Both<{ h2: string; note: string; items: { who: string; body: string }[] }> = {
  en: {
    h2: 'Where a Tools Check helps',
    note: 'These are examples, not client stories.',
    items: [
      { who: 'Insurance agency', body: 'Renewals come due in 60 days. Does your agency system remind those clients, or does someone have to remember?' },
      { who: 'Roofing company', body: 'Ten estimates went out last month and no one has followed up. Can your job software do it?' },
      { who: 'Property manager', body: 'Rental inquiries arrive after 5 p.m., in two languages. Does your platform answer both?' },
      { who: 'Tax office', body: 'The same ten questions come in every February. Can your client portal answer them?' },
    ],
  },
  es: {
    h2: 'Dónde ayuda una revisión',
    note: 'Son ejemplos, no historias de clientes.',
    items: [
      { who: 'Agencia de seguros', body: 'Hay pólizas que vencen en 60 días. ¿Tu sistema les avisa a esos clientes o alguien tiene que acordarse?' },
      { who: 'Empresa de techado', body: 'El mes pasado salieron diez cotizaciones y nadie les ha dado seguimiento. ¿Puede hacerlo el programa con que manejas tus trabajos?' },
      { who: 'Administrador de propiedades', body: 'Las consultas de alquiler llegan después de las 5:00 p. m., en dos idiomas. ¿Tu plataforma contesta en los dos?' },
      { who: 'Oficina de impuestos', body: 'Cada febrero llegan las mismas diez preguntas. ¿Puede contestarlas tu portal de clientes?' },
    ],
  },
};

/** What a check covers. This sentence also closes every written answer. */
export const COVERAGE: Both<string> = {
  en: 'The tool you show us, on the day you show it. It is not a security, legal or compliance review.',
  es: 'La herramienta que nos muestras, el día que la muestras. No es una revisión de seguridad, legal ni de cumplimiento normativo.',
};

/** The reply promise. The dipriva-leads Worker sets each reply date by the same rule. */
export const REPLY_PROMISE: Both<string> = {
  en: 'Write by 3\u00a0p.m. on a business day and Manuel answers the same day. After that, he answers the next business day.',
  es: 'Escribe antes de las 3:00\u00a0p.\u00a0m. de un día hábil y Manuel te responde el mismo día. Después de esa hora, te responde el siguiente día hábil.',
};

/** Free advice for owners, named on purpose: some of them don't need Dipriva. */
export const SBDC_FINDER = 'https://americassbdc.org/find-your-sbdc/';
