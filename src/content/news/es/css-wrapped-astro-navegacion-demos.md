---
translationId: css-wrapped-static-architecture-20261221
lang: es
slug: css-wrapped-astro-navegacion-demos
title: "Cómo CSS Wrapped construyó una navegación adaptable sobre HTML estático"
description: "El caso de CSS Wrapped muestra cómo combinar Astro, un índice accesible y demostraciones reproducibles con distintos niveles de soporte del navegador."
publishedAt: 2026-12-21
sourceName: "Chrome for Developers"
sourceTitle: "CSS Wrapped 2026: How we built it"
sourceUrl: "https://developer.chrome.com/blog/css-wrapped-2026-case-study"
author: "Redacción Conquense Dev"
tags: ["frontend", "css", "astro", "accesibilidad"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

El equipo de Chrome publicó el 21 de diciembre cómo construyó CSS Wrapped 2026, una página con 33 novedades de la plataforma web. El caso plantea dos problemas habituales en sitios de documentación. El índice debe seguir siendo útil en navegadores con capacidades distintas y cada demostración debe poder mantenerse junto al texto que la explica. La página se genera de forma estática con Astro. Un manifiesto central fija el orden de las secciones y alimenta tanto la navegación como partes de los metadatos. Cada ficha conserva en su propio módulo la explicación y los enlaces técnicos. [Caso de estudio de Chrome for Developers](https://developer.chrome.com/blog/css-wrapped-2026-case-study)

## El índice funciona desde el HTML inicial

Los grupos del índice lateral llegan abiertos en el HTML, con enlaces directos a las secciones. En navegadores compatibles, `scroll-target-group` y `:target-current` permiten resaltar el enlace correspondiente al contenido que se está leyendo. El sitio también tiene una variante visual con animaciones vinculadas al desplazamiento y una implementación con `IntersectionObserver` para navegadores que carecen de ambas opciones CSS. El marcado inicial conserva el acceso a las secciones incluso si el visitante desactiva JavaScript. [Implementación del índice](https://developer.chrome.com/blog/css-wrapped-2026-case-study#four-tier-scrollspy-fallback-strategy)

El resaltado visual y el estado accesible requieren comprobaciones distintas. En la variante que usa `:target-current`, un script sincroniza el enlace activo con `aria-current`. Así, las tecnologías de asistencia pueden conocer un estado que CSS por sí solo refleja visualmente. Para un equipo que mantenga un índice similar, esto se traduce en pruebas concretas. Conviene verificar que los enlaces funcionan con JavaScript desactivado, que el foco se mantiene visible al recorrerlos con el teclado y que el elemento resaltado coincide con el que anuncia la interfaz de accesibilidad cuando se ejecuta el script. Un cambio de color por sí solo aporta poca información sobre esos comportamientos. [Detalles del estado activo](https://developer.chrome.com/blog/css-wrapped-2026-case-study#four-tier-scrollspy-fallback-strategy)

## La grabación forma parte del código de la demo

Las 30 demostraciones interactivas viven en Git y se sincronizan con CodePen. Cada una incluye un archivo `recording.json` que describe las acciones de la captura. El grabador ejecuta la secuencia en Chrome sin interfaz gráfica y obtiene los fotogramas mediante Chrome DevTools Protocol. El sitio ofrece el vídeo como alternativa para quienes usan un navegador donde la función demostrada todavía carece de soporte. [Flujo de grabación](https://developer.chrome.com/blog/css-wrapped-2026-case-study#automatically-scripted-video-fallbacks)

Guardar la secuencia junto a la demo permite revisar en un mismo cambio el ejemplo y los pasos que lo muestran. Si se modifica un selector o cambia la interacción principal, la revisión puede detectar que también toca actualizar el guion. Regenerar el vídeo conserva el encuadre y la secuencia, lo que facilita comparar versiones cuando cambia el diseño. La grabación comprueba una secuencia en el motor que la ejecuta. La navegación por teclado y el comportamiento en otros motores siguen siendo verificaciones propias del sitio.
