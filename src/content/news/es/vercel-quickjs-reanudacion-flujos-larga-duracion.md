---
translationId: vercel-quickjs-workflow-snapshots-20261217
lang: es
slug: vercel-quickjs-reanudacion-flujos-larga-duracion
title: "Vercel guarda el estado de QuickJS para reanudar flujos de larga duración"
description: "Workflow SDK restaura el estado del motor JavaScript y reproduce los eventos posteriores, con un coste de reanudación que depende de un tramo más corto."
publishedAt: 2026-12-17
sourceName: "Vercel"
sourceTitle: "Workflow SDK now supports unlimited events per run"
sourceUrl: "https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run"
author: "Nathan Rajlich"
tags: ["javascript", "quickjs", "sistemas", "rendimiento"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Vercel anunció el 17 de diciembre que las ejecuciones de Workflow SDK que usan QuickJS con capturas de estado quedan exentas del límite predeterminado de 25.000 eventos por ejecución en su plataforma. El cambio se dirige a procesos que se suspenden y reanudan con frecuencia durante periodos largos, como una conversación que avanza un mensaje por turno o un flujo que consulta periódicamente a un servicio. En esos casos, el tiempo de recuperación puede aumentar aunque cada operación nueva siga haciendo la misma cantidad de trabajo. [Anuncio de Vercel](https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run).

El motor predeterminado, `node:vm`, reconstruye el estado volviendo a ejecutar el flujo desde el principio y reproduciendo su registro de eventos. Si el proceso se reanuda después de cada evento, la primera recuperación tiene un evento que reproducir, la segunda tiene dos y así sucesivamente. Por eso el coste acumulado de reproducción crece de forma cuadrática en ese patrón. Con QuickJS, el SDK puede guardar la memoria de la máquina virtual al suspender el flujo y restaurarla más tarde. La reanudación solo tiene que procesar los eventos posteriores a la última captura. [Documentación del motor QuickJS](https://workflow-sdk.dev/docs/advanced/quickjs-runtime).

Vercel sitúa el umbral inicial en 1.000 eventos con la configuración predeterminada. Su comparación ilustrativa muestra 654 milisegundos para una reanudación con `node:vm` a los 24.999 eventos, frente a 78 milisegundos con QuickJS en ese punto. A los 999 eventos, antes del umbral, la misma gráfica da 48 y 111 milisegundos, respectivamente. Las cifras muestran por qué tiene sentido observar la latencia tanto antes de que haya una captura disponible como después de restaurarla. [Comparación publicada por Vercel](https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run).

La elección del motor se fija al arrancar cada ejecución. Cambiar la configuración afecta a los flujos nuevos, mientras los que ya están en curso conservan su motor. La exención requiere `workflow` 5.2.3 o posterior y elegir el motor desde `start()` requiere la versión 5.9.0 o posterior. El cambio afecta al código que orquesta el flujo. Las funciones que implementan los pasos siguen ejecutándose con acceso a Node.js, y algunas variables globales que el código de orquestación podía usar en Node.js faltan en QuickJS. [Requisitos y compatibilidad](https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run), [documentación del motor](https://workflow-sdk.dev/docs/advanced/quickjs-runtime).

Para un equipo que opera flujos persistentes, la unidad de análisis es la ejecución completa. Un proceso breve que termina en pocos pasos y una sesión que acumula miles de reanudaciones pueden tener perfiles de coste muy distintos aunque ambos estén escritos en JavaScript. Medir el tiempo de reanudación por tamaño del historial y comprobar que el estado se restaura correctamente tras una pausa permite evaluar el efecto del cambio con las cargas reales de la aplicación.
