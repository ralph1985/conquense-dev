---
translationId: web-vitals-cls-p90-publisher-audit-20261214
lang: es
slug: core-web-vitals-percentil-90-regresiones-cls
title: "Un medio digital detecta con el percentil 90 un fallo invisible en su informe de rendimiento"
description: "Una auditoría de tráfico móvil muestra cómo el P90 y la proporción de visitas afectadas ayudan a detectar saltos de contenido que el P75 deja fuera."
publishedAt: 2026-12-14
sourceName: "Web Performance Calendar"
sourceTitle: "P75 is for Google, P90 is for the product"
sourceUrl: "https://calendar.perfplanet.com/2026/p75-is-for-google-p90-is-for-the-product/"
author: "Joan Leon"
tags: ["frontend", "rendimiento-web", "core-web-vitals"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Durante ocho días, una ventana emergente de un proveedor externo desplazó el contenido de un medio digital cuando aparecía en móviles. Entre el 15 % y el 21 % de las páginas vistas quedaron en la categoría de mala estabilidad visual. El informe habitual siguió mostrando un resultado favorable. En una auditoría publicada el 14 de diciembre, el consultor Joan Leon reconstruyó el incidente con mediciones de usuarios reales. El percentil 75 de Cumulative Layout Shift (CLS) osciló entre 0,02 y 0,07, mientras que el percentil 90 rondó 0,75. La identidad del medio se mantuvo reservada y algunas cifras se redondearon. [Auditoría en Web Performance Calendar](https://calendar.perfplanet.com/2026/p75-is-for-google-p90-is-for-the-product/)

CLS resume la inestabilidad visual a partir de la peor ráfaga de desplazamientos inesperados del contenido. Google usa el percentil 75 para evaluar las Core Web Vitals y considera bueno un CLS de 0,1 o inferior. Si las mediciones se ordenan de menor a mayor, el P75 sitúa el corte alrededor de tres cuartas partes de las observaciones. Una regresión concentrada en menos de una cuarta parte de las cargas puede dejar ese corte en verde. El P90 sitúa el corte más arriba en la distribución y puede registrar el deterioro. La proporción de cargas que supera un umbral añade un dato distinto que ayuda a estimar el alcance. [Definición de CLS y sus umbrales](https://web.dev/articles/cls)

Los histogramas públicos del Chrome UX Report (CrUX) permiten aproximar la categoría del P90. Si las proporciones de cargas buenas y de cargas que necesitan mejorar suman claramente menos del 90 %, ese percentil cae en la categoría mala. Con tres intervalos solo se puede estimar la categoría. Cerca del corte, la aproximación es menos fiable. Además, una ventana móvil de 28 días puede diluir un incidente de ocho días. Con telemetría propia es posible calcular el percentil sobre las observaciones de un día y filtrar por sección o dispositivo, siempre que el segmento tenga suficiente tráfico. [Histograma y ejemplo de cálculo](https://calendar.perfplanet.com/2026/p75-is-for-google-p90-is-for-the-product/)

La auditoría también mostró el coste operativo de mirar más arriba en la distribución. Para la métrica de carga LCP, una regla de un solo día habría abierto cinco alertas que el autor no pudo asociar a un incidente conocido. Al exigir dos días consecutivos, habrían quedado dos. Con esa misma regla de persistencia, la ventana emergente habría generado una alerta de CLS al segundo día. La comparación ayuda a decidir qué mide cada panel. El P75 conserva una referencia común. Un P90 por segmento, leído junto al tamaño de la muestra y a la proporción afectada, permite investigar regresiones localizadas que merecen atención del equipo de frontend. [Resultados y reglas de alerta de la auditoría](https://calendar.perfplanet.com/2026/p75-is-for-google-p90-is-for-the-product/)
