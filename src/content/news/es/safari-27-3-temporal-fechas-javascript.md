---
translationId: safari-273-temporal-date-models-20261214
lang: es
slug: safari-27-3-temporal-fechas-javascript
title: "Safari 27.3 incorpora Temporal y permite distinguir tres tipos de fecha en JavaScript"
description: "La llegada de Temporal a Safari facilita representar fechas civiles, instantes y horarios locales con reglas explícitas para los cambios de hora."
publishedAt: 2026-12-14
sourceName: "WebKit"
sourceTitle: "WebKit Features for Safari 27.3"
sourceUrl: "https://webkit.org/blog/18661/webkit-features-for-safari-27-3/"
author: "Kiet Ho, Antoine Quint, Brandel Zachernuk, Anne van Kesteren, Tim Nguyen, John Wilander, Keith Miller, and Jen Simmons"
tags: ["javascript", "safari", "browser-apis", "testing"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Safari 27.3 incorpora `Temporal`, una API nativa de JavaScript que permite representar por separado la fecha que figura en una factura, el instante en que se recibió un pago y la hora local a la que debe ejecutarse una tarea. Esta distinción afecta a las operaciones válidas sobre cada valor y a los datos que conviene conservar cuando el navegador envía información al servidor. [Anuncio de WebKit](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/)

### Tres valores con operaciones distintas

Supongamos que una aplicación de alquiler recoge el último día de un contrato. Ese dato encaja en `Temporal.PlainDate`, que conserva el día del calendario sin asignarle una hora ni una zona. El registro del instante en que ambas partes firmaron encaja en `Temporal.Instant`, que sitúa la firma en la línea temporal y permite ordenar eventos de usuarios en distintos países. Una entrega de llaves fijada a las 16:00 en Madrid puede representarse con `Temporal.ZonedDateTime`, que reúne el instante, la hora local y la zona. La aplicación puede usar esa zona para operar sobre el horario local y obtener también el instante que necesita un sistema de notificaciones. [Referencia de Temporal en MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal)

La diferencia se aprecia al programar una tarea para el día siguiente. Si debe ejecutarse a las 16:00 todos los días, sumar un día de calendario mantiene esa hora al atravesar un cambio de horario estacional. Si la regla exige esperar exactamente 24 horas desde la última ejecución, sumar 24 horas sobre el mismo valor puede dar las 15:00 o las 17:00 del día siguiente. Ambos resultados son correctos para reglas de negocio distintas. Las pruebas pueden verificar la hora local en el primer caso y el tiempo transcurrido en el segundo. [Aritmética de fechas con zona en MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/add)

### Qué debe decidir la aplicación

Una hora introducida en un formulario puede repetirse cuando se atrasan los relojes o caer en un intervalo que se salta cuando se adelantan. Al construir un `ZonedDateTime`, la opción `disambiguation` permite elegir cómo resolver ambos casos. Un formulario de reservas puede usar `reject` y pedir al usuario otra hora si la elección requiere confirmación. Un importador con una regla acordada puede resolver el valor automáticamente y documentar esa regla con pruebas para los dos cambios de hora. [Opciones de desambiguación en MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime)

La adopción puede empezar por un campo cuyo significado esté claro. Para el vencimiento de un contrato, el cambio se puede verificar desde la selección en el formulario hasta la lectura posterior de la API, con clientes situados en zonas distintas. Mantener el valor como fecha civil en todo ese recorrido evita asignarle una medianoche que el usuario nunca introdujo. La llegada de la API a Safari amplía las opciones para implementar ese contrato en el navegador. La decisión de usar la API nativa o mantener una capa de compatibilidad depende de las versiones que la aplicación siga admitiendo. [Compatibilidad de Temporal en MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal)
