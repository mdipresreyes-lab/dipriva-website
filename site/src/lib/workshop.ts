/**
 * The Owner Workshop page. This is the version with no date: it collects names, and ten names is
 * the signal to book a room. When a date is set, the date, place, language, seats and refund
 * policy go in, and the button becomes "Save my seat" (the wording is in the Dipriva Site Copy
 * document, "Once a date is set"). No price goes on this page.
 */
import type { Lang } from './copy';

type Localized = {
  meta: { title: string; description: string };
  crumb: string;
  line: string;
  h1: readonly [string, string];
  sub: string;
  teacher: { before: string; name: string; after: string };
  form: {
    heading: string;
    name: string;
    city: string;
    email: string;
    tool: string;
    toolHint: string;
    language: string;
    languages: { en: string; es: string };
    submit: string;
    sending: string;
    note: string;
    done: string;
    required: string;
    /** One message per box. */
    fix: { name: string; city: string; email: string };
    spam: string;
    failed: string;
    noscript: string;
    dryRun: string;
  };
  room: { h2: string; steps: { title: string; body: string }[] };
  take: { h2: string; body: string };
  bring: { h2: string; items: string[] };
  faq: { h2: string; items: { q: string; a: string }[] };
  closing: { h2: string; body: string };
};

export const workshop: Record<Lang, Localized> = {
  en: {
    meta: {
      title: 'Owner Workshop: Learn What Your Tools Can Already Do | Dipriva',
      description:
        'An in-person workshop for business owners. Work on your own tools and leave with a written list of what to turn on first.',
    },
    crumb: 'Workshop',
    line: 'The Owner Workshop, in person',
    h1: ['Learn what your tools ', 'can already do.'],
    sub: 'A working session for business owners, in plain language. You work on your own tools and leave with a written list of what to turn on first.',
    teacher: { before: 'Taught by ', name: 'Manuel Diprés', after: ', 20+ years building sales and customer systems' },
    form: {
      heading: 'Hear about the next date',
      name: 'Name',
      city: 'City',
      email: 'Email',
      tool: 'Which tool do you most want to understand?',
      toolHint: 'For example: your booking page',
      language: 'Language',
      languages: { en: 'English', es: 'Spanish' },
      submit: 'Tell me the next date',
      sending: 'Sending',
      note: 'No date or city yet. We’ll write to you once, when both are set. We use your email for this notice only.',
      done: 'You’re on the list. We’ll write once, when the date is set.',
      required: 'Fill in your name, your city and a valid email.',
      fix: { name: 'Write your name.', city: 'Write your city.', email: 'Write your full email, like ana@example.com.' },
      spam: 'The spam check didn’t pass. Try again.',
      failed: 'We couldn’t save your name. Try again, or write to',
      noscript: 'This form needs JavaScript. To join the list, write to',
      dryRun: 'Test copy: this was checked but not sent.',
    },
    room: {
      h2: 'What we do in the room.',
      steps: [
        {
          title: 'See it',
          body: 'What the AI features look like inside your email, booking page, customer list and job software, and where they hide.',
        },
        { title: 'Sort it', body: 'Which features are safe to turn on, which need a person watching, and which to leave off.' },
        { title: 'Write it down', body: 'You go through your own tools and fill in your Turn-On List before you leave.' },
      ],
    },
    take: {
      h2: 'What you take home',
      body: 'Your Turn-On List: one page about your business, filled in by you, with what to turn on first and who will do it.',
    },
    bring: {
      h2: 'What to bring',
      items: [
        'A list of the tools you pay for. Your last card statement is the fastest way to find them.',
        'A phone or laptop and your logins, so you can look up your own settings.',
        'One task that eats your week.',
      ],
    },
    faq: {
      h2: 'Before you come.',
      items: [
        {
          q: 'Is this a sales pitch?',
          a: 'No. We don’t sell software, and we don’t set up accounts in the room. If you want to build it with someone next to you afterward, that is a Private Build Session.',
        },
        { q: 'Do I need to know about AI?', a: 'No. We start from the tools you already use.' },
        {
          q: 'Can I bring someone from my team?',
          a: 'Yes. Bring the person who would do the work. Each person needs a seat.',
        },
        { q: 'Will it be recorded?', a: 'No. Owners talk about their own businesses in the room.' },
        {
          q: 'What will it earn me?',
          a: 'We don’t promise a number. You leave with a list, a first step and the name of the person doing it.',
        },
      ],
    },
    closing: {
      h2: 'Don’t want to wait for a date?',
      body: 'Book a free Tools Check. We look at one tool with you online, and you get the answer in writing.',
    },
  },
  es: {
    meta: {
      title: 'Taller para Dueños de Negocio, en persona | Dipriva',
      description:
        'Un taller en persona para dueños de negocio. Trabajas con tus propias herramientas digitales y te llevas una lista escrita de qué activar primero.',
    },
    crumb: 'Taller',
    line: 'El Taller para Dueños de Negocio, en persona',
    h1: ['Aprende lo que tus herramientas digitales ', 'ya pueden hacer.'],
    sub: 'Una sesión de trabajo para dueños de negocio, en lenguaje sencillo. Trabajas con tus propias herramientas y te llevas una lista escrita de qué activar primero.',
    teacher: { before: 'Lo imparte ', name: 'Manuel Diprés', after: ', con más de 20 años creando sistemas de ventas y de clientes' },
    form: {
      heading: 'Entérate de la próxima fecha',
      name: 'Nombre',
      city: 'Ciudad',
      email: 'Correo',
      tool: '¿Qué herramienta te gustaría entender mejor?',
      toolHint: 'Por ejemplo: tu página de citas',
      language: 'Idioma',
      languages: { en: 'Inglés', es: 'Español' },
      submit: 'Avísame de la próxima fecha',
      sending: 'Enviando',
      note: 'Todavía no hay fecha ni ciudad. Te escribiremos una sola vez, cuando las haya. Usaremos tu correo solo para este aviso.',
      done: 'Ya estás en la lista. Te escribiremos una sola vez, cuando haya fecha.',
      required: 'Escribe tu nombre, tu ciudad y un correo válido.',
      fix: { name: 'Escribe tu nombre.', city: 'Escribe tu ciudad.', email: 'Escribe tu correo completo, como ana@example.com.' },
      spam: 'La verificación contra spam no se completó. Inténtalo de nuevo.',
      failed: 'No pudimos guardar tu nombre. Inténtalo de nuevo o escribe a',
      noscript: 'Este formulario necesita JavaScript. Para entrar en la lista, escribe a',
      dryRun: 'Copia de prueba: se revisó, pero no se envió.',
    },
    room: {
      h2: 'Lo que hacemos en la sala.',
      steps: [
        {
          title: 'Verlo',
          body: 'Cómo se ven las funciones de IA dentro de tu correo, tu página de citas, tu lista de clientes y el programa con que manejas tus trabajos, y dónde se esconden.',
        },
        {
          title: 'Separarlo',
          body: 'Cuáles puedes activar con tranquilidad, cuáles necesitan que una persona las vigile y cuáles conviene dejar apagadas.',
        },
        { title: 'Escribirlo', body: 'Repasas tus propias herramientas y llenas tu Lista de Activación antes de irte.' },
      ],
    },
    take: {
      h2: 'Lo que te llevas',
      body: 'Tu Lista de Activación: una página sobre tu negocio, llenada por ti, con qué activar primero y quién lo hará.',
    },
    bring: {
      h2: 'Qué traer',
      items: [
        'Una lista de las herramientas que pagas. El último estado de cuenta de tu tarjeta es la forma más rápida de encontrarlas.',
        'Un teléfono o una computadora portátil y tus claves de acceso, para que puedas ver tu propia configuración.',
        'Una tarea que te come la semana.',
      ],
    },
    faq: {
      h2: 'Antes de venir.',
      items: [
        {
          q: '¿Es una presentación de ventas?',
          a: 'No. No vendemos software y no configuramos cuentas en la sala. Si después quieres dejarlo listo con alguien a tu lado, para eso está la Sesión Privada de Configuración.',
        },
        { q: '¿Tengo que saber de IA?', a: 'No. Empezamos por las herramientas que ya usas.' },
        {
          q: '¿Puedo llevar a alguien de mi equipo?',
          a: 'Sí. Lleva a la persona que haría el trabajo. Cada persona necesita su lugar.',
        },
        { q: '¿Se va a grabar?', a: 'No. En la sala, los dueños hablan de sus propios negocios.' },
        {
          q: '¿Cuánto voy a ganar con esto?',
          a: 'No prometemos una cifra. Te vas con una lista, un primer paso y el nombre de la persona que lo hará.',
        },
      ],
    },
    closing: {
      h2: '¿No quieres esperar una fecha?',
      body: 'Agenda una revisión gratuita. Vemos una herramienta contigo, en línea, y recibes la respuesta por escrito.',
    },
  },
};
