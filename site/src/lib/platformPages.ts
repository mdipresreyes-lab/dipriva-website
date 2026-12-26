import type { Lang } from './copy';
import { paths, schedulePath } from './site';

// Short pages that social posts name instead of a long address: dipriva.com/instagram,
// /facebook and, later, /linkedin. Each lists the same offers. Every link carries
// UTM tags, so Google Analytics can tell which platform sent the visit.
//
// The English wording of each action is the call to action in dipriva-social
// (config/cta.json). The two files change together.

export type PlatformId = 'instagram' | 'facebook' | 'linkedin';

export const UTM_CAMPAIGN = 'profile-page';

export interface PlatformOffer {
  id: string;
  /** Page the offer opens, per language. */
  path: Record<Lang, string>;
  /** The approved call to action wording. */
  action: Record<Lang, string>;
  /** One line on what the visitor gets. */
  line: Record<Lang, string>;
  /** Button label. */
  cta: Record<Lang, string>;
}

export const platformOffers: PlatformOffer[] = [
  {
    id: 'book-session',
    path: { en: schedulePath('en'), es: schedulePath('es') },
    action: { en: 'Book a free Tools Check', es: 'Agenda tu revisión gratuita' },
    line: {
      en: 'Share your screen for 30 minutes. We look at one tool you already pay for and put the answer in writing.',
      es: 'Comparte tu pantalla 30 minutos. Vemos una herramienta digital que ya pagas y te damos la respuesta por escrito.',
    },
    cta: { en: 'Pick a time', es: 'Elige día y hora' },
  },
  {
    id: 'workshop-list',
    path: { en: paths.workshop.en, es: paths.workshop.es },
    action: { en: 'Hear about the next Owner Workshop', es: 'Entérate del próximo Taller para Dueños de Negocio' },
    line: {
      en: 'In person, with other owners. You work on your own tools and leave with a written list.',
      es: 'En persona, junto a otros dueños. Trabajas con tus propias herramientas y te llevas una lista escrita.',
    },
    cta: { en: 'Tell me the next date', es: 'Avísame de la próxima fecha' },
  },
  {
    id: 'sales-kit',
    path: { en: '/strategy/', es: '/es/estrategia/' },
    action: { en: 'Get the free Sales Follow-Up Kit', es: 'Descarga gratis el Kit de seguimiento de ventas' },
    line: {
      en: 'Five messages to send after a quote, the day for each one, and a tracker that sets the dates.',
      es: 'Cinco mensajes para enviar después de una cotización, el día de cada uno y una hoja que pone las fechas.',
    },
    cta: { en: 'Get the kit', es: 'Descarga el kit' },
  },
  {
    id: 'automate-first',
    path: { en: '/ai-automation/', es: '/es/ia-automatizacion/' },
    action: { en: 'Get the free Where to Automate First worksheet', es: 'Descarga gratis la hoja Por dónde automatizar primero' },
    line: {
      en: 'Score the tasks your team repeats and see which one to hand to a tool first.',
      es: 'Califica las tareas que tu equipo repite y mira cuál conviene dejarle primero a una herramienta.',
    },
    cta: { en: 'Get the worksheet', es: 'Descarga la hoja' },
  },
  {
    id: 'roadmap-90',
    path: { en: '/startup/', es: '/es/startup/' },
    action: { en: 'Get the free 90-Day Operating Roadmap', es: 'Descarga gratis la Hoja de ruta operativa de 90 días' },
    line: {
      en: 'One page to hand off the work that only you can do today, with a name and a date.',
      es: 'Una página para delegar lo que hoy solo tú puedes hacer, con un nombre y una fecha.',
    },
    cta: { en: 'Get the roadmap', es: 'Descarga la hoja de ruta' },
  },
];

export interface PlatformCopy {
  path: Record<Lang, string>;
  name: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  /** Headline: plain start, highlighted end. */
  h1: Record<Lang, readonly [string, string]>;
  intro: Record<Lang, string>;
}

const page = (name: string, slug: string): PlatformCopy => ({
  path: { en: `/${slug}/`, es: `/es/${slug}/` },
  name,
  title: { en: `From ${name}: every link in one place | Dipriva`, es: `Desde ${name}: todos los enlaces | Dipriva` },
  description: {
    en: `Everything Dipriva mentions on ${name}, in one place: the free Tools Check, the Owner Workshop and three free worksheets.`,
    es: `Todo lo que Dipriva menciona en ${name}, en un solo lugar: la revisión gratuita, el Taller para Dueños de Negocio y tres hojas gratuitas.`,
  },
  h1: { en: [`What you saw on ${name}, `, 'in one place.'], es: [`Lo que viste en ${name}, `, 'en un solo lugar.'] },
  intro: {
    en: 'Start with the free Tools Check, or take a worksheet and do it yourself.',
    es: 'Empieza por la revisión gratuita, o llévate una hoja y hazlo por tu cuenta.',
  },
});

export const platformPages: Partial<Record<PlatformId, PlatformCopy>> = {
  instagram: page('Instagram', 'instagram'),
  facebook: page('Facebook', 'facebook'),
};

/** A link to an offer, tagged for Google Analytics. */
export const taggedPath = (path: string, platform: PlatformId): string =>
  `${path}?utm_source=${platform}&utm_medium=social&utm_campaign=${UTM_CAMPAIGN}`;
