---
translationId: css-wrapped-listbox-feature-detection-20261208
lang: es
slug: css-wrapped-listbox-deteccion-capacidades
title: "Los nuevos controles CSS plantean un reto: detectar comportamiento, no solo sintaxis"
description: "CSS Wrapped 2026 muestra avances en controles nativos, pero una incidencia del CSSWG revela por qué aceptar una propiedad no garantiza implementar todas sus variantes."
publishedAt: 2026-12-08
sourceName: "Chrome for Developers"
sourceTitle: "CSS Wrapped 2026"
sourceUrl: "https://developer.chrome.com/blog/css-wrapped-2026"
author: "Redacción Conquense Dev"
tags: ["frontend", "css", "javascript", "accesibilidad", "testing"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

El 8 de diciembre, Chrome publicó CSS Wrapped 2026, una selección de 33 novedades de interfaz incorporadas al navegador durante el año. Para quienes mantienen bibliotecas de componentes, el recorrido ofrece una cuestión práctica: cómo adoptar capacidades nativas sin confundir el reconocimiento de una propiedad con el funcionamiento de todas sus variantes. El catálogo describe avances de Chrome; no constituye una garantía de compatibilidad entre navegadores. [Publicación de Chrome](https://developer.chrome.com/blog/css-wrapped-2026).

Uno de los ejemplos es la personalización de controles select en modo lista, activado mediante multiple o un tamaño superior a uno. La experiencia interactiva muestra cómo appearance: base-select permite trabajar con estas listas. También presenta focusgroup como mecanismo declarativo para el patrón de tabindex itinerante. Ambas propuestas afectan a responsabilidades que suelen recaer en código JavaScript de los componentes. [Ejemplos técnicos de CSS Wrapped](https://chrome.dev/css-wrapped-2026/).

El problema de compatibilidad aparece documentado en una incidencia abierta por Bramus el 1 de diciembre en el repositorio del CSS Working Group. Comprobar appearance: base-select no distingue entre un navegador que personaliza desplegables y otro que también personaliza listas. La prueba propuesta construye un control temporal y examina su disposición y el contenido de sus opciones. Es una propuesta de detección, no una nueva garantía del estándar. [Incidencia del CSSWG](https://github.com/w3c/csswg-drafts/issues/14915).

La distinción importa al migrar componentes existentes. Como criterio de implementación, conviene definir primero qué comportamiento necesita el producto y después comprobar esa capacidad concreta. Una condición demasiado amplia puede activar estilos cuya estructura visual depende de funciones todavía ausentes. Para una lista de selección, la mejora progresiva debería conservar una alternativa que permita elegir y enviar valores aunque desaparezca la presentación avanzada.

La accesibilidad añade otra dimensión. La guía de MDN sobre widgets con teclado explica que el tabindex itinerante requiere mover el foco y actualizar qué elemento participa en la navegación con Tab. También recomienda mantener un indicador visible y coordinar las interacciones con teclado y ratón. Adoptar una solución declarativa exige verificar cómo se conserva esa experiencia. [Guía de MDN, actualizada el 2 de junio de 2025](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Keyboard-navigable_JavaScript_widgets).

Una evaluación útil sería probar un único componente representativo antes de cambiar toda una biblioteca. El ensayo debería cubrir entrada y salida con Tab, navegación interna, selección, envío del formulario y funcionamiento sin la mejora visual. Además de comparar capturas, convendría observar el foco y los valores resultantes. Así, la decisión de retirar código se apoyaría en comportamiento comprobado y en menos responsabilidades de mantenimiento, no únicamente en una demostración que funciona en el navegador de desarrollo.
