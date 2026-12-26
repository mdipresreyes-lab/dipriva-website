---
title: 'Claude ya puede trabajar en tu libro de QuickBooks. Fija primero la regla de aprobación.'
date: '2026-12-26'
updated: '2026-12-26'
slug: configuracion-quickbooks-claude-regla-aprobacion
seoTitle: 'QuickBooks en Claude: la regla de aprobación'
description: 'QuickBooks en Claude puede categorizar y conciliar en tu libro mayor. Antes de conectarlo, decide quién aprueba cada cambio. Guía para dueños de negocio.'
cluster: 'AI and Automation'
keyword: 'QuickBooks en Claude'
author: 'Manuel Diprés'
published: true
lang: es
translationOf: quickbooks-in-claude-setup-approval-rule
takeaways:
  - 'Intuit y Anthropic lanzaron QuickBooks en Claude el 8 de diciembre de 2026 para usuarios en Estados Unidos en todos los planes de Claude. Puede leer y cambiar el libro mayor de QuickBooks Online.'
  - 'Claude pregunta antes de guardar un cambio, pero ese es un ajuste predeterminado, no una regla fija. Un dueño puede apagar esa pregunta, así que decide quién aprueba qué antes de conectarlo.'
  - 'Empieza con poco: conecta el complemento, elige un solo trabajo, como categorizar los movimientos del banco, nombra a una persona que apruebe y deja apagados los permisos amplios hasta que ese trabajo salga limpio durante un cierre mensual completo.'
faq:
  - q: '¿Qué puede hacer Claude en QuickBooks ahora?'
    a: 'Con el complemento Intuit QuickBooks, Claude puede categorizar transacciones, conciliar cuentas, gestionar facturas por pagar y redactar recordatorios de facturas vencidas en QuickBooks Online. Los cambios quedan registrados en QuickBooks.'
  - q: '¿Claude guarda cambios sin preguntarme?'
    a: 'No de forma predeterminada. Intuit dice que nada se guarda hasta que tú lo apruebas. Eso se puede cambiar en la configuración del conector, y una regla que apruebas sigue agregando transacciones que coinciden sin volver a preguntar. Si quieres que una persona vea cada cambio, deja esos ajustes apagados y ponlo por escrito.'
  - q: '¿Quién puede usar QuickBooks en Claude?'
    a: 'Anthropic dice que está disponible en Estados Unidos en todos los planes de Claude. Intuit dice que funciona con QuickBooks Online, no con QuickBooks Desktop. En los planes Team y Enterprise de Claude, un Owner o Primary Owner lo agrega primero.'
  - q: '¿Qué debe configurar primero una oficina de impuestos?'
    a: 'Un trabajo y una persona que apruebe, en la contabilidad de la propia oficina. El complemento Intuit Accountant Suite, para manejar la contabilidad de clientes, está en beta en Estados Unidos. Pruébalo con unos pocos archivos antes de usarlo en trabajo de clientes.'
