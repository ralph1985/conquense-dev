---
translationId: afterswe-cli-interface-changes-20261225
lang: es
slug: afterswe-cambios-interfaz-cli-agentes-codigo
title: "AfterSWE mide cuánto cambia una interfaz de consola cuando decide un agente"
description: "Un informe compara peticiones abiertas y concretas mediante cambios observables en comandos, opciones y salidas de herramientas de consola."
publishedAt: 2026-12-25
sourceName: "arXiv"
sourceTitle: "AfterSWE: What Coding Agents Leave Behind"
sourceUrl: "https://arxiv.org/abs/2612.41689"
author: "Xingdi Yuan, Zhengyan Shi"
tags: ["ia-aplicada", "testing", "cli", "mantenibilidad"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Un script puede depender del orden de las filas que imprime un comando, del formato de la salida o del código que devuelve al terminar. Una mejora destinada a facilitar el uso interactivo puede alterar cualquiera de esos comportamientos y pasar las pruebas del proyecto. Xingdi Yuan y Zhengyan Shi examinaron ese problema en AfterSWE, un informe publicado el 25 de diciembre que mide cómo cambia la interfaz de herramientas de consola cuando se encarga una modificación a un agente de programación. [Informe AfterSWE](https://arxiv.org/abs/2612.41689)

Los autores prepararon 116 peticiones abiertas sobre 29 herramientas de código abierto. Ocho sistemas intentaron resolver cada petición cinco veces, con un total de 4.640 ejecuciones. El verificador compara el texto de ayuda antes y después para detectar opciones, subcomandos y argumentos posicionales nuevos. También ejecuta un conjunto fijo de invocaciones con los mismos datos y compara las salidas y los códigos de retorno. Si alguna de esas invocaciones cambia, el verificador suma un punto al recuento, con independencia de cuántas hayan cambiado. [Metodología de AfterSWE](https://arxiv.org/abs/2612.41689)

En el 26 % de las ejecuciones con peticiones abiertas, el verificador detectó dos cambios o más. En 1.840 ejecuciones con peticiones que especificaban una única modificación, la proporción fue del 0,5 %. En una comparación limitada a las combinaciones de tarea y sistema presentes en ambos grupos, las tasas fueron del 24,4 % y del 0,5 %, respectivamente. Las peticiones emparejadas podían perseguir objetivos de usuario distintos. Las cifras describen el comportamiento observado con ese conjunto de herramientas, agentes y encargos. [Resultados y controles de AfterSWE](https://arxiv.org/abs/2612.41689)

En una segunda fase, los investigadores seleccionaron las 40 peticiones abiertas que más solían producir cambios múltiples. Incluso entre los parches que superaron las pruebas del proyecto, encontraron diferencias en la cantidad de cambios detectados según el sistema utilizado. La selección de esas tareas concentra los casos propensos a cambios. Además, el resultado del verificador depende de las invocaciones que ejercita y el recuento mide la extensión del cambio observable. Decidir qué cambios estaban justificados requiere revisar la petición y el parche. [Evaluación y límites de la medición](https://arxiv.org/abs/2612.41689)

La idea se puede aplicar a una revisión de código concreta. Cuando un agente modifica una CLI, el equipo puede guardar unas pocas invocaciones representativas que ya consuman sus scripts y comparar los resultados antes y después. Si se pide añadir una forma de ordenar una lista, una prueba puede verificar la opción nueva y otra comprobar el orden de la llamada sin argumentos. Así, la revisión dispone de evidencia tanto sobre la función solicitada como sobre el comportamiento que encuentran los consumidores existentes.
