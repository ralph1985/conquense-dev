---
translationId: react-transition-inp-render-commit-20261213
lang: es
slug: react-transiciones-inp-renderizado-dom
title: "Cuándo mejora el INP una transición de React"
description: "Un experimento con listas filtrables muestra cómo distinguir el coste de renderizado de React del trabajo que bloquea el navegador al actualizar el DOM."
publishedAt: 2026-12-13
sourceName: "Web Performance Calendar"
sourceTitle: "What startTransition can and can’t do for INP"
sourceUrl: "https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/"
author: "Tejas Kumar"
tags: ["react", "javascript", "rendimiento-web"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Una lista que se filtra al escribir puede tardar en responder por dos motivos que requieren cambios distintos. React puede dedicar demasiado tiempo a calcular la vista siguiente, o el navegador puede quedar ocupado mientras se aplican los cambios al documento. Tejas Kumar aisló ambos costes en una prueba publicada en Web Performance Calendar el 13 de diciembre. Con `startTransition`, la mediana de Interaction to Next Paint (INP) bajó de 784 a 24 ms en la lista con renderizado costoso y de 520 a 408 ms en la lista con un DOM grande. [Experimento y resultados](https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/)

La distinción empieza por el estado. Un campo de texto controlado necesita que su valor refleje cada pulsación de inmediato. El estado que decide qué resultados mostrar puede tener otra prioridad. En el experimento, el campo se actualiza de forma urgente y la lista se recalcula dentro de una transición. Así, React puede interrumpir el renderizado de los resultados si llega otra pulsación y reanudar el trabajo con la consulta más reciente. La interfaz puede mostrar durante ese intervalo los resultados de la consulta anterior. [Referencia de `startTransition`](https://react.dev/reference/react/startTransition)

El DOM marca otro límite. Una vez iniciado el *commit*, la fase en que React aplica los cambios al documento, una pulsación nueva puede quedar en cola hasta que termine. Las trazas del experimento mostraron un *commit* de 147 ms al retirar miles de filas en una ejecución instrumentada. Al limitar la lista a 200 filas montadas, la mediana del INP fue de 64 ms incluso con actualizaciones urgentes. Ese límite simulaba el efecto de reducir los elementos presentes mediante paginación o virtualización. [Trazas y prueba con un DOM reducido](https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/)

La prueba se hizo con React 19.3.1, Chrome 158 y una ralentización de CPU de cuatro veces, con 20 ejecuciones por modalidad para las cifras principales. Sus valores sirven para comparar esas configuraciones de laboratorio. En una aplicación real, un equipo puede partir de una interacción lenta observada en producción y reproducirla con una cantidad de datos parecida. Conviene registrar tanto la escritura como el momento en que aparece la lista actualizada, porque el usuario necesita que el campo responda y que los resultados lleguen. [Metodología del experimento](https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/) · [Guía de diagnóstico de INP](https://web.dev/articles/optimize-inp)

Una traza del navegador permite ver cuánto tiempo pasó el evento en cola, cuánto duró su procesamiento y cuándo se presentó el fotograma siguiente. Si la espera coincide con una actualización anterior de miles de nodos, reducir los elementos montados aborda esa causa. Si el coste está en calcular la vista, una transición puede dar prioridad al campo mientras React prepara los resultados. El perfilador de componentes cuenta el trabajo asociado a los *commits*, por lo que la traza también ayuda a detectar renderizados interrumpidos que consumieron CPU. [Diagnóstico por fases](https://web.dev/articles/manually-diagnose-slow-interactions-in-the-lab) · [Análisis de los renderizados interrumpidos](https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/)
