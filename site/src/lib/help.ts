/**
 * The Solutions page (four problems in the owner's words, then the ways to get help) and the
 * Services page (what each way includes). Facts are limited to what the approved copy says each
 * service is: no deliverables, dates, prices or results beyond it.
 */
import type { Lang } from './copy';

type Meta = { title: string; description: string };

type Solutions = {
  meta: Meta;
  crumb: string;
  h1: readonly [string, string];
  sub: string;
  problemsH2: string;
  fixLabel: string;
  problems: { title: string; body: string; fix: string }[];
  ai: string;
  ways: { h2: string };
  closing: { h2: string; body: string };
};

type Service = { id: string; way: string; name: string; body: string; get: string[]; fit: string };

type Services = {
  meta: Meta;
  crumb: string;
  h1: readonly [string, string];
  sub: string;
  getLabel: string;
  items: Service[];
  care: string;
  rules: { h2: string; items: { title: string; body: string }[] };
  /** The wording Manuel approved on 2026-12-23, scoped to current clients. Kept on the site for TikTok's app review. */
  studio: { title: string; body: string; cta: string };
  faq: { h2: string; items: { q: string; a: string }[] };
  closing: { h2: string; body: string };
};

export const solutions: Record<Lang, Solutions> = {
  en: {
    meta: {
      title: 'Solutions: Put Your Business Tools to Work | Dipriva',
      description:
        'Slow replies, Spanish messages answered in English, the same name typed twice, customers who go quiet. Four problems, and three ways to get help.',
    },
    crumb: 'Solutions',
    h1: ['You bought the tools. ', 'Nobody had time to learn them.'],
    sub: 'Running the business came first, so the useful parts sit switched off or half set up. It usually shows up in one of four ways.',
    problemsH2: 'Four problems your tools can help with.',
    fixLabel: 'What we do',
    problems: [
      {
        title: 'Customers wait too long for an answer.',
        body: 'A message comes in at 7 p.m. The reply goes out the next morning.',
        fix: 'We set up a first reply that goes out on its own, and a few follow-ups that stop when the person answers or asks you to.',
      },
      {
        title: 'Customers write in Spanish and get English back.',
        body: 'Or they get nothing, because the one person who speaks Spanish is out.',
        fix: 'We set up replies in both languages, and a person who speaks both checks them.',
      },
      {
        title: 'Your team types the same thing twice.',
        body: 'The name goes in the booking page, then the spreadsheet, then the invoice.',
        fix: 'We connect the tools you already have, so it gets typed once.',
      },
      {
        title: 'You find out too late.',
        body: 'A customer went quiet three weeks ago and nobody told you.',
        fix: 'We set up one page a month that shows who wrote in, how fast they got an answer, and who went quiet.',
      },
    ],
    ai: 'AI can draft, sort and remind. You decide what it may send on its own and what waits for a person.',
    ways: { h2: 'It starts with a free check. After that, you choose how much help.' },
    closing: {
      h2: 'Pick the one that sounds like your week.',
      body: 'Show us the tool behind it. The first check is free, and the answer comes in writing.',
    },
  },
  es: {
    meta: {
      title: 'Soluciones: pon a trabajar tus herramientas | Dipriva',
      description:
        'Respuestas lentas, mensajes en español contestados en inglés, el mismo nombre escrito dos veces, clientes que dejan de escribir. Tres formas de recibir ayuda.',
    },
    crumb: 'Soluciones',
    h1: ['Compraste las herramientas digitales. ', 'Nadie tuvo tiempo de aprender a usarlas.'],
    sub: 'Atender el negocio fue primero, así que lo más útil quedó desactivado o a medias. Casi siempre se nota de una de estas cuatro formas.',
    problemsH2: 'Cuatro problemas en los que tus herramientas pueden ayudar.',
    fixLabel: 'Qué hacemos',
    problems: [
      {
        title: 'Tus clientes esperan demasiado por una respuesta.',
        body: 'Llega un mensaje a las 7:00 p. m. La respuesta sale a la mañana siguiente.',
        fix: 'Configuramos una primera respuesta que sale sola y algunos mensajes de seguimiento que se detienen cuando la persona contesta o te pide que pares.',
      },
      {
        title: 'Tus clientes escriben en español y les contestan en inglés.',
        body: 'O no les contesta nadie, porque la única persona que habla español no está.',
        fix: 'Configuramos respuestas en los dos idiomas, y una persona que habla ambos las revisa.',
      },
      {
        title: 'Tu equipo escribe lo mismo dos veces.',
        body: 'El nombre va en la página de citas, luego en la hoja de cálculo y luego en la factura.',
        fix: 'Conectamos las herramientas que ya tienes para que se escriba una sola vez.',
      },
      {
        title: 'Te enteras demasiado tarde.',
        body: 'Un cliente dejó de escribir hace tres semanas y nadie te avisó.',
        fix: 'Preparamos una página al mes que muestra quién escribió, qué tan rápido recibió respuesta y quién dejó de escribir.',
      },
    ],
    ai: 'La IA puede redactar, clasificar y recordar. Tú decides qué puede enviar sola y qué espera a una persona.',
    ways: { h2: 'Todo empieza con una revisión gratuita. Después, tú decides cuánta ayuda quieres.' },
    closing: {
      h2: 'Elige el que más se parece a tu semana.',
      body: 'Muéstranos la herramienta que está detrás. La primera revisión es gratuita, y la respuesta llega por escrito.',
    },
  },
};

