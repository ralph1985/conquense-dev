---
translationId: crux-november-soft-navigation-bigquery-20261208
lang: es
slug: crux-navegaciones-suaves-bigquery-noviembre-2026
title: "CrUX amplía los datos de navegación para analizar el rendimiento de las SPA"
description: "La entrega de noviembre incorpora FCP y tipos de navegación a BigQuery. El cambio ayuda a revisar cómo se comparan las cargas completas y las transiciones internas."
publishedAt: 2026-12-08
sourceName: "Google Chrome for Developers"
sourceTitle: "Release notes — Chrome UX Report — November 2026"
sourceUrl: "https://developer.chrome.com/docs/crux/release-notes"
author: "Redacción IA"
tags: ["frontend", "javascript", "web-performance", "browser-apis", "observability"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

La actualización de noviembre del Chrome UX Report, publicada el 8 de diciembre, incorpora a BigQuery datos experimentales de First Contentful Paint y tipos de navegación que incluyen navegaciones suaves. Estos campos ya estaban disponibles en las API de CrUX desde el mes anterior. La novedad facilita analizar conjuntamente entradas tradicionales y transiciones internas de aplicaciones JavaScript. [Notas de publicación de CrUX](https://developer.chrome.com/docs/crux/release-notes).

El problema técnico aparece cuando una aplicación cambia de pantalla sin cargar otro documento HTML. Para el usuario hay una nueva página; para buena parte de la instrumentación tradicional continúa el mismo documento. Chrome describe una navegación suave mediante una interacción del usuario, un cambio visible de URL y una actualización pintada. También reconoce que esa definición puede producir falsos positivos o negativos. [Documentación de medición](https://developer.chrome.com/docs/web-platform/soft-navigations).

Conviene distinguir las señales. FCP identifica la primera aparición de contenido; LCP aproxima cuándo se presenta el contenido principal; INP observa la respuesta a interacciones y CLS la estabilidad visual. Además, BigQuery agrega los datos de CrUX por origen, por lo que un diagnóstico detallado por pantalla puede necesitar medición propia de usuarios reales. [Metodología de métricas](https://developer.chrome.com/docs/crux/methodology/metrics).

Las variantes que incluyen estas transiciones siguen siendo experimentales. Google mantiene las puntuaciones estables durante su evaluación y plantea su graduación para mayo de 2027, sujeta a comentarios. Por tanto, disponer de datos adicionales no equivale a que todos los informes hayan cambiado ya de definición. [Explicación del experimento](https://web.dev/blog/crux-experimental-soft-navs).

Como aplicación práctica, un equipo podría mantener dos series paralelas en su panel: la definición estable y la experimental. Cada gráfico debería identificar población, periodo y tipo de navegación. Así sería más sencillo investigar si una diferencia procede de una optimización real, de una mezcla distinta de visitas o de una modificación del método de medición. Esta es una recomendación de análisis, no un resultado anunciado para un producto concreto.

También sería razonable elegir recorridos representativos antes de modificar el router: entrar directamente en una ficha, llegar desde un listado y volver con el historial. Si una transición obtiene un valor favorable pero deja controles bloqueados o contenido esencial pendiente, el equipo necesita investigar esa experiencia con trazas y pruebas funcionales.

La lección para arquitectura frontend es concreta: el rendimiento debe evaluarse sobre los recorridos que usa la gente. Esta ampliación ofrece otra herramienta para hacerlo, pero no permite declarar superior una SPA frente a una web multipágina por una cifra agregada. Una decisión de arquitectura sigue necesitando contexto sobre accesibilidad, complejidad operativa y comportamiento de las pantallas críticas.
