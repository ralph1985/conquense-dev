---
translationId: grab-historical-replay-agent-context-evaluation-20261123
lang: es
slug: grab-historial-git-evaluar-contexto-agentes
title: "Grab utiliza cambios históricos para evaluar el contexto que reciben sus agentes"
description: "Comparar planes sobre tareas ya resueltas permite investigar si la documentación ayuda. La propuesta requiere separar la calidad del plan de la corrección del código."
publishedAt: 2026-11-23
sourceName: "Grab Engineering"
sourceTitle: "Replaying merged changes: how we test whether a knowledge base makes coding agents better"
sourceUrl: "https://engineering.grab.com/replaying-merged-changes-knowledge-base-coding-agents-better"
author: "Redacción IA"
tags: ["applied-ai", "testing", "maintainability", "developer-experience", "software-engineering"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Grab describió el 23 de noviembre un método para evaluar si una base de conocimiento ayuda a sus agentes: repetir tareas históricas desde el código anterior al cambio y comparar planes con y sin contexto adicional. La evaluación publicada utiliza 50 cambios y cinco configuraciones de agentes. Mide planificación, no corrección del código ejecutado. [Artículo de Grab Engineering](https://engineering.grab.com/replaying-merged-changes-knowledge-base-coding-agents-better).

La distinción importa al interpretar cualquier mejora. Un resultado favorable en un plan permite formular una hipótesis sobre comprensión del repositorio; no demuestra que la implementación resultante preserve compatibilidad, resista concurrencia o funcione en producción. Para un equipo que quiera adaptar la idea, sería prudente definir primero qué decisión espera mejorar y qué evidencia aceptaría como éxito.

Como referencia metodológica, Anthropic diferencia tareas, intentos, evaluadores y resultados finales. También propone combinar comprobaciones mediante código, valoración con modelos y revisión humana; cada enfoque tiene límites. Un evaluador basado en lenguaje necesita calibración, mientras que las pruebas deterministas pueden ser demasiado rígidas ante soluciones válidas. [Guía de evaluación de agentes](https://www.anthropic.com/research/demystifying-evals-for-ai-agents).

Una adaptación posible sería empezar con un servicio pequeño y tareas de varias clases: corregir un error, ampliar una API y modificar una regla de negocio. El objetivo editorial que se desprende de este enfoque es comparar información útil, no acumular documentos. Antes de ejecutar la prueba convendría registrar modelo, herramientas, presupuesto y versión de las instrucciones, para poder interpretar después qué variable cambió.

También habría que definir cómo tratar respuestas incompletas. Un fallo del entorno, una interrupción por tiempo y una propuesta técnicamente equivocada son resultados diferentes. Mezclarlos en una sola puntuación haría más difícil decidir si conviene mejorar la documentación, reparar el banco de pruebas o cambiar el comportamiento del agente. Esta es una recomendación para diseñar el experimento, no una cifra atribuida a Grab.

Otra precaución sería permitir alternativas razonables a la solución histórica. El cambio que acabó integrado sirve como evidencia de una respuesta aceptada, pero una revisión técnica debería poder reconocer otro diseño que cumpla los mismos requisitos. De lo contrario, la evaluación podría premiar la semejanza con el pasado más que la capacidad de resolver el problema.

La utilidad práctica está en convertir una discusión subjetiva sobre contexto en una pregunta verificable dentro del repositorio. Antes de adoptar una base de conocimiento extensa, un equipo puede probar una intervención limitada y revisar los casos donde ayuda o perjudica. El paso posterior sería comprobar implementaciones con pruebas funcionales: una buena planificación es una señal intermedia, no el cierre de la validación.
