---
title: 'Claude ya puede trabajar en su libro de QuickBooks. Fije primero la regla de aprobación.'
date: '2026-12-13'
updated: '2026-12-13'
slug: configuracion-quickbooks-claude-regla-aprobacion
seoTitle: 'QuickBooks en Claude: la regla de aprobación'
description: 'QuickBooks en Claude permite categorizar y conciliar en su libro mayor. Fije primero la regla de aprobación. Guía para firmas de 10 a 500 empleados.'
cluster: 'AI and Automation'
keyword: 'QuickBooks en Claude'
author: 'Manuel Diprés'
published: true
lang: es
translationOf: quickbooks-in-claude-setup-approval-rule
takeaways:
  - 'Intuit y Anthropic lanzaron QuickBooks en Claude el 8 de diciembre de 2026 para usuarios en los Estados Unidos en todos los planes de Claude, con acceso de lectura y escritura al libro mayor de QuickBooks Online.'
  - 'La aprobación antes de guardar cualquier cambio es el ajuste predeterminado, no una regla fija. Existen ajustes que permiten a Claude cambiar los libros sin preguntar cada vez, así que la regla de aprobación es una decisión que el dueño toma el primer día.'
  - 'La configuración segura es estrecha: conecte el complemento, elija un solo trabajo como la categorización del banco o la conciliación, nombre quién aprueba y deje los permisos amplios apagados hasta que ese trabajo corra limpio.'
faq:
  - q: '¿Qué puede hacer Claude en QuickBooks ahora?'
    a: 'Con el complemento Intuit QuickBooks, Claude puede categorizar transacciones, conciliar cuentas, gestionar facturas por pagar y redactar recordatorios de facturas vencidas dentro de QuickBooks Online. Anthropic describe acceso de lectura y escritura al libro mayor, y los cambios quedan registrados en QuickBooks.'
  - q: '¿Claude guarda cambios sin aprobación?'
    a: 'Por defecto, nada se guarda hasta que usted lo aprueba. Ese ajuste predeterminado se puede cambiar: Anthropic documenta ajustes que permiten a Claude hacer cambios sin preguntar cada vez. Una firma que quiere una persona en cada cambio deja esos ajustes apagados y lo deja por escrito.'
  - q: '¿Quién puede usar QuickBooks en Claude?'
    a: 'Anthropic dice que está disponible en los Estados Unidos en todos los planes de Claude, e Intuit dice que funciona con QuickBooks Online, no con QuickBooks Desktop. En los planes Team y Enterprise de Claude, un Owner o Primary Owner agrega primero el complemento y el conector.'
  - q: '¿Qué debe configurar primero una práctica de impuestos?'
    a: 'Un trabajo y un aprobador. Conecte el complemento, corra la categorización del banco o una conciliación con aprobación en cada cambio, y revise el registro de cambios antes de ampliar el acceso. El complemento Intuit Accountant Suite para gestionar libros de clientes está en beta en los Estados Unidos, así que trátelo como una prueba, no como producción.'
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
---

QuickBooks en Claude se lanzó el 8 de diciembre de 2026, y pone a Claude dentro del libro mayor, no al lado. Para una firma de 10 a 500 empleados, la pregunta ya no es si la IA toca los libros. La pregunta es quién aprueba cada cambio antes de que se registre, y esa regla se fija durante la configuración o no se fija nunca.

![Diagrama de la configuración de QuickBooks en Claude: conecte el complemento Intuit QuickBooks, elija un solo trabajo como la categorización del banco, una persona nombrada aprueba cada cambio y el registro de cambios en QuickBooks guarda lo que se registró](/diagrams/configuracion-quickbooks-claude-regla-aprobacion.svg)

## Claude ya trabaja dentro del libro mayor

Intuit y Anthropic anunciaron el lanzamiento el 8 de diciembre de 2026. Anthropic dice que los dueños pueden pedir a Claude que categorice transacciones, concilie cuentas, gestione facturas por pagar y redacte recordatorios de facturas vencidas, y luego revisar y aprobar los cambios antes de que se guarden. Eso es acceso de lectura y escritura al libro mayor, el registro maestro del negocio, dentro de QuickBooks Online.

Dos límites importan antes de conectar nada. Intuit dice que el complemento funciona con QuickBooks Online, no con QuickBooks Desktop. Anthropic dice que está disponible en los Estados Unidos en todos los planes de Claude, y en los planes Team y Enterprise un Owner o Primary Owner agrega primero el complemento y el conector. El complemento separado Intuit Accountant Suite, creado para contadores que gestionan libros de clientes en un solo lugar, está en beta en los Estados Unidos. Beta significa probarlo. No significa correr trabajo de clientes en plena temporada de impuestos.

## La aprobación es el ajuste predeterminado, no la regla

Aquí está la frase que la mayoría de los dueños va a pasar por alto. Intuit afirma que, por defecto, nada se guarda en QuickBooks hasta que usted lo aprueba. La palabra clave es "por defecto". La propia guía de configuración de Anthropic dice que usted controla cuándo Claude pregunta antes de hacer cambios, ajuste por herramienta en la configuración del conector, y documenta ajustes que permiten a Claude seguir sin preguntar cada vez.

