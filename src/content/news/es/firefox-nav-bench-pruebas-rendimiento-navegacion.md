---
translationId: firefox-nav-bench-performance-test-design-20261207
lang: es
slug: firefox-nav-bench-pruebas-rendimiento-navegacion
title: "Mozilla presenta nav-bench: qué aprender al medir recorridos de navegación"
description: "El nuevo benchmark de Firefox ofrece un punto de partida para diseñar pruebas que contemplen navegación, estado compartido y calidad de la medición."
publishedAt: 2026-12-07
sourceName: "Mozilla"
sourceTitle: "A new navigation benchmark for Firefox"
sourceUrl: "https://blog.mozilla.org/performance/2026/12/07/a-new-navigation-benchmark-for-firefox/"
author: "Conquense Dev"
tags: ["frontend", "web-performance", "testing", "browsers"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Mozilla explicó el 7 de diciembre el funcionamiento de nav-bench, un benchmark basado en Raptor que recorre grabaciones de nueve sitios en una sesión. Combina cargas completas y navegaciones mediante clics, y calcula una puntuación a partir de SpeedIndex. El artículo también documenta cómo la propia instrumentación llegó a distorsionar resultados. [Explicación técnica de Mozilla](https://blog.mozilla.org/performance/2026/12/07/a-new-navigation-benchmark-for-firefox/).

Para los equipos frontend, la consecuencia práctica es revisar qué recorrido representa su prueba de rendimiento. Abrir una página desde cero responde una pregunta concreta. Entrar, buscar, consultar un resultado y regresar responde otra. Proponemos tratar ambos escenarios como contratos distintos, con expectativas y datos de prueba explícitos, especialmente cuando una aplicación combina renderizado inicial y navegación gestionada por JavaScript.

Un ejemplo sería una tienda cuyo catálogo carga correctamente, pero cuya vuelta desde una ficha conserva demasiado estado. Una prueba limitada a la primera visita no investigaría ese recorrido. Para estudiarlo, convendría fijar la búsqueda, los productos visitados y el punto de regreso. También habría que decidir si el navegador empieza con almacenamiento vacío o con una sesión preparada.

El diseño debería separar las condiciones que se quieren mantener constantes de aquellas cuya variación interesa observar. Versión del navegador, dimensiones de pantalla, contenido y máquina de ejecución pueden registrarse junto al resultado. Así, cuando aparezca una diferencia, el equipo dispondrá de contexto para decidir si merece investigar un cambio de código o repetir la medición en condiciones comparables.

Nuestra recomendación es conservar resultados por paso aunque exista una puntuación global. Para evaluar una modificación del enrutador, interesa saber qué ocurre al abrir una ruta y al volver a ella. Un agregado facilita detectar tendencias, pero el diagnóstico necesita relacionar cada observación con una acción. El presupuesto de rendimiento debería expresar qué experiencia concreta se pretende proteger.

También proponemos auditar el trabajo del propio test. Capturas, preparación de datos y recopilación de registros deben tener límites claros respecto a la ventana medida. Una comprobación útil consiste en comparar ejecuciones con distinta instrumentación y observar si cambia la conclusión. Esa comparación no sustituye al perfilado; ayuda a formular mejor la hipótesis que se quiere comprobar.

Para interpretar resultados de laboratorio, conviene dejar escrita su cobertura. ¿Se está evaluando una conexión ya disponible? ¿Existe caché? ¿La respuesta del servidor está grabada? Esas decisiones son legítimas, pero delimitan el experimento. Antes de trasladar una mejora a una promesa para usuarios, proponemos contrastarla con mediciones del producto en condiciones representativas.

La aplicación más accesible para un proyecto pequeño sería añadir un único recorrido importante a sus comprobaciones actuales. Por ejemplo: portada, búsqueda, detalle y regreso. Después, registrar las condiciones, repetir suficientes ejecuciones para conocer la variación y guardar una traza cuando haya una diferencia relevante. El valor está en poder explicar el resultado y utilizarlo para una decisión de ingeniería.
