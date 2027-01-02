---
translationId: fullstackarena-browser-agents-dynamic-state-20261230
lang: es
slug: fullstackarena-agentes-navegador-estado-cambiante
title: "FullStackArena mide qué ocurre cuando la web cambia mientras un agente decide"
description: "Un banco de pruebas con 781 tareas mide si los agentes pueden completar flujos web cuando el estado del servidor sigue cambiando."
publishedAt: 2026-12-30
sourceName: "arXiv"
sourceTitle: "FullStackArena: Evaluating Browser Agents in Dynamic and Temporally Evolving Full-Stack Environments"
sourceUrl: "https://arxiv.org/abs/2612.49404"
author: "Jiaheng Lu et al."
tags: ["agentes-ia", "testing", "navegadores", "evaluacion"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Una subasta puede cerrarse mientras un agente de navegador decide dónde pulsar. Si la prueba usa una página estática, el agente puede acertar el selector y obtener una buena puntuación aunque en la aplicación real hubiera llegado tarde. FullStackArena, presentado en una prepublicación del 30 de diciembre, incorpora ese intervalo a la evaluación. Sus autores construyeron seis aplicaciones web autoalojadas y 781 tareas. Entre los escenarios figuran subastas, mapas y solicitudes de transporte. En todos ellos, el servidor puede actualizar el estado aunque el agente siga deliberando o no toque la página. [Prepublicación en arXiv](https://arxiv.org/abs/2612.49404)

El diseño permite repetir un escenario dinámico bajo las mismas condiciones iniciales. Los sitios tienen su propio backend y generan flujos de datos con un reloj de simulación y semillas asociadas a la tarea. Así, los cambios programados siguen el mismo calendario relativo al inicio de cada prueba. Un agente que tarda más en responder puede encontrarse un estado distinto cuando actúa, aunque ambos hayan empezado con la misma pantalla. Los criterios de evaluación pueden comprobar tanto el efecto de una acción como el momento en que se produjo. En una subasta, por ejemplo, localizar el anuncio adecuado y enviar una puja válida dentro del plazo son requisitos que se pueden verificar por separado. [Diseño y evaluación de las tareas](https://arxiv.org/html/2612.49404v1#S3)

Al combinar los resultados de cuatro modelos en la configuración con esperas sin límite por acción, el éxito global pasó del 16,0 % al 17,7 % al proporcionar automáticamente información temporal. En algunas tareas, el reloj ayudó a decidir cuándo actuar. En otras, los agentes hicieron una espera larga y perdieron el momento oportuno. Los seis participantes que sirvieron de referencia humana completaron el 83,7 % de las tareas. Las cifras corresponden al banco de pruebas y a la configuración de agentes elegida por los autores. Una comparación entre modelos en este entorno también refleja el tiempo que cada uno emplea entre observar y ejecutar. [Resultados experimentales](https://arxiv.org/html/2612.49404v1#S4)

El planteamiento se puede trasladar a una prueba de extremo a extremo. En una aplicación de reservas, por ejemplo, el servidor de pruebas puede retirar una plaza justo después de que aparezca en pantalla. Con un reloj controlado, se puede comprobar que la aplicación revalida la disponibilidad al confirmar, que la interfaz muestra el cambio y que el backend conserva un estado coherente. Si se evalúa un agente, registrar cuándo leyó la disponibilidad y cuándo intentó confirmar permite distinguir una observación caducada de un fallo al interpretar el formulario. Esa distinción orienta el diagnóstico hacia la actualización de datos, la lógica de espera o el componente que ejecuta la acción.
