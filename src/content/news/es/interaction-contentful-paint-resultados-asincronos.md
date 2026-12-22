---
translationId: interaction-contentful-paint-async-ui-20261220
lang: es
slug: interaction-contentful-paint-resultados-asincronos
title: "InteractionContentfulPaint mide cuándo aparecen los resultados de una interacción"
description: "Una API de Chromium atribuye cambios visibles a la interacción que los originó y permite estudiar flujos asíncronos aunque la URL permanezca intacta."
publishedAt: 2026-12-20
sourceName: "Web Performance Calendar"
sourceTitle: "InteractionContentfulPaint – the powerful new performance API that may have escaped your notice this year"
sourceUrl: "https://calendar.perfplanet.com/2026/interaction-contentful-paint/"
author: "Redacción Conquense Dev"
tags: ["rendimiento-web", "apis-web", "javascript", "chromium"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Un clic en «Cargar más» puede activar un indicador casi al instante y dejar al usuario esperando a que aparezcan los resultados. Esas dos esperas describen problemas distintos. Interaction to Next Paint (INP) se basa en el tiempo hasta el siguiente pintado después de la interacción. Para saber cuándo aparece el contenido que motivó el clic, hace falta observar lo que sucede después. Barry Pollard dedica su artículo del 20 de diciembre en Web Performance Calendar a `InteractionContentfulPaint`, una API que atribuye pintados de contenido a la interacción que los desencadenó, incluso si la aplicación permanece en la misma URL. [Artículo de Barry Pollard](https://calendar.perfplanet.com/2026/interaction-contentful-paint/)

## Atribuir el pintado a la interacción

Una aplicación puede iniciar una petición de red desde un manejador de eventos, actualizar el DOM al recibir la respuesta y cargar imágenes después. Entre esos pasos, la página puede redibujarse por una animación o por trabajo que empezó antes del clic. La implementación de Chromium rastrea el origen de las operaciones asíncronas para asociar los cambios de contenido con la interacción correspondiente. La entrada expone un `interactionId` y el detalle del mayor pintado de contenido atribuido a esa interacción. Una aplicación puede recoger las entradas con `PerformanceObserver`. [Análisis de la atribución](https://calendar.perfplanet.com/2026/interaction-contentful-paint/) · [Referencia de MDN](https://developer.mozilla.org/en-US/docs/Web/API/InteractionContentfulPaint)

La atribución también importa cuando sí cambia la URL. Un candidato relevante para el Largest Contentful Paint de una navegación interna puede aparecer antes de que el router actualice la dirección. Si la instrumentación agrupa exclusivamente por `navigationId`, ese candidato puede quedar asociado a la navegación anterior. MDN recomienda usar el identificador de interacción para vincular los pintados a la navegación que los originó. Para comprobar la integración se puede reproducir un flujo que modifique el contenido antes de actualizar la URL y comprobar si la medición conserva ese candidato. [Documentación de MDN sobre los identificadores](https://developer.mozilla.org/en-US/docs/Web/API/InteractionContentfulPaint#using_navigationid_and_interactionid)

## Qué puede medir un equipo de producto

Para estudiar «Cargar más», un equipo podría comparar la latencia de respuesta inicial con el tiempo hasta el pintado de un resultado visible. Si el primer intervalo empeora, una traza puede ayudar a localizar trabajo que bloquea el hilo principal. Si el segundo crece mientras el primero se mantiene estable, merece examinar qué ocurre entre la petición y la aparición de los resultados. Los dos intervalos orientan la investigación, y la traza permite comprobar la causa.

La API tiene soporte limitado a navegadores basados en Chromium y actualmente emite entradas a medida que crece el tamaño del contenido pintado. Una actualización posterior de menor tamaño puede quedar fuera de la serie. Para usar estos datos en producción conviene registrar la cobertura del navegador y precisar qué resultado representa cada medición. La interfaz sirve para construir métricas de una interacción concreta y complementar el seguimiento de INP. [Límites de la API](https://calendar.perfplanet.com/2026/interaction-contentful-paint/) · [Compatibilidad en MDN](https://developer.mozilla.org/en-US/docs/Web/API/InteractionContentfulPaint#browser_compatibility)
