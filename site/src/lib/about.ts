/**
 * The About page (/about/ and /es/nosotros/). It names the firm for branded search ("Dipriva",
 * "Dipriva Consulting", "Dipriva Consulting Group"), says who turns up on the call and why to
 * trust him, and absorbs the founder page.
 *
 * Biography facts are limited to what Manuel approved: more than 20 years building sales and
 * customer systems, in the Americas and Europe, in English and Spanish. Past employers and a
 * photo stay off the site; the link goes to LinkedIn. The founding year is in the structured
 * data only.
 */
import type { Lang } from './copy';
import { ALTERNATE_NAMES } from './site';

type Localized = {
  meta: { title: string; description: string };
  crumb: string;
  h1: readonly [string, string];
  sub: string;
  linkedin: string;
  founder: { h2: string; body: string[] };
  facts: { h2: string; rows: { term: string; value: string }[]; contact: string };
  how: { h2: string; items: { title: string; body: string }[] };
  posts: { h2: string; body: string; steps: { title: string; body: string }[]; note: string };
  faq: { h2: string; items: { q: string; a: string }[] };
  closing: { h2: string; body: string };
};

export const about: Record<Lang, Localized> = {
  en: {
    meta: {
      title: 'About Dipriva and Manuel Diprés | Dipriva Consulting Group',
      description:
        'Dipriva Consulting Group is the second opinion on the tools a business owner already pays for. Meet Manuel Diprés, who is on every check.',
    },
    crumb: 'About',
    h1: ['The second opinion on ', 'the tools you already pay for.'],
    sub: 'We check them with you, in English or Spanish, and put the answer in writing. Then we help you run them, or tell you that you don’t need us.',
    linkedin: 'Manuel on LinkedIn',
    founder: {
      h2: 'You’ll meet Manuel.',
      body: [
        'Manuel Diprés founded Dipriva after more than 20 years building sales and customer systems for businesses in the Americas and Europe. He is on every check, and he reads every message himself.',
        'He works in English and Spanish, with owners who answer the customers, run the work and pay the bills. They bought good tools and never got the hours to learn them.',
        'He also takes on corporate strategy work, by conversation. Write to him and say what you’re deciding.',
      ],
    },
    facts: {
      h2: 'The basics',
      rows: [
        { term: 'Name', value: 'Dipriva Consulting Group' },
        { term: 'Also known as', value: ALTERNATE_NAMES.join(', ') },
        { term: 'Founder', value: 'Manuel Diprés' },
        { term: 'Works with', value: 'Owner-led businesses, online or in person' },
        { term: 'Languages', value: 'English and Spanish' },
      ],
      contact: 'Office',
    },
    how: {
      h2: 'How we work.',
      items: [
        { title: 'The answer goes in writing.', body: 'One signed page after every check, even when the answer is no.' },
        { title: 'Your accounts stay yours.', body: 'You sign in and share your screen. Anything new is bought by you, in your name.' },
        { title: 'Nobody pays us to recommend anything.', body: 'We don’t sell software, no software company pays us, and we take no commissions.' },
        { title: 'We test in both languages.', body: 'If your customers write in Spanish, we look at what they get back.' },
      ],
    },
    posts: {
      h2: 'We use AI ourselves, with a person in charge.',
      body: 'You can see how on our own social media. Here is what happens before a post goes out.',
      steps: [
        { title: 'AI drafts it.', body: 'It writes from our own topics and our own rules.' },
        { title: 'Automatic checks read it.', body: 'They look at the wording and at every figure. A figure from someone else has to appear on the page we cite.' },
        { title: 'Manuel can stop it.', body: 'Scheduled posts pass the checks before they go out. One-off posts wait for his approval.' },
      ],
      note: 'Nobody’s likes, comments or follows end up on a sales list.',
    },
    faq: {
      h2: 'What owners ask about Dipriva.',
      items: [
        {
          q: 'What is Dipriva Consulting Group?',
          a: 'Dipriva Consulting Group is the second opinion on the tools a business owner already pays for. We check them with the owner, in English and Spanish, put the answer in writing, and help run them, or say that the owner doesn’t need us.',
        },
        {
          q: 'Who does Dipriva work with?',
          a: 'Owner-led businesses, online anywhere and in person by arrangement. We have worked with an insurance agency, a roofing company and a tax agency, among others.',
        },
        {
          q: 'Does Dipriva sell software?',
          a: 'No, and no software company pays us. If you need something new, you buy it directly and the account is in your name.',
        },
        {
          q: 'Where is Dipriva?',
          a: 'The office is in Grand Rapids, Michigan. The free Tools Check happens online, so you can be anywhere.',
        },
      ],
    },
    closing: { h2: 'Bring one tool. Meet Manuel.', body: '30 minutes, online, and the answer in writing.' },
  },
  es: {
    meta: {
      title: 'Sobre Dipriva y Manuel Diprés | Dipriva Consulting Group',
      description:
        'Dipriva Consulting Group es la segunda opinión sobre las herramientas digitales que un dueño de negocio ya paga. Conoce a Manuel Diprés, en cada revisión.',
    },
    crumb: 'Nosotros',
    h1: ['La segunda opinión sobre ', 'las herramientas digitales que ya pagas.'],
    sub: 'Las revisamos contigo, en español o en inglés, y te damos la respuesta por escrito. Luego te ayudamos a manejarlas, o te decimos que no nos necesitas.',
    linkedin: 'Manuel en LinkedIn',
    founder: {
      h2: 'Vas a conocer a Manuel.',
      body: [
        'Manuel Diprés fundó Dipriva después de más de 20 años creando sistemas de ventas y de clientes para negocios en las Américas y Europa. Está en cada revisión y lee personalmente cada mensaje.',
        'Trabaja en español y en inglés, con dueños que atienden a los clientes, sacan el trabajo y pagan las cuentas. Compraron buenas herramientas y nunca tuvieron las horas para aprender a usarlas.',
        'También acepta trabajos de estrategia corporativa, según el caso. Escríbele y cuéntale qué estás decidiendo.',
      ],
    },
    facts: {
      h2: 'Lo básico',
      rows: [
        { term: 'Nombre', value: 'Dipriva Consulting Group' },
        { term: 'También se conoce como', value: ALTERNATE_NAMES.join(', ') },
        { term: 'Fundador', value: 'Manuel Diprés' },
        { term: 'Trabaja con', value: 'Negocios dirigidos por sus dueños, en línea o en persona' },
        { term: 'Idiomas', value: 'Español e inglés' },
      ],
      contact: 'Oficina',
    },
    how: {
      h2: 'Cómo trabajamos.',
      items: [
        { title: 'La respuesta va por escrito.', body: 'Una página firmada después de cada revisión, aunque la respuesta sea no.' },
        { title: 'Tus cuentas siguen siendo tuyas.', body: 'Entras tú y compartes tu pantalla. Si hace falta algo nuevo, lo compras a tu nombre.' },
        { title: 'Nadie nos paga por recomendar nada.', body: 'No vendemos software, ninguna empresa de software nos paga y no recibimos comisiones.' },
        { title: 'Probamos en los dos idiomas.', body: 'Si tus clientes escriben en español, miramos qué reciben de vuelta.' },
      ],
    },
    posts: {
      h2: 'Nosotros también usamos IA, con una persona a cargo.',
      body: 'Puedes verlo en nuestras propias redes sociales. Esto es lo que pasa antes de que salga una publicación.',
      steps: [
        { title: 'La IA la redacta.', body: 'Escribe a partir de nuestros propios temas y nuestras propias reglas.' },
        {
          title: 'Revisiones automáticas la leen.',
          body: 'Miran las palabras y cada cifra. Una cifra de otra fuente tiene que aparecer en la página que citamos.',
        },
        {
          title: 'Manuel puede detenerla.',
          body: 'Las publicaciones programadas pasan por esas revisiones antes de salir. Las que no están programadas esperan su aprobación.',
        },
      ],
      note: 'Ningún “me gusta”, comentario o seguidor termina en una lista de ventas.',
    },
    faq: {
      h2: 'Lo que los dueños preguntan sobre Dipriva.',
      items: [
        {
          q: '¿Qué es Dipriva Consulting Group?',
          a: 'Dipriva Consulting Group es la segunda opinión sobre las herramientas digitales que un dueño de negocio ya paga. Las revisamos con el dueño, en español y en inglés, le damos la respuesta por escrito y le ayudamos a manejarlas, o le decimos que no nos necesita.',
        },
        {
          q: '¿Con quién trabaja Dipriva?',
          a: 'Con negocios dirigidos por sus dueños, en línea en cualquier lugar y en persona previo acuerdo. Hemos trabajado con una agencia de seguros, una empresa de techado y una oficina de impuestos, entre otros.',
        },
        {
          q: '¿Dipriva vende software?',
          a: 'No, y ninguna empresa de software nos paga. Si necesitas algo nuevo, lo compras directamente y la cuenta queda a tu nombre.',
        },
        {
          q: '¿Dónde está Dipriva?',
          a: 'La oficina está en Grand Rapids, Michigan. La revisión gratuita es en línea, así que puedes estar en cualquier lugar.',
        },
      ],
    },
    closing: { h2: 'Trae una herramienta. Conoce a Manuel.', body: '30 minutos, en línea, y la respuesta por escrito.' },
  },
};
