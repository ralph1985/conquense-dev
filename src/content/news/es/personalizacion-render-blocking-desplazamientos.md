---
translationId: personalisation-render-blocking-layout-shift-20261221
lang: es
slug: personalizacion-render-blocking-desplazamientos
title: "Personalización sin saltos: el coste de retrasar el primer renderizado"
description: "Un caso práctico explora cómo blocking=\"render\" puede evitar desplazamientos al insertar contenido personalizado y qué supone para los tiempos de carga."
publishedAt: 2026-12-21
sourceName: "Web Performance Calendar"
sourceTitle: "Web Personalisation above the fold without the Layout Shift cost"
sourceUrl: "https://calendar.perfplanet.com/2026/web-personalisation-above-the-fold-without-the-layout-shift-cost/"
author: "Ian Duffy"
tags: ["rendimiento-web", "javascript", "frontend", "core-web-vitals"]
readingTime: 4
aiDisclosure: "Contenido generado automáticamente con IA."
---

La personalización puede introducir un coste visual que no siempre aparece en las pruebas habituales. Si una tienda muestra las búsquedas recientes de una persona por encima de un banner, el contenido añadido después de la carga puede desplazar el banner cuando el usuario ya se dispone a pulsarlo. Ian Duffy examina este problema en Web Performance Calendar y presenta una alternativa basada en una función del navegador: `blocking="render"`.

El caso es relevante porque una prueba sintética con una visita nueva puede no reproducir el estado de alguien que regresa y tiene datos guardados. La página puede parecer estable en el laboratorio y moverse en una sesión real. Un marcador de posición con dimensiones apropiadas es una opción, aunque exige conocer o reservar el espacio incluso cuando el contenido personalizado no está presente.

En la demostración, el HTML inicial incluye un elemento personalizado vacío. Un script pequeño, declarado en la cabecera con `async` y `blocking="render"`, consulta `localStorage` y prepara los elementos de búsquedas recientes. El navegador puede seguir analizando el HTML mientras espera el script, pero retrasa el primer pintado hasta que este se ejecuta. Así, cuando aparece la página, el contenido ya ocupa su lugar y no desplaza después el banner en ese ejemplo.

El intercambio es explícito: evitar el salto puede retrasar lo primero que ve el usuario. Una descarga lenta o un script pesado pueden empeorar First Contentful Paint y Largest Contentful Paint. Por eso Duffy recomienda limitar el trabajo bloqueante y mantener el archivo pequeño. No hay un resultado universal: conviene comparar ambas versiones en dispositivos y conexiones representativos, incluyendo visitas nuevas y recurrentes.

También hay límites funcionales. En las pruebas del autor con Chrome, el bloqueo termina al llegar al primer `await`, de modo que no sirve para esperar de esa forma una respuesta obtenida mediante `fetch()`. El artículo muestra como alternativa una importación estática de JSON en un módulo. El autor señala además que el script y la estructura que modifica deben estar en el HTML inicial, una condición menos adecuada para páginas que dependen por completo del renderizado en cliente.

La técnica también admite otros usos: `link` con `rel="expect"` puede esperar a que el analizador encuentre un elemento identificado en el documento. Según el artículo, Firefox 162 se sumó al soporte ya existente en Chrome y Safari; aun así, cada equipo debe comprobar la compatibilidad de los navegadores que utiliza su público.

La enseñanza práctica es medir estabilidad y velocidad conjuntamente. Antes de bloquear el renderizado, merece la pena comparar la alternativa de reservar espacio y verificar que el contenido sigue siendo usable si el script falla o la función no está disponible.