sources:
  - url: 'https://claude.com/resources/articles/intuit-quickbooks-in-claude'
    publisher: 'Anthropic'
    title: 'Bringing QuickBooks Financial Platform into Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'ask Claude to categorize transactions, reconcile accounts, manage bills, and draft reminders for overdue invoices, then review and approve changes before they''re saved'
  - url: 'https://claude.com/resources/articles/intuit-quickbooks-in-claude'
    publisher: 'Anthropic'
    title: 'Bringing QuickBooks Financial Platform into Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'The Intuit Accountant Suite plugin (beta) lets accountants manage all of their clients'' books in one place'
  - url: 'https://claude.com/resources/articles/intuit-quickbooks-in-claude'
    publisher: 'Anthropic'
    title: 'Bringing QuickBooks Financial Platform into Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'Intuit QuickBooks in Claude is available today in the U.S. on all Claude plans.'
  - url: 'https://claude.com/resources/articles/intuit-quickbooks-in-claude'
    publisher: 'Anthropic'
    title: 'Bringing QuickBooks Financial Platform into Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'Your books stay in QuickBooks. You choose what to share with Claude and can disconnect the plugin at any time.'
  - url: 'https://quickbooks.intuit.com/r/product-update/quickbooks-free-in-claude/'
    publisher: 'Intuit QuickBooks'
    title: 'QuickBooks in Claude: Start effortlessly & manage your books in the chat'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'by default, nothing is saved to QuickBooks until you approve it'
  - url: 'https://quickbooks.intuit.com/r/product-update/quickbooks-free-in-claude/'
    publisher: 'Intuit QuickBooks'
    title: 'QuickBooks in Claude: Start effortlessly & manage your books in the chat'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'Anthropic does not use the data Claude retrieves through the QuickBooks plugin to train its models.'
  - url: 'https://quickbooks.intuit.com/r/product-update/quickbooks-free-in-claude/'
    publisher: 'Intuit QuickBooks'
    title: 'QuickBooks in Claude: Start effortlessly & manage your books in the chat'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'QuickBooks in Claude works with QuickBooks Online, not QuickBooks Desktop.'
  - url: 'https://support.claude.com/en/articles/18795823-use-intuit-quickbooks-in-claude'
    publisher: 'Anthropic Support'
    title: 'Use Intuit QuickBooks in Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'You control when Claude asks before making changes in QuickBooks. Set this per tool in your connector settings. Changes are logged.'
  - url: 'https://support.claude.com/en/articles/18795823-use-intuit-quickbooks-in-claude'
    publisher: 'Anthropic Support'
    title: 'Use Intuit QuickBooks in Claude'
    published: '2026-12-08'
    retrieved: '2026-12-13'
    quote: 'If you''re on a Team or Enterprise plan, an Owner or Primary Owner needs to add the plugin and connector first.'
  - url: 'https://support.claude.com/en/articles/18795823-use-intuit-quickbooks-in-claude'
    publisher: 'Anthropic Support'
    title: 'Use Intuit QuickBooks in Claude'
    published: '2026-12-08'
    retrieved: '2026-12-26'
    quote: 'If you approve a rule that adds transactions automatically, future matches are added without asking you.'
---

QuickBooks en Claude salió el 8 de diciembre de 2026. Le permite a Claude leer y cambiar tu contabilidad, así que la primera decisión no es qué trabajo darle. Es quién aprueba cada cambio antes de que se guarde. Decide eso antes de conectar nada.

![Diagrama de la configuración de QuickBooks en Claude: conecta el complemento Intuit QuickBooks, elige un solo trabajo como la categorización del banco, una persona nombrada aprueba cada cambio y el registro de cambios en QuickBooks guarda lo que se registró](/diagrams/configuracion-quickbooks-claude-regla-aprobacion.svg)

## Lo que Claude ya puede hacer en tu contabilidad

Intuit y Anthropic lo anunciaron el 8 de diciembre de 2026. Anthropic dice que puedes pedirle a Claude que categorice transacciones, concilie cuentas, gestione facturas por pagar y redacte recordatorios de facturas vencidas, y luego revisar y aprobar los cambios antes de que se guarden. Puede leer y escribir en el libro mayor, el registro principal de tu negocio, dentro de QuickBooks Online.

Hay dos límites que importan antes de conectarlo. Intuit dice que funciona con QuickBooks Online, no con QuickBooks Desktop. Anthropic dice que está disponible en Estados Unidos en todos los planes de Claude, y que en los planes Team y Enterprise un Owner o Primary Owner lo agrega primero.

Otro complemento, Intuit Accountant Suite, permite a los contadores manejar la contabilidad de sus clientes en un solo lugar. Está en beta en Estados Unidos. Pruébalo, y no hagas trabajo de clientes con él en temporada de impuestos.

## Que te pregunte primero es un ajuste, no una regla

Lee esta frase dos veces. Intuit dice que, de forma predeterminada, nada se guarda en QuickBooks hasta que tú lo apruebas. "De forma predeterminada" significa que ese ajuste se puede cambiar.

La guía de Anthropic dice que tú controlas cuándo pregunta Claude, herramienta por herramienta, en la configuración del conector. Si eliges "Always allow" (permitir siempre) o "Allow for all scheduled runs" (permitir en todas las tareas programadas), Claude hace cambios sin preguntar cada vez. Si apruebas una regla que agrega transacciones de forma automática, las que coincidan en el futuro también entran sin preguntarte.

