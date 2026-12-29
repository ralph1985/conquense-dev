---
translationId: typescript-agent-diagnostics-evaluation-20261227
lang: es
slug: como-medir-el-efecto-de-typescript-en-los-agentes-de-programacion
title: "Cómo medir el efecto de TypeScript en los agentes de programación"
description: "Un estudio revisado por InfoQ muestra cómo el etiquetado de tareas y la entrega de diagnósticos condicionan las comparaciones entre JavaScript y TypeScript."
publishedAt: 2026-12-27
sourceName: "InfoQ"
sourceTitle: "Evil Martians Study Finds Static Types Do Not Help Agents Solve More Coding Problems"
sourceUrl: "https://www.infoq.com/news/2026/12/types-make-agents-no-better/"
author: "Bruno Couriol"
tags: ["typescript", "javascript", "testing", "ia-aplicada"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

InfoQ publicó el 27 de diciembre un análisis de los experimentos de Evil Martians sobre el rendimiento de los agentes de programación con tipos estáticos. El trabajo examina una decisión concreta para los equipos que integran estos agentes en sus repositorios: qué cambia cuando el asistente recibe diagnósticos de TypeScript mientras trabaja. La respuesta depende tanto de las tareas que se le asignan como de la forma en que la herramienta de edición le entrega esos avisos. [Análisis de InfoQ](https://www.infoq.com/news/2026/12/types-make-agents-no-better/)

La primera dificultad aparece antes de ejecutar el agente. Clasificar una incidencia por el lenguaje principal del repositorio puede asignarla al grupo equivocado. Material UI contiene correcciones limitadas a archivos JavaScript, mientras que proyectos como Preact comprueban tipos en archivos con extensión `.js`. Evil Martians reclasificó 823 tareas de tres bancos de pruebas según los archivos que tocaba la corrección de referencia. En 472 casos, el tipo de código editado difería de la etiqueta original. Al ajustar también por dificultad, JavaScript sin comprobación de tipos obtuvo resultados iguales o superiores en los tres bancos. La comparación agregada dentro de Material UI dio un empate. [Estudio de Evil Martians](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time)

El segundo problema fue de integración. Los investigadores ejecutaron 25 tareas de siete repositorios con Claude Code y Opus 5.5. Con el complemento del servidor de lenguaje instalado, el agente escribió archivos desde la terminal en 70 de 75 ejecuciones. Esa vía de edición quedaba fuera del mecanismo que entregaba los diagnósticos. Cuando el equipo restringió las escrituras a la herramienta de edición instrumentada, el agente recibió errores de tipos en 23 de 39 ejecuciones sobre tareas TypeScript. Algunos avisos llegaron después de su último paso. En esa muestra, la mediana de tareas TypeScript resueltas fue del 92 % en la configuración base y del 77 % al combinar el complemento con la restricción de edición. Eran 13 tareas TypeScript y 12 de JavaScript, con tres repeticiones por configuración. [Detalle del experimento](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time)

Para un equipo frontend, el diseño del experimento ofrece una forma de evaluar su propia integración. Activar un servidor de lenguaje, entregar un diagnóstico y utilizarlo para corregir un cambio son tres sucesos que pueden registrarse por separado. Una evaluación sobre las mismas incidencias, con el mismo modelo y las mismas pruebas de aceptación, permite observar si el aviso llegó a tiempo, si desencadenó una corrección y si la corrección conservó el comportamiento esperado. Un caso sencillo sería comprobar cómo reacciona un agente cuando una prop cambia de tipo y varios componentes siguen usando el contrato anterior.

La tasa de tareas resueltas mide el resultado inmediato de esa sesión. La utilidad de los tipos para una migración posterior, la claridad de una API o la revisión de un cambio constituye otra pregunta y exige otras métricas. El estudio permite concretar la primera sin extrapolar sus porcentajes a otros modelos, repositorios o configuraciones.
