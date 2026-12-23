---
translationId: harness-react-diff-rendering-20261222
lang: es
slug: harness-renderizado-react-pull-requests-grandes
title: "Cómo Harness renderiza en React revisiones de más de 3.000 archivos"
description: "Harness mantiene cada archivo localizable desde el árbol de cambios y limita el montaje de las tablas de diferencias a las filas cercanas al área visible."
publishedAt: 2026-12-22
sourceName: "Harness"
sourceTitle: "How Harness Code renders 3,000-file pull requests without freezing the tab"
sourceUrl: "https://www.harness.io/blog/large-pull-request-rendering-react"
author: "Harish Viswanathan"
tags: ["react", "frontend", "rendimiento-web", "revision-de-codigo"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

El árbol de archivos de una revisión tiene que permitir saltar a cualquier cambio, aunque el navegador todavía apenas haya dibujado los primeros. Harness Code cargaba la lista de cambios por tandas a medida que el usuario se desplazaba. Al seleccionar un archivo lejano en el árbol, podía faltar el elemento de destino. Montar la lista completa resolvió ese problema, pero en una prueba con unos 650 archivos bloqueó la pestaña durante unos 30 segundos, pese a que la petición de red había terminado en unos 60 milisegundos. Harness describe un rediseño que admite revisiones con más de 3.000 archivos. [Informe técnico de Harness](https://www.harness.io/blog/large-pull-request-rendering-react)

Cada archivo conserva un elemento exterior en el flujo normal del documento. Ese elemento puede reservar espacio vacío y sigue sirviendo de destino para el árbol. Cerca del área visible, React monta el encabezado interactivo y el visor. El trabajo se reparte entre fotogramas, con una cola específica para construir las tablas de diferencias. Una fila con el foco o con un cuadro de comentarios abierto permanece montada. Así, desplazarse hasta otra parte de la revisión no interrumpe la edición de un comentario.

La estimación de altura influye tanto en la posición del texto como en la cantidad de trabajo que hace el navegador. Si una fila reserva poco espacio, las siguientes pueden quedar lo bastante cerca como para iniciar su montaje antes de tiempo. Harness calcula cuántas líneas visuales ocupará el código según el ancho disponible y el modo de presentación. En una comparación en paralelo, cada columna dispone de menos ancho y las líneas largas se parten antes. Las filas visitadas pueden recuperar su altura medida y los datos ya procesados de la diferencia. Al seleccionar un archivo desde el árbol, la interfaz corrige su posición durante un intervalo acotado mientras se estabilizan las filas cercanas.

El equipo también midió el coste de dividir la respuesta en diferencias por archivo. En otra prueba, con 671 archivos y 1,7 MB de datos, ese paso ocupó unos 23 milisegundos en el hilo principal. La congelación observada al montar la revisión completa correspondía a la construcción y aplicación de cientos de tablas. Distinguir ambas fases cambió dónde tenía sentido invertir el esfuerzo de optimización. [Mediciones y diseño del visor](https://www.harness.io/blog/large-pull-request-rendering-react)

Una prueba de regresión para una interfaz similar puede reproducir lo que hace una persona al revisar código. Abrir una revisión grande, elegir un archivo lejano desde el árbol y esperar a que carguen los elementos cercanos permite comprobar si el destino sigue visible. Repetir el recorrido con un borrador de comentario abierto comprueba la conservación del estado. Una traza del hilo principal durante esos pasos ayuda a localizar un pico de trabajo aunque la respuesta del servidor llegue enseguida.
