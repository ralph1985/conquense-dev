---
translationId: servo-focus-html-interoperability-20261221
lang: es
slug: servo-focus-especificacion-html-desplazamiento
title: "Una prueba de Servo aclara cuándo debe desplazar la página una llamada a focus()"
description: "Igalia rastreó un coste de Speedometer hasta una discrepancia entre la especificación HTML y el comportamiento de otros motores."
publishedAt: 2026-12-21
sourceName: "Igalia Blogs"
sourceTitle: "Working on Servo and improving the web platform for everyone"
sourceUrl: "https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/"
author: "Manuel Rego"
tags: ["navegadores", "javascript", "html", "testing", "rendimiento-web"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Una investigación de rendimiento en Servo terminó cambiando la especificación HTML. Al analizar Speedometer, el equipo de Igalia encontró que el motor recalculaba el diseño y podía desplazar la página al llamar a `focus()` sobre un elemento que ya tenía el foco. La secuencia seguía el texto de la especificación, mientras que los otros motores probados omitían ese trabajo. Manuel Rego documentó el caso el 21 de diciembre, después de que WHATWG incorporara la modificación normativa el día 7. [Informe de Igalia](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/) · [Cambio en WHATWG](https://github.com/whatwg/html/pull/13281)

El problema se repetía en TodoMVC-jQuery, una de las pruebas de Speedometer. Cada iteración añade, marca como completadas y elimina cien tareas. Después de cada operación, la aplicación reconstruye la lista y llama a `focus()` sobre el mismo campo de texto. El campo ya estaba enfocado durante esas 300 llamadas por iteración. El equipo pudo observar la diferencia incluso fuera del benchmark. Si se desplaza la página hasta que desaparece el campo activo y se vuelve a llamar a `focus()`, el Servo anterior traía el campo de vuelta a la vista. Los otros motores probados conservaban la posición de desplazamiento. [Investigación de rendimiento](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/)

El algoritmo de HTML ahora registra si los pasos de enfoque actualizaron el foco. Solo si se produjo esa actualización se evalúan los pasos que pueden indicar visualmente el foco o desplazar el elemento, de acuerdo con las opciones aplicables. Se añadieron pruebas a Web Platform Tests para que ese comportamiento pueda comprobarse en distintos motores. En Servo, el parche redujo un 54 % el tiempo del subtest TodoMVC-jQuery y elevó un 3,4 % la puntuación global de Speedometer. Rego señaló que el equipo no encontró un sitio real con una carga comparable y que, en algunas bibliotecas populares, las diferencias observadas eran del orden de microsegundos. [Resultados de Servo](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/) · [Pruebas de interoperabilidad](https://github.com/web-platform-tests/wpt/pull/65371)

La comparación también descubrió un fallo independiente en WebKit. Una llamada a `focus()` programaba un desplazamiento que una llamada inmediata a `window.scrollTo(0, 0)` debía poder cancelar. Una salida anticipada impedía esa cancelación en el caso probado. WebKit incorporó el parche y una prueba de regresión. Para quienes mantienen diálogos, selectores o flujos que devuelven el foco a un control tras cerrarse, ambos hallazgos sugieren una comprobación concreta. Conviene verificar qué elemento queda activo y en qué posición termina la página, incluso cuando el control ya tenía el foco antes de ejecutar la acción. Una prueba que comprueba solo el elemento activo puede pasar aunque la pantalla salte. [Corrección de WebKit descrita por Igalia](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/)
