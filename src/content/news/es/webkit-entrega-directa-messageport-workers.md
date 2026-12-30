---
translationId: webkit-messageport-direct-delivery-20261229
lang: es
slug: webkit-entrega-directa-messageport-workers
title: "WebKit evita que el hilo principal retrase los mensajes entre workers"
description: "Un cambio en MessagePort permite la entrega directa dentro de un mismo proceso y mejora la latencia en pruebas de WPE WebKit con el hilo principal ocupado."
publishedAt: 2026-12-29
sourceName: "Igalia WebKit Team"
sourceTitle: "WebKit Igalia Periodical #92"
sourceUrl: "https://blogs.igalia.com/webkit/blog/2026/wip-92/"
author: "Igalia WebKit Team"
tags: ["webkit", "javascript", "workers", "rendimiento-web"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

WebKit ha cambiado cómo entrega los mensajes de `MessagePort` entre workers o worklets que se ejecutan en el mismo proceso. Igalia documentó el cambio el 29 de diciembre. Hasta entonces, una tarea larga en el hilo principal podía retrasar una conversación entre dos hilos secundarios. El problema afectaba, por ejemplo, a un `AudioWorklet` que recibía datos de un worker. Corregir ese recorrido interno reduce una fuente de latencia sin cambiar la API que utiliza la aplicación. [Informe de Igalia](https://blogs.igalia.com/webkit/blog/2026/wip-92/)

`MessageChannel` crea dos puertos conectados. Una aplicación puede transferir uno de ellos para comunicar dos contextos. En el recorrido anterior de WebKit, tras transferir un puerto, el envío y la recepción podían pasar por el hilo principal aunque ambos extremos estuvieran en hilos secundarios del mismo proceso. Si ese hilo estaba ocupado, tardaba en tramitar el mensaje. Con la entrega directa, el motor empareja los puertos cuando se produce el primer envío que cumple esas condiciones. Los mensajes siguientes se incorporan a la cola del receptor y el motor despierta su hilo. Cada canal protege sus propias colas. [Cambio en WebKit](https://github.com/WebKit/WebKit/commit/032ca0915515e522d6b41e20d29f0c63f56a652e)

El orden de entrega merece tanta atención como la velocidad. Al activar el recorrido directo, el receptor recoge primero los mensajes pendientes del recorrido anterior. Si un puerto vuelve a transferirse, WebKit deshace el emparejamiento y devuelve los mensajes en cola al mecanismo general por delante de envíos posteriores. Así, una prueba de regresión puede comprobar que la secuencia se conserva incluso cuando el motor cambia la forma de entregar los mensajes mientras el canal sigue en uso. El parche incluye una prueba específica para esa transferencia. [Pruebas del cambio](https://github.com/WebKit/WebKit/commit/032ca0915515e522d6b41e20d29f0c63f56a652e)

En una compilación de producción de WPE WebKit, la mediana de 1.000 intercambios de ida y vuelta entre dos workers pasó de 70,5 a 14 milisegundos. La misma prueba, con el hilo principal ocupado durante 20 de cada 25 milisegundos, pasó de 373 a 13 milisegundos. Son mediciones del recorrido de mensajes en ese entorno. Para saber cuánto gana una aplicación concreta, también habría que medir el trabajo que hace cada extremo y el tamaño y la frecuencia de los mensajes. [Mediciones de WebKit](https://github.com/WebKit/WebKit/commit/032ca0915515e522d6b41e20d29f0c63f56a652e)

El caso ofrece un criterio para probar aplicaciones que dependen de la coordinación entre hilos. Una prueba puede enviar mensajes numerados mientras la interfaz ejecuta una tarea costosa, registrar cuánto tarda cada respuesta y comprobar el orden tras transferir un puerto. También conviene distinguir el retraso de entrega del tiempo que tarda el receptor en procesar cada mensaje. Probar ambos escenarios, con el hilo principal libre y bajo carga, ayuda a reconocer si el problema está en el trabajo de la aplicación o en una dependencia del navegador que una medición en reposo dejaría oculta.