export const servicesCopy: Record<Lang, Services> = {
  en: {
    meta: {
      title: 'Services: 90-Day Plan, Build Session and Setup | Dipriva',
      description:
        'Three ways to get your tools working after a free Tools Check: follow a written plan, set it up with us in person, or have us do it and train your team.',
    },
    crumb: 'Services',
    h1: ['You choose ', 'how much help you want.'],
    sub: 'Every service comes after a free Tools Check, because you may not need any of them. We work in your accounts, and they stay yours.',
    getLabel: 'What you get',
    items: [
      {
        id: 'plan',
        way: 'You do it',
        name: '90-Day Plan',
        body: 'We go through every tool you pay for, then write down what to turn on, what to fix and what to leave off.',
        get: [
          'A check of all your tools, not only one.',
          'One written plan, in the order to do it.',
          'A name and a date on each step.',
        ],
        fit: 'Choose this if someone on your team has time to do the work.',
      },
      {
        id: 'session',
        way: 'We do it together',
        name: 'Private Build Session',
        body: 'We sit down with you, in person, and set the tool up on your own accounts.',
        get: [
          'A working session in person, in English or Spanish.',
          'The tool set up while you watch, so you know where everything is.',
          'A test in both languages before we finish.',
        ],
        fit: 'Choose this if you learn faster with someone next to you.',
      },
      {
        id: 'setup',
        way: 'We do it for you',
        name: 'Setup and Monthly Care',
        body: 'We set the tool up in your account and train the people who will use it.',
        get: [
          'The tool set up and tested in the languages your customers use.',
          'Your team trained, in English or Spanish.',
          'With Monthly Care, one page a month: who wrote in, how fast they got an answer, and who went quiet.',
        ],
        fit: 'Choose this if nobody on your team has the hours.',
      },
    ],
    care: 'Monthly Care is only for tools we set up with you, in a Private Build Session or in Setup.',
    rules: {
      h2: 'The same four rules, whichever you pick.',
      items: [
        { title: 'The accounts are yours.', body: 'We work inside them. Anything new, you buy directly, in your name.' },
        { title: 'We don’t sell software.', body: 'No software company pays us, and we take no commissions.' },
        { title: 'A person stays in charge of the AI.', body: 'It can draft, sort and remind. You decide what it sends on its own.' },
        { title: 'You see the work before it starts.', body: 'We put what we’ll do in writing, and nothing begins until you say yes.' },
      ],
    },
    studio: {
      title: 'Dipriva Studio: TikTok content you approve',
      body: 'For clients we already work with. Dipriva prepares your TikTok videos. You review each one in your own private workspace and decide what posts. Delivered in English and Spanish.',
      cta: 'See Dipriva Studio',
    },
    faq: {
      h2: 'Questions about working with us.',
      items: [
        {
          q: 'Do I have to start with a Tools Check?',
          a: 'Yes, unless you came to an Owner Workshop. The Turn-On List you fill in there does the same job.',
        },
        { q: 'What if the check says I’m fine?', a: 'Then you keep the page and we’re done. “It works” is one of the five answers.' },
        { q: 'Can you train my team in Spanish?', a: 'Yes. We work in English and Spanish, and we test your tools in both.' },
        {
          q: 'Do you build custom software?',
          a: 'No. We work with tools you can buy yourself. We don’t do security reviews or legal advice either.',
        },
      ],
    },
    closing: { h2: 'Start with the free one.', body: 'One tool, 30 minutes, and the answer in writing.' },
  },
  es: {
    meta: {
      title: 'Servicios: Plan de 90 Días, sesión e implementación | Dipriva',
      description:
        'Tres formas de poner a trabajar tus herramientas digitales después de una revisión gratuita: con un plan escrito, junto a nosotros, o lo hacemos por ti.',
    },
    crumb: 'Servicios',
    h1: ['Tú decides ', 'cuánta ayuda quieres.'],
    sub: 'Cada servicio viene después de una Revisión de Herramientas Digitales gratuita, porque puede que no necesites ninguno. Trabajamos en tus cuentas, y siguen siendo tuyas.',
    getLabel: 'Qué recibes',
    items: [
      {
        id: 'plan',
        way: 'Lo haces tú',
        name: 'Plan de 90 Días',
        body: 'Revisamos todas las herramientas que pagas y escribimos qué activar, qué corregir y qué dejar apagado.',
        get: [
          'Una revisión de todas tus herramientas, no solo de una.',
          'Un plan escrito, en el orden en que conviene hacerlo.',
          'Un nombre y una fecha en cada paso.',
        ],
        fit: 'Elige este si alguien de tu equipo tiene tiempo de hacer el trabajo.',
      },
      {
        id: 'session',
        way: 'Lo hacemos juntos',
        name: 'Sesión Privada de Configuración',
        body: 'Nos sentamos contigo, en persona, y dejamos la herramienta configurada en tus propias cuentas.',
        get: [
          'Una sesión de trabajo en persona, en español o en inglés.',
          'La herramienta configurada delante de ti, para que sepas dónde está todo.',
          'Una prueba en los dos idiomas antes de terminar.',
        ],
        fit: 'Elige esta si aprendes más rápido con alguien a tu lado.',
      },
      {
        id: 'setup',
        way: 'Lo hacemos por ti',
        name: 'Implementación y Mantenimiento Mensual',
        body: 'Configuramos la herramienta en tu cuenta y capacitamos a las personas que la van a usar.',
        get: [
          'La herramienta configurada y probada en los idiomas de tus clientes.',
          'Tu equipo capacitado, en español o en inglés.',
          'Con el Mantenimiento Mensual, una página al mes: quién escribió, qué tan rápido recibió respuesta y quién dejó de escribir.',
        ],
        fit: 'Elige esta si nadie en tu equipo tiene las horas.',
      },
    ],
    care: 'El Mantenimiento Mensual es solo para herramientas que configuramos contigo, en una Sesión Privada de Configuración o en la Implementación.',
    rules: {
      h2: 'Las mismas cuatro reglas, elijas lo que elijas.',
      items: [
        { title: 'Las cuentas son tuyas.', body: 'Trabajamos dentro de ellas. Si hace falta algo nuevo, lo compras directamente, a tu nombre.' },
        { title: 'No vendemos software.', body: 'Ninguna empresa de software nos paga, y no recibimos comisiones.' },
        { title: 'Una persona queda a cargo de la IA.', body: 'Puede redactar, clasificar y recordar. Tú decides qué envía sola.' },
        { title: 'Ves el trabajo antes de que empiece.', body: 'Ponemos por escrito lo que haremos, y nada empieza hasta que digas que sí.' },
      ],
    },
    studio: {
      title: 'Dipriva Studio: contenido de TikTok que tú apruebas',
      body: 'Para clientes con los que ya trabajamos. Dipriva prepara tus videos de TikTok. Tú revisas cada uno en tu propio espacio de trabajo privado y decides qué se publica. Servicio en inglés y en español.',
      cta: 'Ver Dipriva Studio',
    },
    faq: {
      h2: 'Preguntas sobre trabajar con nosotros.',
      items: [
        {
          q: '¿Tengo que empezar con una revisión?',
          a: 'Sí, a menos que hayas venido a un Taller para Dueños de Negocio. La Lista de Activación que llenas ahí cumple la misma función.',
        },
        {
          q: '¿Y si la revisión dice que todo está bien?',
          a: 'Te quedas con la página y terminamos. “Funciona” es una de las cinco respuestas.',
        },
        { q: '¿Pueden capacitar a mi equipo en español?', a: 'Sí. Trabajamos en español y en inglés, y probamos tus herramientas en los dos idiomas.' },
        {
          q: '¿Hacen programas a la medida?',
          a: 'No. Trabajamos con herramientas que tú mismo puedes comprar. Tampoco hacemos revisiones de seguridad ni damos asesoría legal.',
        },
      ],
    },
    closing: { h2: 'Empieza por la gratuita.', body: 'Una herramienta, 30 minutos y la respuesta por escrito.' },
  },
};
