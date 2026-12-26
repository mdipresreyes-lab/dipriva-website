import leadForm from './leadForm.json';
import type { Lang } from './copy';
import { IS_PRODUCTION } from './site';

// leadForm.json is a byte copy of config/lead-form.json in dipriva-social. The
// dipriva-leads Worker validates every submission against that file, so the two
// change together. scripts/check-lead-form.mjs fails the build on drift.
export { leadForm };

export type MagnetId = keyof typeof leadForm.magnets;

const PRODUCTION_ENDPOINT = 'https://dipriva-leads.dipriva.workers.dev/lead';
const PRODUCTION_SITE_KEY = '0x4AAAAAAFR5I3CWM37-aNoY';
// Cloudflare's public Turnstile test key: always passes, never reaches a real check.
const TEST_SITE_KEY = '1x00000000000000000000AA';

/**
 * Where the form posts. Production posts to the live Worker. Every other build
 * posts to PUBLIC_LEADS_ENDPOINT when one is set (a separate QA Worker with its
 * own database), and otherwise runs dry: it validates, shows the success state
 * and sends nothing. A QA build can never write to the production lead list.
 */
export const LEADS_ENDPOINT: string = IS_PRODUCTION
  ? PRODUCTION_ENDPOINT
  : (import.meta.env.PUBLIC_LEADS_ENDPOINT ?? '');

/** The same Worker, the Owner Workshop list. */
export const WORKSHOP_ENDPOINT: string = LEADS_ENDPOINT.replace(/\/lead$/, '/workshop');

export const TURNSTILE_SITE_KEY: string = IS_PRODUCTION
  ? PRODUCTION_SITE_KEY
  : (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? TEST_SITE_KEY);

export interface DownloadFile {
  label: Record<Lang, string>;
  href: Record<Lang, string>;
  type: string;
}

interface Phase {
  label: string;
  title: string;
  body: string;
  example: [string, string, string];
}

type Preview =
  | { kind: 'startup'; columns: [string, string, string]; phases: Phase[]; rule: string }
  | {
      kind: 'strategy';
      columns: [string, string, string];
      touches: { n: number; day: string; purpose: string }[];
      notes: string[];
    }
  | {
      kind: 'ai';
      columns: [string, string, string, string, string];
      example: [string, string, string, string, string];
      formula: string;
      scales: string[];
      rule: string;
    };

export interface MagnetCopy {
  path: string;
  name: string;
  title: string;
  description: string;
  /** Headline: plain start, highlighted end. */
  h1: readonly [string, string];
  intro: string;
  /** Answer-first summary for search and AI engines. */
  summary: string;
  formats: string;
  inside: string[];
  formHeading: string;
  previewHeading: string;
  previewIntro: string;
  preview: Preview;
  faq: { q: string; a: string }[];
}

export interface Magnet {
  id: MagnetId;
  /** Blog cluster whose posts relate to this worksheet. */
  cluster: string;
  files: DownloadFile[];
  en: MagnetCopy;
  es: MagnetCopy;
}

const dl = (name: string, ext: string) => ({
  en: `/downloads/${name}-en.${ext}`,
  es: `/downloads/${name}-es.${ext}`,
});

const PDF_TYPE = 'application/pdf';
const DOCX_TYPE = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const XLSX_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

/** What happens after the download, on the page and in the form. The Worker sets the reply date by the same rule. */
export const AFTER_DOWNLOAD: Record<Lang, string> = {
  en: 'Manuel reads every request himself and sends back one suggestion based on your picks. If you wrote by 3\u00a0p.m. on a business day, he answers the same day. If not, he answers the next business day.',
  es: 'Manuel lee personalmente cada solicitud y te envía una sugerencia basada en tus respuestas. Si escribiste antes de las 3:00\u00a0p.\u00a0m. de un día hábil, te responde el mismo día. Si no, te responde el siguiente día hábil.',
};

