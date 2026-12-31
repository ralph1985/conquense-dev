---
translationId: static-git-browser-http-publication-20261226
lang: es
slug: repositorios-git-web-estatica-clonacion-http
title: "Una web estática puede mostrar repositorios Git y permitir clonarlos"
description: "Alex Chan explica cómo genera páginas de código e historial, publica archivos descargables y conserva la clonación con un servidor HTTP estático."
publishedAt: 2026-12-26
sourceName: "alexwlchan"
sourceTitle: "Publishing Git repos with a static site generator"
sourceUrl: "https://alexwlchan.net/2026/static-git/"
author: "Alex Chan"
tags: ["git", "frontend", "web-estatica", "http"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Alex Chan publicó el 26 de diciembre cómo trasladó la publicación de sus repositorios personales a su propia web. Cada proyecto ofrece páginas para explorar el árbol de archivos, consultar el historial o leer un cambio concreto. También se puede descargar una copia del código más reciente o clonar el repositorio para trabajar con el historial. La interfaz se genera antes del despliegue y se sirve como HTML, sin JavaScript en el navegador. [alexwlchan](https://alexwlchan.net/2026/static-git/)

La fuente de datos es una colección de repositorios Git sin árbol de trabajo. Un listado explícito determina cuáles se exportan al sitio público. Durante la compilación, el generador lee los repositorios con `pygit2` y guarda los datos extraídos en caché usando el identificador del último commit. Así puede evitar volver a leer el repositorio en muchas compilaciones. El resultado incluye páginas HTML, archivos individuales y un fichero comprimido que contiene la versión más reciente de los archivos. Caddy sirve el resultado de la compilación. [Flujo de publicación de Alex Chan](https://alexwlchan.net/2026/static-git/)

La clonación funciona mediante el transporte HTTP básico de Git. El cliente consulta archivos como `info/refs` y `objects/info/packs` para descubrir las referencias y los paquetes disponibles. Git proporciona `git update-server-info` para preparar esos índices. A partir de ahí, el servidor puede responder con archivos estáticos a las peticiones del cliente. El HTML del historial y los objetos que Git emplea para reconstruirlo son dos productos de la publicación, con consumidores y comprobaciones diferentes. [Documentación del transporte HTTP de Git](https://git-scm.com/docs/gitprotocol-http) y [manual de git update-server-info](https://git-scm.com/docs/git-update-server-info.html).

El flujo de escritura vive en otro lugar. En la instalación de Chan, un hook `post-receive` del repositorio ejecuta el script de comprobaciones de cada proyecto tras recibir cambios. Cuando el proyecto está publicado, el flujo también puede reconstruir el sitio. Las aportaciones externas se pueden enviar por correo como parches. Este reparto de responsabilidades encaja con el caso descrito, donde una persona mantiene el código y la web está orientada a quienes quieren leerlo o descargarlo. [Pruebas y contribuciones en el flujo de Chan](https://alexwlchan.net/2026/static-git/)

Una consecuencia práctica es que una comprobación visual cubre solo parte de la publicación. Una página de historial puede cargar correctamente mientras el índice de referencias anunciado al cliente Git corresponde a una versión anterior. Para comprobar la coherencia de la entrega se puede clonar desde la URL pública y contrastar el commit obtenido con el que muestra el sitio. El coste de leer y convertir el historial ocurre durante la compilación, así que el tiempo de generación y la experiencia de navegación también se pueden medir por separado.
