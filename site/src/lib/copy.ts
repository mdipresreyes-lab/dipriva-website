/**
 * Homepage, header, footer, chat and blog copy, in English and Spanish.
 *
 * The words come from the "Dipriva Site Copy" document Manuel reviewed in December 2026.
 * Claims rule: nothing here may state a price, a promised result, a client name or a figure
 * without a source. Past work is told in words until its starting and ending numbers are on
 * file. Spanish uses "tú" on every page. No em dashes anywhere.
 *
 * Shared promises (the five answers, the three ways to get help, the reply time) live in offer.ts.
 */
export type Lang = 'en' | 'es';

export const copy = {
  en: {
    meta: {
      title: 'Put the tools you already pay for to work | Dipriva',
      description:
        'Dipriva checks the tools your business already pays for, fixes what’s wrong and teaches your team to use them. The first check is free.',
    },
    banner: 'Test copy for review. Not the live site.',
    nav: {
      label: 'Main',
      check: 'Tools Check',
      solutions: 'Solutions',
      workshop: 'Workshop',
      blog: 'Blog',
      about: 'About',
      menu: 'Menu',
      close: 'Close',
      cta: 'Book a Tools Check',
      skip: 'Skip to content',
      theme: 'Switch color theme',
      switchLang: 'Español',
      switchLangShort: 'ES',
      home: ', home page',
      quickBook: 'Book',
    },
    newTab: '(opens in a new tab)',
    hero: {
      line: 'For owner-led businesses, online or in person',
      h1: ['You already pay for the tools. ', 'Put them to work.'],
      sub: 'We check how your email, booking page, customer list and job software are set up, fix what’s wrong, and teach your team to use them the right way. The first check is free, and we tell you in writing if you don’t need us.',
      secondary: 'See how it works',
      card: { title: 'The Tools Check', time: '30 minutes, online', link: 'See the five answers' },
      stripLabel: 'Who you work with',
      strip: [
        { value: 'Manuel Diprés', label: 'Founder, on every check', linkedin: true },
        { value: '20+ years', label: 'building sales and customer systems', linkedin: false },
        { value: 'EN · ES', label: 'we work and test in both languages', linkedin: false },
        { value: 'No software', label: 'to sell you, ours or anyone’s', linkedin: false },
      ],
    },
    clients: {
      label: 'Companies we are proud to work with',
      newTab: 'opens in a new tab',
    },
    check: {
      h2: 'Find out in 30 minutes if your tool is set up right.',
      body: 'Open a tool you already pay for and share your screen. We test it the way your customers use it, then write down what we found. The check is free, and the page is yours even if you never hire us.',
      list: 'You get one of five answers, in writing.',
    },
    solutions: {
      h2: 'If you want help after that, you choose how much.',
      link: 'See all three solutions',
    },
    workshop: {
      h2: 'Learn your tools in a room with other owners.',
      body: 'The Owner Workshop is a working session in plain language. You bring the list of tools you pay for, and you leave with a written list of what to turn on first.',
      points: ['You work on your own tools.', 'No software pitch.', 'For owners and their managers.', 'You keep the list.'],
      cta: 'Tell me the next date',
      note: 'In person. No date or city yet. We’ll write to you once, when both are set.',
      sheet: {
        title: 'Turn-On List',
        sample: 'Sample',
        lines: ['Tools I pay for', 'Off, or half set up', 'What to turn on first', 'Who will do it'],
      },
    },
    work: {
      h2: 'Work we have done, and what changed.',
      cards: [
        {
          who: 'Insurance agency',
          title: 'Premium per client and renewals went up.',
          body: 'We set up how the team tracks sales and when it meets to review them, and trained people to keep it going.',
        },
        {
          who: 'Roofing company',
          title: 'They closed more of their leads.',
          body: 'We reworked how new leads come in, get followed up and get closed, and trained the sales team to do it the same way.',
        },
        {
          who: 'Tax agency',
          title: 'More of their clients came back.',
          body: 'The office was moving. We helped build its new website and social pages, and automated client intake and booking.',
        },
      ],
      note: 'These are specific clients. Your results depend on where you start.',
    },
    posts: {
      h2: 'From the blog',
      all: 'All posts',
      minRead: 'min read',
    },
    faq: {
      h2: 'Questions owners ask first.',
      items: [
        {
          q: 'Do you sell software, or get paid by companies that do?',
          a: 'No to both, and we take no commissions. If you need something new, you buy it directly and the account is in your name.',
        },
        {
          q: 'When do I not need you?',
          a: 'When your tools already answer customers quickly, or someone on your team has time to learn them. Start with the company’s own support line. Your nearest Small Business Development Center also gives owners free advice.',
        },
        {
          q: 'What does the check cover?',
          a: 'The tool you show us, on the day you show it. It is not a security, legal or compliance review.',
        },
        {
          q: 'Do you need my password?',
          a: 'No. You sign in, share your screen and stay in control.',
        },
        {
          q: 'Where do you work, and in what language?',
          a: 'Online with owners anywhere, and in person by arrangement, in English or Spanish. Our office is in Grand Rapids, Michigan.',
        },
      ],
    },
    footer: {
      tagline: 'Use your tools the right way.',
      solutionsTitle: 'Solutions',
      companyTitle: 'Company',
      contactTitle: 'Contact',
      company: { about: 'About', workshop: 'Workshop', blog: 'Blog', freeTools: 'Free worksheets', westMichigan: 'West Michigan', privacy: 'Privacy' },
      operatedBy: 'Dipriva Consulting Group is operated by',
      analytics: 'Analytics preferences',
      accessibility: 'Accessibility',
      terms: 'Terms',
    },
    lea: {
      open: 'Chat with Lea',
      title: 'Lea',
      subtitle: 'AI assistant · Dipriva Consulting Group',
      // The dipriva-chat Worker repeats this greeting word for word. Change both on the same day.
      greeting:
        'Hi, I’m Lea, Dipriva’s AI assistant. Ask me about the free Tools Check, our services or the Owner Workshop, or I can help you pick a time. What can I answer for you?',
      placeholder: 'Type a message',
      send: 'Send',
      close: 'Close chat',
      log: 'Conversation with Lea',
      demoReply: 'This test copy isn’t connected to the live assistant. Write to support@dipriva.com and Manuel will answer you.',
      thinking: 'Lea is typing',
      pickTime: 'Pick a time',
      errorFallback: 'Something went wrong on our side. Write to support@dipriva.com and Manuel will answer you.',
    },
    founderRole: 'Founder, Dipriva Consulting Group',
  },

  es: {
    meta: {
      title: 'Pon a trabajar las herramientas que ya pagas | Dipriva',
      description:
        'Dipriva revisa las herramientas digitales que tu negocio ya paga, corrige lo que está mal y le enseña a tu equipo a usarlas. La primera revisión es gratuita.',
    },
    banner: 'Copia de prueba para revisión. No es el sitio en vivo.',
    nav: {
      label: 'Principal',
      check: 'Revisión gratuita',
      solutions: 'Soluciones',
      workshop: 'Taller',
      blog: 'Blog',
      about: 'Nosotros',
      menu: 'Menú',
      close: 'Cerrar',
      cta: 'Agenda tu revisión',
      skip: 'Saltar al contenido',
      theme: 'Cambiar el tema de color',
      switchLang: 'English',
      switchLangShort: 'EN',
      home: ', página de inicio',
      quickBook: 'Agendar',
    },
    newTab: '(se abre en una pestaña nueva)',
    hero: {
      line: 'Para negocios dirigidos por sus dueños, en línea o en persona',
      h1: ['Ya pagas por tus herramientas digitales. ', 'Ponlas a trabajar.'],
      sub: 'Revisamos cómo están configurados tu correo, tu página de citas, tu lista de clientes y el programa con que manejas tus trabajos, corregimos lo que está mal y le enseñamos a tu equipo a usarlos como debe ser. La primera revisión es gratuita, y te decimos por escrito si no nos necesitas.',
      secondary: 'Mira cómo funciona',
      card: { title: 'Revisión de Herramientas Digitales', time: '30 minutos, en línea', link: 'Mira las cinco respuestas' },
      stripLabel: 'Con quién trabajas',
      strip: [
        { value: 'Manuel Diprés', label: 'Fundador, en cada revisión', linkedin: true },
        { value: 'Más de 20 años', label: 'creando sistemas de ventas y de clientes', linkedin: false },
        { value: 'ES · EN', label: 'trabajamos y probamos en los dos idiomas', linkedin: false },
        { value: 'Ningún software', label: 'que venderte, ni nuestro ni de nadie', linkedin: false },
      ],
    },
    clients: {
      label: 'Empresas con las que nos enorgullece trabajar',
      newTab: 'se abre en una pestaña nueva',
    },
    check: {
      h2: 'Descubre en 30 minutos si tu herramienta está bien configurada.',
      body: 'Abre una herramienta que ya pagas y comparte tu pantalla. La probamos como la usan tus clientes y luego escribimos lo que encontramos. La revisión es gratuita, y la página es tuya aunque nunca nos contrates.',
      list: 'Recibes una de cinco respuestas, por escrito.',
    },
    solutions: {
      h2: 'Si quieres ayuda después, tú decides cuánta.',
      link: 'Mira las tres soluciones',
    },
    workshop: {
      h2: 'Aprende a usar tus herramientas junto a otros dueños.',
      body: 'El Taller para Dueños de Negocio es una sesión de trabajo en lenguaje sencillo. Traes la lista de herramientas que pagas y te llevas una lista escrita de qué activar primero.',
      points: ['Trabajas con tus herramientas.', 'Sin venta de software.', 'Para dueños y sus gerentes.', 'La lista es tuya.'],
      cta: 'Avísame de la próxima fecha',
      note: 'En persona. Todavía no hay fecha ni ciudad. Te escribiremos una sola vez, cuando las haya.',
      sheet: {
        title: 'Lista de Activación',
        sample: 'Ejemplo',
        lines: ['Herramientas que pago', 'Desactivado o a medias', 'Qué activar primero', 'Quién lo hará'],
      },
    },
    work: {
      h2: 'Trabajo que hemos hecho y lo que cambió.',
      cards: [
        {
          who: 'Agencia de seguros',
          title: 'Subieron la prima por cliente y las renovaciones.',
          body: 'Organizamos cómo el equipo lleva el control de sus ventas y cuándo se reúne para revisarlas, y capacitamos al personal para mantenerlo.',
        },
        {
          who: 'Empresa de techado',
          title: 'Convirtieron a más de sus interesados en clientes.',
          body: 'Reorganizamos cómo llegan los interesados nuevos, cómo se les da seguimiento y cómo se cierra la venta, y capacitamos al equipo de ventas para hacerlo de la misma manera.',
        },
        {
          who: 'Oficina de impuestos',
          title: 'Más de sus clientes volvieron.',
          body: 'La oficina se estaba mudando. Ayudamos a crear su nuevo sitio web y sus páginas en redes sociales, y automatizamos el registro de clientes y las citas.',
        },
      ],
      note: 'Son clientes específicos. Tus resultados dependen de tu punto de partida.',
    },
    posts: {
      h2: 'Del blog',
      all: 'Todos los artículos',
      minRead: 'min de lectura',
    },
    faq: {
      h2: 'Lo que los dueños preguntan primero.',
      items: [
        {
          q: '¿Venden software o les paga alguna empresa que lo venda?',
          a: 'No a las dos cosas, y no recibimos comisiones. Si necesitas algo nuevo, lo compras directamente y la cuenta queda a tu nombre.',
        },
        {
          q: '¿Cuándo no los necesito?',
          a: 'Cuando tus herramientas ya responden rápido a tus clientes o alguien de tu equipo tiene tiempo de aprender a usarlas. Empieza por la línea de soporte de la propia empresa. El Small Business Development Center más cercano también asesora gratis a dueños de negocio.',
        },
        {
          q: '¿Qué cubre la revisión?',
          a: 'La herramienta que nos muestras, el día que la muestras. No es una revisión de seguridad, legal ni de cumplimiento normativo.',
        },
        {
          q: '¿Necesitan mi contraseña?',
          a: 'No. Entras a tu cuenta, compartes tu pantalla y mantienes el control.',
        },
        {
          q: '¿Dónde trabajan y en qué idioma?',
          a: 'En línea con dueños en cualquier lugar, y en persona previo acuerdo, en español o en inglés. Nuestra oficina está en Grand Rapids, Michigan.',
        },
      ],
    },
    footer: {
      tagline: 'Usa tus herramientas como debe ser.',
      solutionsTitle: 'Soluciones',
      companyTitle: 'Empresa',
      contactTitle: 'Contacto',
      company: { about: 'Nosotros', workshop: 'Taller', blog: 'Blog', freeTools: 'Hojas gratuitas', westMichigan: 'West Michigan', privacy: 'Privacidad' },
      operatedBy: 'Dipriva Consulting Group es operada por',
      analytics: 'Preferencias de analítica',
      accessibility: 'Accesibilidad',
      terms: 'Condiciones',
    },
    lea: {
      open: 'Conversa con Lea',
      title: 'Lea',
      subtitle: 'Asistente de IA · Dipriva Consulting Group',
      // The dipriva-chat Worker repeats this greeting word for word. Change both on the same day.
      greeting:
        'Hola, soy Lea, la asistente de IA de Dipriva. Pregúntame por la revisión gratuita, nuestros servicios o el Taller para Dueños de Negocio, o te ayudo a elegir día y hora. ¿En qué te ayudo?',
      placeholder: 'Escribe un mensaje',
      send: 'Enviar',
      close: 'Cerrar el chat',
      log: 'Conversación con Lea',
      demoReply: 'Esta copia de prueba no está conectada a la asistente. Escribe a support@dipriva.com y Manuel te responde.',
      thinking: 'Lea está escribiendo',
      pickTime: 'Elige día y hora',
      errorFallback: 'Algo falló de nuestro lado. Escribe a support@dipriva.com y Manuel te responde.',
    },
    founderRole: 'Fundador, Dipriva Consulting Group',
  },
} as const;

