---
translationId: nextjs-field-performance-client-boundaries-20261231
lang: es
slug: nextjs-rendimiento-real-hidratacion
title: "Next.js en móviles reales: cuánto trabajo deja la página al navegador"
description: "Un análisis de CrUX y HTTP Archive relaciona el uso de Server Components con mejores métricas móviles y explica cómo interpretar esa asociación."
publishedAt: 2026-12-31
sourceName: "Web Performance Calendar"
sourceTitle: "Next.js: fast on paper, slow in the field"
sourceUrl: "https://calendar.perfplanet.com/2026/next-js-fast-on-paper-slow-in-the-field/"
author: "Estela Franco"
tags: ["nextjs", "react", "rendimiento-web", "core-web-vitals"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

El 35 % de los sitios con Next.js analizados por Estela Franco obtuvo buenos resultados en los tres Core Web Vitals en móvil, frente al 53 % del conjunto de sitios. Entre los 100.000 sitios con más tráfico de la muestra, las cifras fueron del 24 % y el 42 %, respectivamente. La mayor diferencia en ese grupo apareció en Interaction to Next Paint (INP), que mide cuánto tarda en verse la respuesta a una interacción. El análisis, publicado el 31 de diciembre en Web Performance Calendar, cruza datos de uso real del Chrome UX Report (CrUX) con el rastreo de HTTP Archive. [Análisis de Estela Franco](https://calendar.perfplanet.com/2026/next-js-fast-on-paper-slow-in-the-field/)

Una página puede mostrar el contenido principal y tardar todavía en responder al primer toque. Durante la hidratación, React prepara los componentes cliente para gestionar interacciones sobre el HTML que ya se muestra. Ese trabajo comparte el hilo principal con las tareas que procesan el toque y actualizan la pantalla. En el App Router, la directiva `"use client"` define un punto de entrada para el código cliente y alcanza los módulos que importa. En una ficha de producto, por ejemplo, el botón de compra puede requerir código cliente mientras que la descripción y las especificaciones pueden quedarse en componentes de servidor. Así, la frontera de código sigue la función de la interfaz.

Para observar esa frontera, Franco cargó las portadas con Chrome sin interfaz gráfica y clasificó los elementos de React según si procedían de Server Components. Entre los sitios que enviaban contenido en el HTML inicial, el 52 % de aquellos con al menos una cuarta parte de los elementos analizados procedentes del servidor consiguió un buen INP, frente al 35 % de los que quedaban por debajo de ese corte. La proporción también se asoció con un mejor Largest Contentful Paint (LCP), que mide cuándo aparece el elemento de contenido de mayor tamaño en pantalla. El 25 % sirve como corte estadístico del análisis. La medición de componentes se hizo en la portada, mientras que CrUX agrega visitas de todo el origen, y la mezcla de sitios de contenido y aplicaciones interactivas puede influir en el resultado. [Método y resultados](https://calendar.perfplanet.com/2026/next-js-fast-on-paper-slow-in-the-field/#data-and-methods)

La aplicación práctica empieza en una ruta concreta. Una traza durante el primer uso de un buscador o un selector permite ver si la interacción coincide con la evaluación de JavaScript o con una actualización costosa de la interfaz. Comparar la misma ruta antes y después de mover una parte del contenido al servidor ayuda a aislar el efecto del cambio. Las mediciones de usuarios reales, segmentadas por página cuando haya suficiente tráfico, muestran si esa mejora llega a los visitantes. El tipo de dispositivo también importa. En una prueba de Franco con el mismo sitio y la misma red wifi, el LCP fue de 2,8 segundos en un portátil con CPU ralentizada y de 6,3 segundos en un teléfono. Ese caso muestra cuánto puede cambiar el diagnóstico al medir en el dispositivo donde ocurre la interacción. [Prueba en un móvil real](https://calendar.perfplanet.com/2026/next-js-fast-on-paper-slow-in-the-field/)
