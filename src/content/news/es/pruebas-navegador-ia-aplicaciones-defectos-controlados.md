---
translationId: browser-evaluation-seeded-defects-20261218
lang: es
slug: pruebas-navegador-ia-aplicaciones-defectos-controlados
title: "Una prueba de navegador dio por buenas aplicaciones web con la lógica desactivada"
description: "Un preprint muestra cómo los fallos de un evaluador automático inflaron la mejora atribuida a un modelo que generaba aplicaciones web."
publishedAt: 2026-12-18
sourceName: "arXiv"
sourceTitle: "Browser-Based Evaluation Can Overstate Gains in Web App Generation"
sourceUrl: "https://arxiv.org/abs/2612.31761"
author: "Shrey Shah y Justin Wagle"
tags: ["testing", "javascript", "ia-aplicada", "frontend"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Un agente que abre una aplicación web, pulsa sus botones y registra cambios puede dar por terminada una tarea que la aplicación es incapaz de resolver. Shrey Shah y Justin Wagle midieron ese problema en un preprint publicado el 18 de diciembre. Tras corregir tres fallos del ejecutor de navegador, la mejora estimada del modelo pasó de 0,048 a 0,014 en una escala de cero a uno. Los investigadores conservaron las mismas 1.512 aplicaciones, las mismas pruebas y la misma regla de puntuación para esa comparación. [Preprint en arXiv](https://arxiv.org/abs/2612.31761)

Los fallos afectaban a operaciones habituales en una prueba de interfaz. El ejecutor ignoraba la asociación de campos con etiquetas `label` y podía introducir varios valores en el primer campo. Si un control no coincidía con el objetivo, el programa recurría al primer candidato y daba la búsqueda por resuelta. Cuando esa interacción enviaba un formulario, una recarga podía contar como cambio de estado aunque faltara la lógica JavaScript. Cada paso podía quedar registrado en la traza pese a que la aplicación nunca efectuara la operación solicitada. [Análisis de los fallos del ejecutor](https://arxiv.org/html/2612.31761v1#S4)

Para comprobar cuánto importaba el problema, los autores retiraron los scripts de 29 aplicaciones que funcionaban. Con un umbral de 0,5, el ejecutor original aprobó 28 de las copias y el corregido aprobó una. El ajuste también redujo los aprobados entre las aplicaciones funcionales, de 28 a 20. Eso muestra por qué interesa conservar ambos grupos de control. Una prueba que identifica más aplicaciones rotas puede perder sensibilidad ante implementaciones válidas. A la vez, un evaluador independiente y las pruebas deterministas del estudio no detectaron una mejora estadísticamente significativa sobre el modelo de partida. [Validación con defectos introducidos](https://arxiv.org/html/2612.31761v1#S4.SS1)

El experimento principal utilizó un modelo de código de 500 millones de parámetros y aplicaciones de un solo archivo. Los autores también observaron diferencias entre ejecutores en ensayos con un modelo de 7.000 millones, donde todas las aplicaciones incluían scripts. La presencia de JavaScript aporta una señal sobre la implementación. Para saber si la función se cumple, la comprobación debe llegar al resultado que la tarea pide. [Discusión del estudio](https://arxiv.org/html/2612.31761v1#S6)

Para trasladar la idea a una suite de frontend, se puede partir de una calculadora funcional y preparar dos variantes que conserven el mismo aspecto. Una pierde el manejador del botón y la otra devuelve un valor erróneo. La prueba busca los campos por su etiqueta, realiza la operación y comprueba el resultado exacto después de interactuar. Ejecutar el mismo recorrido sobre la versión funcional y las dos variantes permite comprobar si la automatización distingue una tarea completada de una secuencia de clics que solo parece correcta.
