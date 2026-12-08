---
translationId: typescript-71-rc-native-resource-lifetimes-20261204
lang: es
slug: typescript-71-rc-recursos-nativos-herramientas
title: "TypeScript 7.1 RC: integrar el compilador también exige gestionar sus recursos"
description: "La nueva API del compilador introduce una obligación relevante para herramientas persistentes: liberar explícitamente los recursos que cruzan JavaScript y Go."
publishedAt: 2026-12-04
sourceName: "Microsoft TypeScript Blog"
sourceTitle: "Announcing TypeScript 7.1 RC"
sourceUrl: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/"
author: "Conquense Dev"
tags: ["typescript", "javascript", "web-tooling", "maintainability", "testing"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Microsoft publicó el 4 de diciembre la candidata de lanzamiento de TypeScript 7.1. Para quienes integran el compilador en herramientas, una novedad merece atención: su API ofrece entradas síncronas y asíncronas, y los objetos API y Program requieren liberación explícita. El equipo advierte de que confiar únicamente en el recolector de JavaScript puede dejar memoria retenida en Go. Es una condición de integración relevante para procesos persistentes. [Anuncio de TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/).

La consecuencia práctica es revisar quién crea cada recurso, cuánto tiempo debe vivir y quién lo cierra. En una herramienta hipotética que analiza archivos al guardar, convendría distinguir la sesión general de los recursos asociados a cada análisis. Esta es una recomendación de diseño: evita que la responsabilidad de liberar memoria quede repartida entre callbacks, cachés y controladores de errores sin un propietario reconocible.

JavaScript dispone de un mecanismo para expresar esa responsabilidad. Una declaración `using` vincula la liberación al ámbito que contiene la variable. Al abandonarlo, también mediante una excepción o un retorno anticipado, se ejecuta la limpieza. Si existen varios recursos, se liberan en orden inverso al de adquisición. La documentación de TypeScript explica este comportamiento y su relación con la gestión explícita de recursos. [Documentación de TypeScript 5.2](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html).

El protocolo tiene límites concretos. `Symbol.dispose` identifica el método de limpieza síncrona; su valor de retorno no sirve para esperar una operación asíncrona. Cuando la liberación necesita esperar, existe `await using`, que utiliza el protocolo correspondiente y aguarda al salir del ámbito. Por tanto, elegir la sintaxis debería responder al contrato del recurso, no simplemente a que la función que lo utiliza sea asíncrona. [Symbol.dispose](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/dispose) y [await using](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/await_using).

Para evaluar una migración, proponemos una prueba pequeña pero representativa: analizar repetidamente el mismo proyecto, introducir un error y comprobar la recuperación tras corregirlo. Después, repetir el recorrido incluyendo salidas anticipadas. El objetivo sería observar tanto los diagnósticos como el consumo de memoria del proceso completo. Una compilación correcta aislada no responde a la pregunta de qué ocurre después de cientos de operaciones.

También convendría comprobar que ninguna tarea pendiente conserva un recurso después de cerrar su ámbito. La revisión debería señalar las transferencias de propiedad y justificar cualquier recurso compartido. Estas comprobaciones son una propuesta editorial de validación, no resultados medidos sobre esta versión. La lección para el ecosistema de herramientas es concreta: al integrar componentes nativos, el contrato de mantenimiento incluye la duración de los recursos, además de los tipos y los resultados del análisis.