export type Copy = (typeof copy)['en'];

type BlogCta = { title: string; body: string; cta: string; href: string };

export const blogCopy: Record<
  Lang,
  {
    title: string;
    metaTitle: string;
    description: string;
    h1: string;
    intro: string;
    all: string;
    filter: string;
    by: string;
    minRead: string;
    onThisPage: string;
    related: string;
    back: string;
    home: string;
    undated: string;
    takeaways: string;
    faq: string;
    sources: string;
    publishedOn: string;
    retrievedOn: string;
    updated: string;
    share: { label: string; linkedin: string; facebook: string; x: string; email: string; copy: string; copied: string };
    ctaByCluster: Record<string, BlogCta>;
  }
> = {
  en: {
    title: 'Blog',
    metaTitle: 'Blog: Plain Answers About Your Business Tools | Dipriva',
    description:
      'Plain answers for business owners about the tools they already pay for: what to turn on, what to leave off and how to set it up. In English and Spanish.',
    h1: 'Plain answers about the tools you already have.',
    intro: 'What to turn on, what to leave off, and how to set it up. Written for owners, in English and Spanish.',
    all: 'All',
    filter: 'Filter by topic',
    by: 'By',
    minRead: 'min read',
    onThisPage: 'On this page',
    related: 'More posts',
    back: 'All posts',
    home: 'Home',
    undated: 'Undated',
    takeaways: 'The short version',
    faq: 'Questions',
    sources: 'Sources',
    publishedOn: 'Published',
    retrievedOn: 'Read on',
    updated: 'Updated',
    share: { label: 'Share', linkedin: 'Share on LinkedIn', facebook: 'Share on Facebook', x: 'Share on X', email: 'Share by email', copy: 'Copy link', copied: 'Link copied' },
    ctaByCluster: {
      'Corporate Strategy': {
        title: 'A quote went out and nobody wrote back.',
        body: 'Five follow-ups, the message for each one, and a tracker that sets the dates. Free, in English and Spanish.',
        cta: 'Get the Sales Follow-Up Kit',
        href: '/strategy/',
      },
      'Startup Operations': {
        title: 'Everything still runs through you.',
        body: 'One page that names what leaves your desk, who takes it and by when. Free, in English and Spanish.',
        cta: 'Get the 90-Day Operating Roadmap',
        href: '/startup/',
      },
      'AI and Automation': {
        title: 'Not sure what to hand to a tool first?',
        body: 'Score the tasks your team repeats and find the one to start with. Free, in English and Spanish.',
        cta: 'Get the worksheet',
        href: '/ai-automation/',
      },
    },
  },
  es: {
    title: 'Blog',
    metaTitle: 'Blog: respuestas claras sobre tus herramientas | Dipriva',
    description:
      'Respuestas claras para dueños de negocio sobre las herramientas digitales que ya pagan: qué activar, qué dejar apagado y cómo configurarlo. En español y en inglés.',
    h1: 'Respuestas claras sobre las herramientas digitales que ya tienes.',
    intro: 'Qué activar, qué dejar apagado y cómo configurarlo. Escrito para dueños, en español y en inglés.',
    all: 'Todos',
    filter: 'Filtrar por tema',
    by: 'Por',
    minRead: 'min de lectura',
    onThisPage: 'En esta página',
    related: 'Más artículos',
    back: 'Todos los artículos',
    home: 'Inicio',
    undated: 'Sin fecha',
    takeaways: 'En pocas palabras',
    faq: 'Preguntas',
    sources: 'Fuentes',
    publishedOn: 'Publicado',
    retrievedOn: 'Consultado',
    updated: 'Actualizado',
    share: { label: 'Compartir', linkedin: 'Compartir en LinkedIn', facebook: 'Compartir en Facebook', x: 'Compartir en X', email: 'Compartir por correo', copy: 'Copiar enlace', copied: 'Enlace copiado' },
    ctaByCluster: {
      'Corporate Strategy': {
        title: 'Enviaste una cotización y nadie contestó.',
        body: 'Cinco mensajes de seguimiento, el texto de cada uno y una hoja que pone las fechas. Gratis, en español y en inglés.',
        cta: 'Descarga el kit de seguimiento de ventas',
        href: '/es/estrategia/',
      },
      'Startup Operations': {
        title: 'Todo sigue pasando por ti.',
        body: 'Una página que dice qué sale de tu escritorio, quién lo toma y para cuándo. Gratis, en español y en inglés.',
        cta: 'Descarga la hoja de ruta operativa de 90 días',
        href: '/es/startup/',
      },
      'AI and Automation': {
        title: '¿No sabes qué dejarle primero a una herramienta?',
        body: 'Califica las tareas que tu equipo repite y encuentra por cuál empezar. Gratis, en español y en inglés.',
        cta: 'Descarga la hoja de trabajo',
        href: '/es/ia-automatizacion/',
      },
    },
  },
};