const reply = {
  en: `${AFTER_DOWNLOAD.en} We send you other emails only if you tick the box.`,
  es: `${AFTER_DOWNLOAD.es} Solo te enviamos otros correos si marcas la casilla.`,
};

export const magnets: Magnet[] = [
  {
    id: 'startup',
    cluster: 'Startup Operations',
    files: [
      { label: { en: 'PDF', es: 'PDF' }, href: dl('dipriva-90-day-operating-roadmap', 'pdf'), type: PDF_TYPE },
      { label: { en: 'Word', es: 'Word' }, href: dl('dipriva-90-day-operating-roadmap', 'docx'), type: DOCX_TYPE },
    ],
    en: {
      path: '/startup/',
      name: '90-Day Operating Roadmap',
      title: 'The 90-Day Operating Roadmap, Free | Dipriva',
      description:
        'A free one-page plan to hand off the work that only you can do today, with a name and a date on each task. PDF and Word, in English and Spanish.',
      h1: ['Everything runs through you. ', 'Hand off three things in 90 days.'],
      intro:
        'One page, about 15 minutes to fill in. You write down what should leave your desk, who takes it, and the date it moves.',
      summary:
        'The 90-Day Operating Roadmap is a free one-page plan from Dipriva Consulting Group. The owner writes down the three things that run only through them, gives each one to a person with a finish date, and then steps back while that person runs it.',
      formats: 'PDF and Word, in English and Spanish',
      inside: [
        'Days 1 to 30: write down the three things that run only through you.',
        'Days 31 to 60: give each one an owner and a finish date.',
        'Days 61 to 90: run each one without you in the room. Fix what breaks.',
        'One rule that keeps the handoff clean.',
      ],
      formHeading: 'Get the roadmap',
      previewHeading: 'How the page works.',
      previewIntro: 'Each phase has three columns. The examples below come from the printed page.',
      preview: {
        kind: 'startup',
        columns: ['What leaves my desk', 'New owner', 'Done by'],
        phases: [
          {
            label: 'Days 1 to 30',
            title: 'Write it down',
            body: 'Document the three things that run only through you.',
            example: ['Weekly client status update', 'Ops lead', 'Day 14'],
          },
          {
            label: 'Days 31 to 60',
            title: 'Hand it off',
            body: 'Give each one an owner and a finish date.',
            example: ['Quote approvals', 'Office manager', 'Day 45'],
          },
          {
            label: 'Days 61 to 90',
            title: 'Step back',
            body: 'Run each one without you in the room. Fix what breaks.',
            example: ['Monthly pricing review', 'Finance lead', 'Day 80'],
          },
        ],
        rule: 'One rule: nothing moves to a new owner until it is written down.',
      },
      faq: [
        {
          q: 'Who is it for?',
          a: 'Owners whose team still waits on them for approvals, customer updates or quotes.',
        },
        {
          q: 'What format is it?',
          a: 'A one-page PDF to print and a Word file to fill in on screen. Both come in English and Spanish.',
        },
        { q: 'What happens after I download it?', a: reply.en },
      ],
    },
    es: {
      path: '/es/startup/',
      name: 'Hoja de ruta operativa de 90 días',
      title: 'Hoja de ruta operativa de 90 días, gratis | Dipriva',
      description:
        'Un plan gratuito de una página para delegar lo que hoy solo tú puedes hacer, con un nombre y una fecha en cada tarea. En PDF y Word, en español y en inglés.',
      h1: ['Todo pasa por ti. ', 'Delega tres cosas en 90 días.'],
      intro:
        'Una página que se llena en unos 15 minutos. Escribes qué debe salir de tu escritorio, quién lo toma y en qué fecha.',
      summary:
        'La hoja de ruta operativa de 90 días es un plan gratuito de una página de Dipriva Consulting Group. El dueño escribe las tres cosas que solo pasan por él, le da cada una a una persona con una fecha, y luego se hace a un lado mientras esa persona se encarga.',
      formats: 'PDF y Word, en español y en inglés',
      inside: [
        'Días 1 a 30: escribe las tres cosas que solo pasan por ti.',
        'Días 31 a 60: dale a cada una un responsable y una fecha.',
        'Días 61 a 90: deja que cada una funcione sin ti. Corrige lo que falle.',
        'Una regla que mantiene en orden la entrega.',
      ],
      formHeading: 'Descarga la hoja de ruta',
      previewHeading: 'Cómo funciona la página.',
      previewIntro: 'Cada fase tiene tres columnas. Los ejemplos vienen de la página impresa.',
      preview: {
        kind: 'startup',
        columns: ['Lo que sale de mi escritorio', 'Nuevo responsable', 'Fecha límite'],
        phases: [
          {
            label: 'Días 1 a 30',
            title: 'Ponlo por escrito',
            body: 'Escribe las tres cosas que solo pasan por ti.',
            example: ['Informe semanal al cliente', 'Encargado de operaciones', 'Día 14'],
          },
          {
            label: 'Días 31 a 60',
            title: 'Entrégalo',
            body: 'Dale a cada una un responsable y una fecha.',
            example: ['Aprobación de cotizaciones', 'Gerente de oficina', 'Día 45'],
          },
          {
            label: 'Días 61 a 90',
            title: 'Hazte a un lado',
            body: 'Deja que cada una funcione sin ti. Corrige lo que falle.',
            example: ['Revisión mensual de precios', 'Encargado de finanzas', 'Día 80'],
          },
        ],
        rule: 'Una regla: nada pasa a otra persona hasta que esté por escrito.',
      },
      faq: [
        {
          q: '¿Para quién es?',
          a: 'Para dueños cuyo equipo todavía los espera para aprobar, avisarles a los clientes o enviar cotizaciones.',
        },
        {
          q: '¿En qué formato viene?',
          a: 'Un PDF de una página para imprimir y un archivo de Word para llenar en pantalla. Los dos vienen en español y en inglés.',
        },
        { q: '¿Qué pasa después de descargarla?', a: reply.es },
      ],
    },
  },
  {
    id: 'strategy',
    cluster: 'Corporate Strategy',
    files: [
      { label: { en: 'PDF', es: 'PDF' }, href: dl('dipriva-sales-follow-up-kit', 'pdf'), type: PDF_TYPE },
      {
        label: { en: 'Excel tracker', es: 'Hoja de seguimiento en Excel' },
        href: dl('dipriva-sales-follow-up-tracker', 'xlsx'),
        type: XLSX_TYPE,
      },
    ],
    en: {
      path: '/strategy/',
      name: 'Sales Follow-Up Kit',
      title: 'The Sales Follow-Up Kit, Free | Dipriva',
      description:
        'Five follow-ups to send after a quote, the message for each one, and an Excel tracker that sets the dates. Free, in English and Spanish.',
      h1: ['A quote went out, ', 'and nobody wrote back.'],
      intro:
        'The Sales Follow-Up Kit gives you five messages to send after a quote, and the day to send each one. The Excel tracker sets the dates for you.',
      summary:
        'The Sales Follow-Up Kit is a free tool from Dipriva Consulting Group for businesses that send quotes and then wait. It sets five follow-ups, on days 1, 3, 7, 14 and 30 after the quote, gives a ready message for each one, and includes an Excel tracker that dates them all.',
      formats: 'PDF and Excel, in English and Spanish',
      inside: [
        'Five follow-ups: day 1, 3, 7, 14 and 30 after the quote.',
        'Five messages ready to send. Replace the brackets and go.',
        'An Excel tracker that dates each one, moves weekends to Monday and shows what is next.',
      ],
      formHeading: 'Get the kit',
      previewHeading: 'The five follow-ups.',
      previewIntro: 'Each one has a single job. The kit gives you the full message for each.',
      preview: {
        kind: 'strategy',
        columns: ['Follow-up', 'When', 'Purpose'],
        touches: [
          { n: 1, day: 'Day 1', purpose: 'Confirm' },
          { n: 2, day: 'Day 3', purpose: 'Answer' },
          { n: 3, day: 'Day 7', purpose: 'Add value' },
          { n: 4, day: 'Day 14', purpose: 'Ask' },
          { n: 5, day: 'Day 30', purpose: 'Close the loop' },
        ],
        notes: [
          'Count the days from when you send the quote. Weekend dates move to Monday.',
          'Replace the brackets. Send each message from your own email.',
        ],
      },
      faq: [
        {
          q: 'When does each follow-up go out?',
          a: 'On days 1, 3, 7, 14 and 30, counted from the day you send the quote. A date that falls on a weekend moves to Monday.',
        },
        {
          q: 'What does the Excel tracker do?',
          a: 'You enter the date you sent each quote. The tracker dates all five follow-ups, moves weekend dates to Monday and shows the next one due.',
        },
        { q: 'What happens after I download it?', a: reply.en },
      ],
    },
    es: {
      path: '/es/estrategia/',
      name: 'Kit de seguimiento de ventas',
      title: 'Kit de seguimiento de ventas, gratis | Dipriva',
      description:
        'Cinco mensajes para dar seguimiento a una cotización, el día de cada uno y una hoja de Excel que pone las fechas. Gratis, en español y en inglés.',
      h1: ['Enviaste una cotización ', 'y nadie contestó.'],
      intro:
        'El kit de seguimiento de ventas te da cinco mensajes para enviar después de una cotización y el día de cada uno. La hoja de Excel pone las fechas por ti.',
      summary:
        'El kit de seguimiento de ventas es una herramienta gratuita de Dipriva Consulting Group para negocios que envían cotizaciones y luego esperan. Marca cinco mensajes de seguimiento, los días 1, 3, 7, 14 y 30 después de la cotización, trae el texto de cada uno e incluye una hoja de Excel que les pone fecha.',
      formats: 'PDF y Excel, en español y en inglés',
      inside: [
        'Cinco mensajes de seguimiento: días 1, 3, 7, 14 y 30 después de la cotización.',
        'Cinco textos listos para enviar. Reemplaza los corchetes y envía.',
        'Una hoja de Excel que le pone fecha a cada uno, pasa los fines de semana al lunes y muestra cuál sigue.',
      ],
      formHeading: 'Descarga el kit',
      previewHeading: 'Los cinco mensajes de seguimiento.',
      previewIntro: 'Cada uno tiene una sola tarea. El kit trae el texto completo de cada uno.',
      preview: {
        kind: 'strategy',
        columns: ['Seguimiento', 'Cuándo', 'Propósito'],
        touches: [
          { n: 1, day: 'Día 1', purpose: 'Confirmar' },
          { n: 2, day: 'Día 3', purpose: 'Responder' },
          { n: 3, day: 'Día 7', purpose: 'Aportar valor' },
          { n: 4, day: 'Día 14', purpose: 'Preguntar' },
          { n: 5, day: 'Día 30', purpose: 'Cerrar el ciclo' },
        ],
        notes: [
          'Cuenta los días desde que envías la cotización. Las fechas de fin de semana pasan al lunes.',
          'Reemplaza los corchetes. Envía cada mensaje desde tu propio correo.',
        ],
      },
      faq: [
        {
          q: '¿Cuándo sale cada mensaje?',
          a: 'Los días 1, 3, 7, 14 y 30, contados desde el día en que envías la cotización. Una fecha que cae en fin de semana pasa al lunes.',
        },
        {
          q: '¿Qué hace la hoja de Excel?',
          a: 'Anotas la fecha en que enviaste cada cotización. La hoja les pone fecha a los cinco mensajes, pasa los fines de semana al lunes y muestra cuál sigue.',
        },
        { q: '¿Qué pasa después de descargarlo?', a: reply.es },
      ],
    },
  },
  {
    id: 'ai',
    cluster: 'AI and Automation',
    files: [
      { label: { en: 'PDF', es: 'PDF' }, href: dl('dipriva-where-to-automate-first', 'pdf'), type: PDF_TYPE },
      {
        label: { en: 'Excel worksheet', es: 'Hoja de trabajo en Excel' },
        href: dl('dipriva-where-to-automate-first', 'xlsx'),
        type: XLSX_TYPE,
      },
    ],
    en: {
      path: '/ai-automation/',
      name: 'Where to Automate First',
      title: 'Where to Automate First, a Free Worksheet | Dipriva',
      description:
        'Score the tasks your team repeats and see which one to hand to a tool first. A free one-page worksheet in English and Spanish, in PDF and Excel.',
      h1: ['Pick the right task ', 'to automate first.'],
      intro: 'One page. List five tasks your team repeats, score each one, and start with the highest.',
      summary:
        'Where to Automate First is a free worksheet from Dipriva Consulting Group. It scores each repeated task as hours per week times how repeatable it is, divided by the cost of a mistake. The task with the highest score is the first one to automate, once its steps are written down.',
      formats: 'PDF and Excel, in English and Spanish',
      inside: [
        'A way to score each task: hours per week, how repeatable it is, and the cost of a mistake.',
        'A worked example to copy.',
        'An Excel worksheet that scores and ranks your tasks and marks the first pick.',
      ],
      formHeading: 'Get the worksheet',
      previewHeading: 'How the scoring works.',
      previewIntro: 'One formula, five tasks, one first pick. Here is the worked example from the page.',
      preview: {
        kind: 'ai',
        columns: ['Task', 'Hours per week', 'Repeatable (1 to 3)', 'Cost of a mistake (1 to 3)', 'Score'],
        example: ['Enter new client details into the CRM', '4', '3', '1', '12'],
        formula: 'Score = hours per week x repeatable, divided by cost of a mistake.',
        scales: [
          'Repeatable: 1 = the steps change every time. 3 = the same steps every time.',
          'Cost of a mistake: 1 = easy to fix. 3 = expensive or hard to undo.',
        ],
        rule: 'Before you automate the top task, write down its steps. If you cannot list the steps, fix the process first.',
      },
      faq: [
        {
          q: 'How is each task scored?',
          a: 'Multiply the hours per week by how repeatable the task is (1 to 3), then divide by the cost of a mistake (1 to 3). Start with the highest score.',
        },
        {
          q: 'What if I can’t list the steps of the top task?',
          a: 'Fix the process first. Automating a process nobody has written down makes the same mistakes faster.',
        },
        { q: 'What happens after I download it?', a: reply.en },
      ],
    },
    es: {
      path: '/es/ia-automatizacion/',
      name: 'Por dónde automatizar primero',
      title: 'Por dónde automatizar primero, hoja gratuita | Dipriva',
      description:
        'Califica las tareas que tu equipo repite y mira cuál conviene dejarle primero a una herramienta. Hoja gratuita en español y en inglés, en PDF y Excel.',
      h1: ['Elige la tarea correcta ', 'para automatizar primero.'],
      intro: 'Una página. Anota cinco tareas que tu equipo repite, califica cada una y empieza por la de mayor puntaje.',
      summary:
        'Por dónde automatizar primero es una hoja de trabajo gratuita de Dipriva Consulting Group. Califica cada tarea repetida así: horas por semana por qué tan repetible es, dividido entre el costo de un error. La tarea con mayor puntaje es la primera que conviene automatizar, una vez escritos sus pasos.',
      formats: 'PDF y Excel, en español y en inglés',
      inside: [
        'Una forma de calificar cada tarea: horas por semana, qué tan repetible es y el costo de un error.',
        'Un ejemplo resuelto para guiarte.',
        'Una hoja de Excel que califica y ordena tus tareas y marca por cuál empezar.',
      ],
      formHeading: 'Descarga la hoja de trabajo',
      previewHeading: 'Cómo se califica.',
      previewIntro: 'Una fórmula, cinco tareas, una para empezar. Este es el ejemplo resuelto de la página.',
      preview: {
        kind: 'ai',
        columns: ['Tarea', 'Horas por semana', 'Repetible (1 a 3)', 'Costo de un error (1 a 3)', 'Puntaje'],
        example: ['Registrar datos de clientes nuevos en el CRM', '4', '3', '1', '12'],
        formula: 'Puntaje = horas por semana x repetible, dividido entre el costo de un error.',
        scales: [
          'Repetible: 1 = los pasos cambian cada vez. 3 = siempre los mismos pasos.',
          'Costo de un error: 1 = fácil de corregir. 3 = costoso o difícil de deshacer.',
        ],
        rule: 'Antes de automatizar la tarea con mayor puntaje, escribe sus pasos. Si no puedes enumerarlos, corrige primero el proceso.',
      },
      faq: [
        {
          q: '¿Cómo se califica cada tarea?',
          a: 'Multiplica las horas por semana por qué tan repetible es la tarea (1 a 3) y divide entre el costo de un error (1 a 3). Empieza por el puntaje más alto.',
        },
        {
          q: '¿Qué pasa si no puedo enumerar los pasos de la tarea principal?',
          a: 'Corrige primero el proceso. Automatizar un proceso que nadie ha escrito repite los mismos errores más rápido.',
        },
        { q: '¿Qué pasa después de descargarla?', a: reply.es },
      ],
    },
  },
];

