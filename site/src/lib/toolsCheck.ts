/**
 * The Tools Check page (/tools-check/ and /es/revision-de-herramientas/). Its one job is to
 * prove that the answer can be no: the five answers, a sample page, three things an owner can
 * test alone, and where to get free help.
 *
 * The five answers, the examples and what a check covers come from offer.ts.
 */
import type { Lang } from './copy';
import { COVERAGE } from './offer';

type Localized = {
  meta: { title: string; description: string };
  crumb: string;
  line: string;
  h1: readonly [string, string];
  sub: string;
  how: { h2: string; steps: { title: string; body: string }[] };
  answers: { h2: string; next: string };
  sample: { h2: string; body: string; label: string; title: string; rows: string[]; signed: string; foot: string };
  tryIt: { h2: string; body: string; items: { ask: string; good: string; bad: string }[]; note: string };
  notNeeded: { h2: string; items: string[]; link: string };
  faq: { h2: string; items: { q: string; a: string }[] };
  closing: { h2: string; body: string };
};

export const toolsCheck: Record<Lang, Localized> = {
  en: {
    meta: {
      title: 'Tools Check: Is Your Tool Set Up Right? | Dipriva',
      description:
        'Share your screen for 30 minutes. We test one tool you already pay for, in English or Spanish, and put the answer in writing. The check is free.',
    },
    crumb: 'Tools Check',
    line: 'The Tools Check. Free, 30 minutes, online.',
    h1: ['Find out in 30 minutes if your tool ', 'is set up right.'],
    sub: 'Open a tool you already pay for and share your screen. We test it the way your customers use it, then write down what we found. The page is yours even if you never hire us.',
    how: {
      h2: 'How the 30 minutes go.',
      steps: [
        {
          title: 'You pick.',
          body: 'Choose one tool your customers reach you through: your email, booking page, customer list or job software. You name it when you book.',
        },
        {
          title: 'We test it together.',
          body: 'You sign in and share your screen. With your OK, we send it a test message the way a customer would, in English and in Spanish, and time what comes back.',
        },
        {
          title: 'You keep the answer.',
          body: 'Manuel writes one page, signs it and sends it to you. It’s yours even when the answer is no.',
        },
      ],
    },
    answers: { h2: 'You get one of five answers, in writing.', next: 'What you do next' },
    sample: {
      h2: 'This is the page you keep.',
      body: 'It has the date, the tool, what we tested, the answer and what to do first. Hand it to the tool’s own support line if you like. You never have to call us again.',
      label: 'Sample, not a client',
      title: 'Your Tools Check',
      rows: [
        'Business, tool and plan',
        'Date of the check',
        'What your customers use it for',
        'Test message in English: time sent, time answered',
        'Test message in Spanish: time sent, time answered, language of the reply',
        'The answer, 1 to 5',
        'What to do first',
        'Who can do it: you, the tool’s support line, or us',
      ],
      signed: 'Signed by Manuel Diprés',
      foot: 'This page covers the tool you showed us on the date above. It is not a security, legal or compliance review. Keep it, and share it with anyone, including the company that makes the tool.',
    },
    tryIt: {
      h2: 'Three things to try before you book.',
      body: 'They take a few minutes. If all three go well, you don’t need us.',
      items: [
        {
          ask: 'Message your own business at 8 p.m.',
          good: 'An answer comes back in minutes. It probably works.',
          bad: 'Nothing until morning. The automatic reply is probably switched off.',
        },
        {
          ask: 'Send it again in Spanish.',
          good: 'The answer comes back in Spanish. It probably works.',
          bad: 'It comes back in English, or not at all. It’s probably set up wrong.',
        },
        {
          ask: 'Look in the settings for the feature you want.',
          good: 'It’s there, with a switch. Turn it on, then message yourself to test it.',
          bad: 'There’s a lock beside it, or the word “upgrade.” It costs extra.',
        },
      ],
      note: 'These are good guesses. The check gives you the answer in writing.',
    },
    notNeeded: {
      h2: 'When you don’t need us.',
      items: [
        'Your tools already answer customers quickly, in the languages they use.',
        'Someone on your team has time to learn them. Start with the company’s own support line. Your nearest Small Business Development Center gives owners free advice, and in West Michigan, Grand Rapids Community College runs AI workshops.',
        'You need a security review, legal advice or custom software. We don’t do those.',
      ],
      link: 'Find your Small Business Development Center',
    },
    faq: {
      h2: 'Before you book.',
      items: [
        {
          q: 'Which tools can you check?',
          a: 'Any tool your customers reach you through: email, a booking page, a customer list, job software or a client portal. We look at one per check.',
        },
        { q: 'What does the check cover?', a: COVERAGE.en },
        { q: 'Do you need my password?', a: 'No. You sign in, share your screen and stay in control.' },
        {
          q: 'What happens after the check?',
          a: 'Nothing, unless you ask. If you want help, you choose how much: you do it, we do it together, or we do it for you.',
        },
        { q: 'Can we do it in Spanish?', a: 'Yes. Book on the Spanish calendar, or tell Manuel when you start.' },
      ],
    },
    closing: { h2: 'Pick one tool. We’ll look at it together.', body: '30 minutes, online, and the answer in writing.' },
  },
  es: {
    meta: {
      title: 'Revisión de Herramientas Digitales gratuita | Dipriva',
      description:
        'Comparte tu pantalla 30 minutos. Probamos una herramienta digital que ya pagas, en español o en inglés, y te damos la respuesta por escrito. Es gratis.',
    },
    crumb: 'Revisión gratuita',
    line: 'Revisión de Herramientas Digitales. Gratuita, 30 minutos, en línea.',
    h1: ['Descubre en 30 minutos si tu herramienta ', 'está bien configurada.'],
    sub: 'Abre una herramienta que ya pagas y comparte tu pantalla. La probamos como la usan tus clientes y luego escribimos lo que encontramos. La página es tuya aunque nunca nos contrates.',
    how: {
      h2: 'Cómo van los 30 minutos.',
      steps: [
        {
          title: 'Tú eliges.',
          body: 'Elige una herramienta por la que te escriben tus clientes: tu correo, tu página de citas, tu lista de clientes o el programa con que manejas tus trabajos. Nos dices cuál al agendar.',
        },
        {
          title: 'La probamos juntos.',
          body: 'Entras a tu cuenta y compartes tu pantalla. Con tu permiso, le enviamos un mensaje de prueba como lo haría un cliente, en español y en inglés, y medimos cuánto tarda en responder.',
        },
        {
          title: 'La respuesta es tuya.',
          body: 'Manuel escribe una página, la firma y te la envía. Es tuya aunque la respuesta sea no.',
        },
      ],
    },
    answers: { h2: 'Recibes una de cinco respuestas, por escrito.', next: 'Qué haces después' },
    sample: {
      h2: 'Esta es la página que te quedas.',
      body: 'Tiene la fecha, la herramienta, lo que probamos, la respuesta y qué hacer primero. Si quieres, dásela al soporte de la propia herramienta. No tienes que volver a llamarnos.',
      label: 'Ejemplo, no es un cliente',
      title: 'Tu revisión',
      rows: [
        'Negocio, herramienta y plan',
        'Fecha de la revisión',
        'Para qué la usan tus clientes',
        'Mensaje de prueba en inglés: hora de envío, hora de respuesta',
        'Mensaje de prueba en español: hora de envío, hora de respuesta, idioma de la respuesta',
        'La respuesta, del 1 al 5',
        'Qué hacer primero',
        'Quién puede hacerlo: tú, el soporte de la herramienta o nosotros',
      ],
      signed: 'Firmado por Manuel Diprés',
      foot: 'Esta página cubre la herramienta que nos mostraste en la fecha indicada. No es una revisión de seguridad, legal ni de cumplimiento normativo. Consérvala y compártela con quien quieras, incluida la empresa que hace la herramienta.',
    },
    tryIt: {
      h2: 'Tres cosas que puedes probar antes de agendar.',
      body: 'Toman unos minutos. Si las tres salen bien, no nos necesitas.',
      items: [
        {
          ask: 'Escríbele a tu propio negocio a las 8:00 p. m., en inglés.',
          good: 'La respuesta llega en minutos. Lo más probable es que funcione.',
          bad: 'No llega nada hasta la mañana. Lo más probable es que la respuesta automática esté desactivada.',
        },
        {
          ask: 'Envíalo otra vez en español.',
          good: 'La respuesta llega en español. Lo más probable es que funcione.',
          bad: 'Llega en inglés, o no llega. Lo más probable es que esté mal configurada.',
        },
        {
          ask: 'Busca en la configuración la función que quieres.',
          good: 'Ahí está, con un botón. Actívala y luego escríbete a ti mismo para probarla.',
          bad: 'Tiene un candado al lado, o la palabra “upgrade”. Se cobra aparte.',
        },
      ],
      note: 'Son buenas pistas. La revisión te da la respuesta por escrito.',
    },
    notNeeded: {
      h2: 'Cuándo no nos necesitas.',
      items: [
        'Tus herramientas ya responden rápido a tus clientes, en los idiomas que ellos usan.',
        'Alguien de tu equipo tiene tiempo de aprender a usarlas. Empieza por la línea de soporte de la propia empresa. El Small Business Development Center más cercano asesora gratis a dueños de negocio y, en West Michigan, Grand Rapids Community College ofrece talleres de IA.',
        'Necesitas una revisión de seguridad, asesoría legal o un programa hecho a la medida. Nosotros no hacemos eso.',
      ],
      link: 'Encuentra tu Small Business Development Center (sitio en inglés)',
    },
    faq: {
      h2: 'Antes de agendar.',
      items: [
        {
          q: '¿Qué herramientas revisan?',
          a: 'Cualquiera por la que te escriban tus clientes: tu correo, una página de citas, una lista de clientes, un programa para manejar trabajos o un portal de clientes. Vemos una por revisión.',
        },
        { q: '¿Qué cubre la revisión?', a: COVERAGE.es },
        { q: '¿Necesitan mi contraseña?', a: 'No. Entras a tu cuenta, compartes tu pantalla y mantienes el control.' },
        {
          q: '¿Qué pasa después de la revisión?',
          a: 'Nada, a menos que tú lo pidas. Si quieres ayuda, tú decides cuánta: lo haces tú, lo hacemos juntos o lo hacemos por ti.',
        },
        { q: '¿Podemos hacerla en inglés?', a: 'Sí. Agenda en el calendario en inglés o díselo a Manuel al empezar.' },
      ],
    },
    closing: { h2: 'Elige una herramienta. La vemos juntos.', body: '30 minutos, en línea, y la respuesta por escrito.' },
  },
};
