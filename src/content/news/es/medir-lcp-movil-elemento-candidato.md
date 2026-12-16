---
translationId: mobile-lcp-candidate-attribution-20261212
lang: es
slug: medir-lcp-movil-elemento-candidato
title: "Medir el LCP móvil exige identificar qué elemento marca cada visita"
description: "Un análisis de pruebas sintéticas explica por qué un aviso, un bloque de texto o la imagen principal pueden determinar el LCP de una misma página."
publishedAt: 2026-12-12
sourceName: "Web Performance Calendar"
sourceTitle: "Why is mobile LCP so hard to measure? And what can you do about it?"
sourceUrl: "https://calendar.perfplanet.com/2026/why-is-mobile-lcp-so-hard-to-measure/"
author: "Tammy Everts"
tags: ["rendimiento-web", "frontend", "core-web-vitals", "testing"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Una página de comercio electrónico puede registrar como Largest Contentful Paint (LCP) la imagen de un producto en un móvil y un aviso de consentimiento en otro. Tammy Everts analiza esta variación en Web Performance Calendar a partir de pruebas sintéticas de comercios estadounidenses. Su repaso sitúa en el 67,4 % la proporción de orígenes móviles con un LCP bueno en los datos de noviembre de 2026, frente al 79,9 % en escritorio. El umbral es de 2,5 segundos o menos en el percentil 75 para cada grupo. Para investigar un resultado concreto, hace falta saber qué elemento produjo la medición. [Análisis de Tammy Everts](https://calendar.perfplanet.com/2026/why-is-mobile-lcp-so-hard-to-measure/)

### El candidato depende de la visita

El LCP registra cuándo se pinta el elemento elegible de mayor tamaño en el área visible. En una ficha de producto, una pantalla baja puede dejar la foto por debajo del primer pliegue y hacer que el título sea el elemento medido. Un aviso tardío puede ocupar suficiente espacio para determinar el LCP en otra visita. El momento de la primera interacción también influye, porque el navegador deja de registrar candidatos cuando el usuario empieza a interactuar. Un único resultado de laboratorio reproduce una combinación de pantalla, estado de página y comportamiento. [Cómo se elige el elemento LCP](https://calendar.perfplanet.com/2026/why-is-mobile-lcp-so-hard-to-measure/)

Para diagnosticar una regresión, un equipo puede agrupar sus mediciones de usuarios reales por plantilla e identificar qué componente produjo el LCP, usando etiquetas estables como «foto de producto» o «aviso de consentimiento». Supongamos que el percentil 75 empeora justo después de un cambio en el formulario de consentimiento. Comparar visitas equivalentes con el aviso visible y sin él ayuda a comprobar si ha cambiado el candidato. Si las visitas cuyo candidato sigue siendo la foto también empeoran, esa cohorte permite investigar su propio retraso. El informe de campo sirve para elegir qué estados reproducir en el laboratorio. [Diagnóstico de rendimiento en campo](https://web.dev/articles/debug-performance-in-the-field)

### Del elemento al tramo que tarda

Cuando el candidato es una imagen con un recurso asociado, el tiempo hasta el LCP puede dividirse en la espera hasta el primer byte del documento, el retraso hasta iniciar la descarga, la duración de la descarga y la espera hasta pintar el elemento. La traza puede mostrar, por ejemplo, que la foto ya está en caché y que su presentación sigue pendiente de que JavaScript actualice la interfaz. Ese resultado dirige la investigación hacia el renderizado. Si el tramo largo es la espera hasta iniciar la descarga, la pregunta pasa a ser cuándo descubre el navegador la URL. Medir el candidato y el tramo dominante permite probar un cambio sobre la visita que realmente lo necesita. [Guía de optimización de LCP de web.dev](https://web.dev/articles/optimize-lcp)
