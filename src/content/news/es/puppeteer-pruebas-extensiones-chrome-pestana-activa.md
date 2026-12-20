---
translationId: puppeteer-chrome-extension-action-testing-20261215
lang: es
slug: puppeteer-pruebas-extensiones-chrome-pestana-activa
title: "Puppeteer ya puede reproducir el clic que activa una extensión de Chrome"
description: "Dos comandos experimentales de Chrome DevTools Protocol permiten probar extensiones con el contexto real de la pestaña activa y detectar errores que escapaban a las pruebas automat"
publishedAt: 2026-12-15
sourceName: "Chrome for Developers"
sourceTitle: "Debug Chrome extensions end to end with Puppeteer and Chrome DevTools for agents"
sourceUrl: "https://developer.chrome.com/blog/debug-extensions-puppeteer-devtools-agents"
author: "Conquense Dev"
tags: ["javascript", "puppeteer", "chrome-extensions", "testing", "browser-apis"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Abrir el archivo HTML de una extensión de Chrome desde una prueba automatizada parecía una aproximación razonable para comprobar su interfaz. Sin embargo, esa operación podía modificar precisamente el contexto que necesitaba la extensión para funcionar. Una prueba satisfactoria podía esconder un fallo que aparecía en cuanto un usuario pulsaba el icono de la barra de herramientas.

Google ha [documentado una nueva capacidad de Puppeteer](https://developer.chrome.com/blog/debug-extensions-puppeteer-devtools-agents) que permite ejecutar la acción predeterminada de una extensión sobre una pestaña concreta. La incorporación facilita las pruebas de extremo a extremo de componentes que dependen de la página que está consultando el usuario.

## El problema de simular únicamente la interfaz

Una extensión puede abrir una ventana emergente, mostrar un panel lateral o comunicar una acción a su service worker cuando recibe un clic. El navegador también interviene en la concesión de determinados permisos asociados a esa interacción.

Hasta ahora, una alternativa habitual consistía en crear una pestaña y navegar directamente hasta el documento de la ventana emergente. El inconveniente aparece cuando el código consulta cuál es la pestaña activa. En ese escenario puede encontrar el propio documento de la extensión, aunque durante el uso normal debería obtener la página que estaba leyendo el usuario.

También existe una diferencia relacionada con `activeTab`, el permiso que permite a una extensión acceder temporalmente a la pestaña correspondiente tras una acción del usuario. Mostrar el documento de la interfaz por otras vías puede dejar fuera de la prueba ese mecanismo.

## Dos comandos para recuperar el contexto

La implementación incorpora `Extensions.getExtensions` y `Extensions.triggerAction` al dominio experimental de extensiones de Chrome DevTools Protocol. El primero permite identificar las extensiones sin empaquetar disponibles. El segundo recibe los identificadores de la extensión y del destino sobre el que debe ejecutarse la acción.

Puppeteer ofrece una operación de mayor nivel mediante `extension.triggerAction(page)`. El equipo de desarrollo puede preparar una página, activar la extensión sobre ella y localizar después la ventana emergente para inspeccionar su contenido.

Esta separación permite diseñar pruebas que comprueben tanto el resultado visible como la relación entre la extensión y el documento original. Por ejemplo, una herramienta que guarda artículos debería conservar la dirección de la noticia abierta incluso después de mostrar su formulario de configuración.

## Investigar también los fallos de red

Google ilustra el procedimiento con una extensión de ejemplo que mostraba información sobre compilaciones y permanecía indefinidamente en estado de carga. El análisis reveló que el servidor exigía autenticación y devolvía un error HTTP 401. Además, el código intentaba interpretar como JSON la respuesta de error antes de comprobar si la petición había tenido éxito.

El ejemplo ofrece dos casos de regresión independientes. Una prueba puede verificar que una respuesta inesperada conduce a un estado de error comprensible. Otra puede comprobar que una petición correctamente autorizada presenta los datos previstos.

Para incorporar esta funcionalidad a la integración continua conviene fijar las versiones del navegador y de las herramientas de automatización. El carácter experimental de los comandos aconseja comprobar su disponibilidad y distinguir los problemas de compatibilidad de los fallos funcionales de la propia extensión.