Esos ajustes tienen su lugar. Un contador que ya aprobó cincuenta veces al mismo proveedor no necesita que le pregunten otra vez. Pero esa decisión le toca al dueño, por escrito y con un nombre. No debe ocurrir porque alguien pasó rápido por una pantalla de configuración en diciembre.

## Empieza con un trabajo y una persona

Que la primera configuración sea pequeña. Instala el complemento Intuit QuickBooks desde el Claude Marketplace, entra con la cuenta de Intuit que tiene la empresa y elige un solo trabajo. Categorizar los movimientos del banco es un buen comienzo, porque son muchos y los errores se ven fácil. Conciliar una cuenta es otro, porque el estado de cuenta cuadra o no cuadra.

Después nombra a una persona que apruebe. Esa persona lee cada cambio que propone Claude, compara el registro de cambios de QuickBooks con lo que aprobó y anota dónde Claude se equivocó. Aprueba las reglas de proveedores una por una, porque una regla sigue funcionando sin volver a preguntar. Cuando ese trabajo salga limpio durante un cierre mensual completo, agrega el siguiente.

## Lo que te dice el registro de cambios

Los cambios quedan registrados en QuickBooks. Anthropic también describe un identificador que une cada cambio con la conversación que lo originó, para que veas qué propuso Claude y qué aprobaste tú. Toma unos cuantos registros cada mes y compáralos. Vas a ver dónde entró una categoría equivocada y quién la dejó pasar.

Las dos empresas también dicen qué pasa con tus datos. Anthropic dice que tu contabilidad se queda en QuickBooks, que tú eliges qué compartir y que puedes desconectar el complemento cuando quieras. Intuit dice que Anthropic no usa los datos que Claude obtiene por el complemento para entrenar sus modelos. Eso es lo que declaran los propios proveedores. Si llevas la contabilidad de clientes, compáralo con tus acuerdos con ellos antes de conectar nada.

## Si tienes una oficina de impuestos, pruébalo contigo

Accountant Suite es la parte que va a querer una oficina de impuestos: la contabilidad de cada cliente en un solo lugar. También es una beta. Usa primero el complemento de QuickBooks en la contabilidad de tu propia oficina, con la regla de aprobación por escrito, durante un cierre mensual. Luego prueba Accountant Suite con unos pocos archivos de clientes y la misma regla, y deja a alguien en tu proceso actual hasta que termine la beta.

## ¿Quieres que alguien vea los ajustes contigo?

Configuramos las herramientas digitales en la cuenta del propio dueño, y usamos la misma regla para todas: un trabajo, una persona que aprueba y una nota escrita de lo que está permitido. Mira [cómo ayudamos](/es/servicios/ia-y-automatizacion/). La primera llamada es gratuita y dura 30 minutos. [Elige día y hora](/es/agendar/), comparte tu pantalla y vemos juntos una herramienta. Nunca necesitamos tu contraseña.

¿No sabes por qué trabajo empezar? La hoja gratuita [Por dónde automatizar primero](/es/ia-automatizacion/) califica las tareas que tu equipo repite.

## Siete pasos antes de que Claude toque tu contabilidad

1. Confirma que usas QuickBooks Online y que tu cuenta de Claude es de Estados Unidos. QuickBooks Desktop no se conecta.
2. En un plan Team o Enterprise, pide que un Owner o Primary Owner agregue el complemento Intuit QuickBooks y el conector.
3. Conéctalo y entra con la cuenta de Intuit que tiene la empresa. Elige qué compartir.
4. Escribe la regla de aprobación: quién aprueba, qué revisa y qué ajustes se quedan apagados. Empieza con "Always allow" apagado.
5. Elige un solo trabajo y hazlo con aprobación en cada cambio.
6. Después del primer cierre mensual, compara el registro de cambios con lo que se aprobó. Corrige las reglas de proveedores una por una.
7. Agrega el siguiente trabajo solo cuando el primero salga limpio, y deja Accountant Suite en archivos de prueba mientras siga en beta.
