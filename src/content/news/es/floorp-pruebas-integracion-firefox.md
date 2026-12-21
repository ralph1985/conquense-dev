---
translationId: floorp-mozilla-browser-test-infrastructure-20261212
lang: es
slug: floorp-pruebas-integracion-firefox
title: "Floorp adapta las pruebas de Firefox para validar el navegador ya ensamblado"
description: "Floorp explica cómo selecciona y ejecuta pruebas de Mozilla contra su navegador integrado, y qué límites conserva esa cobertura."
publishedAt: 2026-12-12
sourceName: "Floorp Blog"
sourceTitle: "Floorp Advent Calendar 2026 — Bringing Mozilla's Test Infrastructure into Floorp"
sourceUrl: "https://blog.floorp.app/en/development/261212-mozilla-test-infrastructure/"
author: "Ryosuke Asano"
tags: ["testing", "browsers", "firefox", "maintainability"]
readingTime: 5
aiDisclosure: "Contenido generado automáticamente con IA."
---

Floorp ha descrito cómo reutiliza parte de la infraestructura de pruebas de Firefox para comprobar el navegador que construye sobre esa base. La idea útil para otros proyectos de software derivado es que aprovechar una suite existente puede ahorrar años de trabajo, pero no convierte automáticamente las pruebas originales en una garantía válida para el producto modificado.

La cobertura incluye herramientas del árbol de Firefox como xpcshell, para módulos JavaScript, y mochitest y browser-chrome, que ejercitan interfaces y comportamiento del navegador en condiciones próximas a una sesión real. Este tipo de prueba ayuda a detectar fallos que una comprobación aislada de funciones no ve: problemas de inicio, ventanas, pestañas o interacciones con la interfaz.

La dificultad está en las diferencias entre ambos productos. Las pruebas de Mozilla pueden asumir el nombre, las preferencias y las capacidades de Firefox. Floorp añade funciones, modifica otras y elimina algunas. Por tanto, ejecutar toda la suite y tomar el resultado como veredicto sería engañoso: una prueba puede fallar porque una expectativa de Firefox no corresponde a Floorp, o pasar sin cubrir una característica propia del derivado.

El flujo descrito empieza por fijar la versión de Firefox de la que parte Floorp. El archivo `floorp-runtime.lock.json` registra el commit y el árbol del runtime; a partir de esa revisión concreta se recopilan candidatos de prueba. Los casos de browser-chrome se clasifican y los objetivos seleccionados quedan guardados en un manifiesto. Así, una ejecución posterior puede explicar qué pruebas se eligieron y a qué código fuente pertenecían, en lugar de depender de una selección cambiante o implícita.

Después, la infraestructura ejecuta esas pruebas en solicitudes de cambio contra el navegador ensamblado. Esta distinción importa: que el código fuente supere comprobaciones no demuestra que la aplicación integrada se comporte bien. El resultado se conserva junto con información que conecta el runtime, el código de Floorp y el paquete probado. Si aparece una regresión, esa cadena de evidencia permite situarla en la combinación concreta que la produjo.

El alcance actual tiene límites explícitos. El flujo descrito corre en Linux x86_64; no demuestra por sí solo el comportamiento en Windows, macOS o Linux aarch64. Tampoco sustituye la revisión final del paquete firmado que se distribuye. Se trata de una capa temprana para encontrar problemas de integración antes de que el producto llegue a esa verificación final.

La lección práctica es mantener la procedencia y la selección de pruebas bajo control. Reutilizar pruebas maduras es eficiente cuando el proyecto identifica qué contratos siguen siendo válidos, conserva la versión de las fuentes y deja claro qué plataforma y artefacto se evaluaron. La cobertura heredada aporta valor, pero su relevancia depende de decisiones explícitas del equipo que mantiene el producto derivado.
