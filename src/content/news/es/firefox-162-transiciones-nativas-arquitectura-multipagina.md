---
translationId: firefox162-native-navigation-architecture-20261208
lang: es
slug: firefox-162-transiciones-nativas-arquitectura-multipagina
title: "Firefox 162 amplía las opciones para modernizar webs multipágina"
description: "Las transiciones entre documentos permiten mejorar la navegación conservando páginas independientes. Su adopción exige probar accesibilidad, carga y comportamiento real."
publishedAt: 2026-12-08
sourceName: "Mozilla — MDN Web Docs"
sourceTitle: "Firefox 162 release notes for developers (Stable)"
sourceUrl: "https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162"
author: "Redacción Conquense Dev"
tags: ["frontend", "firefox", "browser-apis", "web-architecture", "accessibility"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Firefox 162, publicado el 8 de diciembre de 2026 según Mozilla, incorpora transiciones visuales entre documentos del mismo origen. La novedad tiene interés para equipos que mantienen sitios multipágina: permite explorar una navegación visualmente continua conservando documentos separados. Las notas también recogen mecanismos para coordinar el renderizado, una pieza relevante cuando la transición necesita encontrar contenido preparado en la página de destino. [Notas de Mozilla](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162).

El funcionamiento parte de una decisión explícita en ambas páginas. La página actual y la siguiente deben habilitar la transición mediante `@view-transition` con `navigation: auto`. El navegador captura representaciones de las vistas y coordina el cambio durante la navegación. La guía de MDN diferencia este recorrido del empleado dentro de una aplicación de página única, donde JavaScript solicita una transición alrededor de una actualización del DOM. [Guía de funcionamiento](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using).

La configuración tiene límites concretos. Los documentos deben compartir origen y la regla contempla condiciones sobre el tipo de navegación y su iniciador; no basta con añadir CSS para animar cualquier desplazamiento entre direcciones. Además, `navigation: none` permite excluir un documento. Estas condiciones hacen recomendable comenzar con un recorrido acotado, como pasar de un listado a una ficha, antes de extender el comportamiento a todo un sitio. [Referencia de la regla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition).

La consecuencia arquitectónica es una posibilidad, no una recomendación universal: un equipo puede evaluar mejoras de continuidad sin iniciar primero una migración del enrutamiento. En un portal documental o un catálogo, proponemos comparar una transición pequeña con la navegación existente. La pregunta útil es si ayuda a reconocer la relación entre las páginas y conserva una respuesta clara cuando la red tarda. Una demostración fluida con datos locales no resuelve esa evaluación.

La validación debería cubrir enlaces directos, recarga, historial y navegación por teclado. También conviene comprobar qué ocurre cuando falta una imagen, cambia la altura del contenido o el usuario solicita menos movimiento. Son propuestas de pruebas para el producto, no resultados medidos por Mozilla. La animación debe acompañar una navegación comprensible y mantener visible el contenido necesario para continuar la tarea.

Para decidir su adopción, recomendamos registrar errores y tiempos en un recorrido representativo antes y después del cambio, separando la impresión visual de las mediciones de carga. El anuncio no establece una mejora porcentual de rendimiento para las aplicaciones. Su aportación práctica es abrir otra opción de diseño que cada equipo puede contrastar con sus requisitos, su matriz de navegadores y el coste de mantenerla.
