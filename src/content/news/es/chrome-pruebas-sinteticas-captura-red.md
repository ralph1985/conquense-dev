---
translationId: chrome-synthetic-testing-capture-network-20261217
lang: es
slug: chrome-pruebas-sinteticas-captura-red
title: "Chrome simplifica las pruebas de rendimiento con vídeo y control de red"
description: "La captura nativa de pestañas y la emulación de red en los sockets reducen los requisitos de infraestructura de las pruebas sintéticas."
publishedAt: 2026-12-17
sourceName: "Patrick Meenan's Blog"
sourceTitle: "Lab Testing with Chrome - 2026 Was a Good Year!"
sourceUrl: "https://blog.patrickmeenan.com/2026/12/17/lab-testing-with-chrome-2026/"
author: "Patrick Meenan"
tags: ["rendimiento-web", "testing", "chrome"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Patrick Meenan ha documentado cómo dos cambios en Chrome simplifican la infraestructura de las pruebas sintéticas de rendimiento web. El navegador puede grabar una pestaña directamente, incluso en modo sin interfaz, y dispone de una opción para aplicar la emulación de red a nivel de socket. Son mejoras para equipos que automatizan la carga de páginas y necesitan reproducir tanto lo que aparece en pantalla como la forma en que compiten las peticiones bajo una conexión limitada. La combinación reduce la dependencia de escritorios virtuales y de controles de tráfico aplicados a toda la máquina. [Patrick Meenan's Blog](https://blog.patrickmeenan.com/2026/12/17/lab-testing-with-chrome-2026/)

### Capturar el renderizado y modelar la conexión

El comando `Page.startScreenRecording` del protocolo de DevTools obtiene los fotogramas de los búferes de vídeo de Chrome y los codifica en MP4 con AV1. Para un equipo que ya automatiza Chrome, esto permite incorporar la grabación a la misma ejecución que recoge las métricas. Una secuencia visual puede revelar, por ejemplo, que una imagen principal aparece pronto pero un panel superpuesto tapa el contenido unos instantes después. La traza y el vídeo permiten relacionar ese cambio con lo que sucedió durante la carga. [Detalles de la captura nativa](https://blog.patrickmeenan.com/2026/12/17/lab-testing-with-chrome-2026/)

La emulación a nivel de socket modifica el punto en que se aplica la limitación. Eso importa al estudiar la planificación de peticiones, porque las interacciones entre descargas concurrentes dependen de cómo se reparte la capacidad de la conexión. Meenan indica que la función todavía requiere activar `SocketLayerNetworkThrottling` y que la pérdida de paquetes en TCP queda fuera del modelo. Si una serie histórica cambia de método de emulación, ejecutar ambos métodos sobre la misma revisión de la página permite medir el efecto del cambio de laboratorio antes de adjudicarlo al producto. [Detalles de la emulación](https://blog.patrickmeenan.com/2026/12/17/lab-testing-with-chrome-2026/)

### El tiempo de la auditoría también cuenta

Meenan estima que Lighthouse 13.8.0 reduce entre un 30 % y un 50 % la duración de las auditorías en las pruebas que describe. Entre los cambios recogidos en las notas de versión están eliminar una espera en la captura de página completa cuando la ventana gráfica conserva su tamaño y ejecutar únicamente las reglas de accesibilidad que necesitan las auditorías configuradas. El ahorro afecta al tiempo de ejecución de la herramienta. [Resultados de Meenan](https://blog.patrickmeenan.com/2026/12/17/lab-testing-with-chrome-2026/), [notas de Lighthouse 13.8.0](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.8.0)

En integración continua, ese tiempo recuperado permite plantear más repeticiones dentro del mismo presupuesto. Una comparación antes y después puede registrar por separado la duración total del proceso, la dispersión de las métricas de página y la concordancia de los fotogramas con la traza. Así, una actualización del laboratorio aporta capacidad adicional y deja una referencia para interpretar las siguientes regresiones.