Ese diseño es razonable. Una persona que ya aprobó la misma regla de proveedor cincuenta veces no necesita un aviso para la vez cincuenta y uno. Pero la decisión de dejar de preguntar pertenece al dueño, por escrito, con un nombre adjunto. Nunca debe ocurrir porque alguien hizo clic en una pantalla de configuración en diciembre y nadie anotó qué quedó permitido. La regla de aprobación es la configuración. Todo lo demás es instalación.

## Un solo trabajo primero, con aprobador nombrado

La configuración que funciona es estrecha. Conecte el complemento Intuit QuickBooks desde el Claude Marketplace, inicie sesión con la cuenta de Intuit que tiene la empresa y elija un solo trabajo. La categorización del banco suele ser el primer trabajo porque el volumen es real y los errores se ven. La conciliación de una cuenta es el otro buen candidato, porque termina con un estado que cuadra o no cuadra.

Luego nombre al aprobador. Una persona, no un departamento. Esa persona revisa cada cambio propuesto del primer trabajo, compara el registro de cambios en QuickBooks con lo que aprobó y reporta dónde Claude adivinó mal. Las reglas de proveedor se aprueban una por una, porque una regla aprobada se aplica a coincidencias futuras sin un aviso nuevo. Cuando ese trabajo corra limpio durante un ciclo completo de cierre, amplíelo. No antes.

## Lo que el registro de cambios le da al dueño

Los cambios quedan registrados, y Anthropic describe un identificador rastreable que une cada cambio con la conversación detrás: lo que Claude propuso y lo que el dueño aprobó. Ese registro es lo que hace que la regla de aprobación se pueda hacer cumplir en vez de ser decoración. Un dueño puede muestrear el registro, comparar aprobaciones con registros y ver exactamente dónde entró una categoría equivocada y quién la dejó pasar.

El manejo de datos sigue el mismo patrón de elección del dueño. Anthropic dice que sus libros se quedan en QuickBooks, que usted elige qué compartir y que puede desconectar el complemento en cualquier momento. Intuit dice que Anthropic no usa los datos que Claude obtiene por el complemento para entrenar sus modelos. Son declaraciones de los proveedores, y una firma cuidadosa las lee como tales: buenos términos, que aun así vale confirmar contra los acuerdos con clientes antes de conectar libros de clientes.

## Las prácticas de impuestos deben tratar la beta como beta

Para prácticas de impuestos y firmas de contabilidad, el complemento Accountant Suite es el titular y la trampa. Gestionar los libros de cada cliente en un solo lugar, bajo los estándares de la propia firma, es exactamente el flujo que las firmas quieren antes de que la temporada de impuestos llene el calendario. También es, en palabras de ambas compañías, una beta en los Estados Unidos.

El movimiento disciplinado es probar primero en los libros de la propia firma. Corra el complemento de QuickBooks en la práctica misma, con la regla de aprobación por escrito, durante un cierre mensual. Luego pruebe Accountant Suite en un grupo pequeño de archivos de clientes con la misma regla, y mantenga el camino manual con personal hasta que la beta gane estatus de producción. Una firma que vende exactitud no subcontrata su primera impresión de una beta al libro de un cliente.

## Dipriva instala la conexión y la regla

Dipriva configura QuickBooks en Claude igual que configura cada conexión de IA gobernada: un trabajo, un aprobador, una regla por escrito y un registro que alguien sí lee. Ese trabajo vive dentro de [IA y automatización](/es/servicios/ia-y-automatizacion/) y dentro de la hoja de ruta de ejecución de 90 días, donde el trabajo de contabilidad recibe un dueño y una fecha como cada otra palanca. Los dueños que llevan sus propios libros reciben el mismo trato que las firmas: estrecho primero, amplio con evidencia.

Empiece con la página de [dónde automatizar primero](/es/ia-automatizacion/), o [agende una sesión de estrategia](/es/agendar/) y traiga el trabajo de contabilidad del que más se queja su equipo. Ese trabajo, más la regla de aprobación, es todo el primer paso.

## Siete pasos antes de que Claude toque los libros

1. Confirme que la empresa usa QuickBooks Online y que la cuenta de Claude es de los Estados Unidos. Los libros en Desktop no se conectan.
2. En planes Team o Enterprise, haga que el Owner o Primary Owner agregue primero el complemento Intuit QuickBooks y el conector.
3. Conecte el complemento e inicie sesión con la cuenta de Intuit que tiene la empresa. Elija qué compartir a propósito, no por defecto.
4. Escriba la regla de aprobación antes del primer trabajo: quién aprueba, qué revisa y qué ajustes quedan apagados.
5. Elija un solo trabajo, categorización del banco o una conciliación, y córralo con aprobación en cada cambio.
6. Revise el registro de cambios de QuickBooks contra las aprobaciones después del primer cierre. Corrija las reglas de proveedor una por una, cada una aprobada por nombre.
7. Amplíe el acceso solo después de que ese trabajo corra limpio, y mantenga la beta de Accountant Suite en archivos de prueba hasta que se pruebe.