export const magnetById = (id: MagnetId) => magnets.find((m) => m.id === id)!;

export const magnetLabels = {
  en: {
    tools: 'Free worksheets',
    inside: 'What is inside',
    inShort: 'In short',
    faq: 'Questions about this worksheet.',
    sample: 'Sample row',
    posts: 'From the blog',
    closing: {
      h2: 'Want someone to look at it with you?',
      body: 'Show us the tool you’d use for this. The first check is free, and the answer comes in writing.',
    },
  },
  es: {
    tools: 'Hojas gratuitas',
    inside: 'Qué incluye',
    inShort: 'En resumen',
    faq: 'Preguntas sobre esta hoja.',
    sample: 'Fila de ejemplo',
    posts: 'Del blog',
    closing: {
      h2: '¿Quieres que alguien lo vea contigo?',
      body: 'Muéstranos la herramienta digital que usarías para esto. La primera revisión es gratuita, y la respuesta llega por escrito.',
    },
  },
} as const;

/** The hub: one page that lists the three. */
export const freeTools = {
  en: {
    meta: {
      title: 'Free Worksheets for Business Owners | Dipriva',
      description:
        'Three free worksheets for owners: hand off work in 90 days, follow up on a quote, and pick the first task to automate. In English and Spanish.',
    },
    crumb: 'Free worksheets',
    h1: ['Three free worksheets ', 'you can use today.'],
    sub: 'Each one fits on a page or two, and you fill it in yourself. They come in English and Spanish.',
    openLabel: 'See the worksheet',
    closing: { h2: 'Rather start with a tool?', body: 'Open one you already pay for and share your screen. We’ll tell you in writing if it’s set up right.' },
  },
  es: {
    meta: {
      title: 'Hojas de trabajo gratuitas para dueños de negocio | Dipriva',
      description:
        'Tres hojas gratuitas para dueños de negocio: delegar en 90 días, dar seguimiento a una cotización y elegir la primera tarea para automatizar.',
    },
    crumb: 'Hojas gratuitas',
    h1: ['Tres hojas gratuitas ', 'que puedes usar hoy.'],
    sub: 'Cada una ocupa una o dos páginas, y la llenas tú. Vienen en español y en inglés.',
    openLabel: 'Ver la hoja',
    closing: {
      h2: '¿Prefieres empezar por una herramienta digital?',
      body: 'Abre una que ya pagas y comparte tu pantalla. Te decimos por escrito si está bien configurada.',
    },
  },
} as const;
