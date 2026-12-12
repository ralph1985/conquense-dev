---
translationId: cloudflare-security-audit-evidence-workflows-20261209
lang: es
slug: cloudflare-auditoria-seguridad-ia-evidencia-verificable
title: "Cloudflare traslada el control de sus auditorías con IA del prompt al código"
description: "La renovación de security-audit-skill permite analizar cómo exigir cobertura, evidencia y conclusiones revisables a una auditoría automatizada."
publishedAt: 2026-12-09
sourceName: "Cloudflare"
sourceTitle: "Open-sourcing the new security-audit skill: Built from the bugs we found and the ones we missed"
sourceUrl: "https://blog.cloudflare.com/new-security-audit-skill/"
author: "Conquense Dev"
tags: ["applied-ai", "security", "testing", "maintainability"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Cloudflare publicó el 9 de diciembre una renovación de security-audit-skill. El cambio traslada al código buena parte de la coordinación que antes dependía del modelo: divide la revisión en unidades y añade comprobaciones independientes. La empresa describe casos en los que un modelo afirmó haber ejecutado una explotación sin haberlo hecho. [Artículo original de Cloudflare](https://blog.cloudflare.com/new-security-audit-skill/).

La lectura de ingeniería es que una auditoría automatizada necesita un contrato de ejecución observable. Pedir exhaustividad no define cómo comprobarla. Para un equipo que construya un flujo semejante, proponemos registrar qué entradas recibió cada revisión, qué archivos examinó y qué operaciones realizó. Esa información permite distinguir entre una sospecha razonable, una conclusión respaldada por código y un comportamiento reproducido.

Como ejemplo, imaginemos una alerta sobre acceso indebido a documentos. El informe debería identificar el dato controlable por el usuario, el recorrido hasta la consulta y la comprobación de permisos presuntamente ausente. Si la hipótesis depende de una configuración externa, habría que declararla como condición pendiente. El texto resultante tendría que permitir a otro ingeniero investigar sin reconstruir toda la conversación.

La reproducción merece un tratamiento separado. Proponemos exigir un comando, un entorno definido, una salida conservada y una explicación del resultado esperado. Cuando no se haya ejecutado ninguna prueba, el informe debería decirlo directamente. Un fragmento de código plausible puede servir para diseñar una prueba, pero no demuestra por sí mismo que la aplicación presente el comportamiento descrito.

La cobertura también necesita una representación sencilla. Una tabla de componentes revisados, límites de confianza y preguntas abiertas puede ser suficiente para empezar. Si un servicio consulta otro repositorio, conviene registrar ese límite y asignar la pregunta a su responsable. Presentar una revisión parcial como terminada impediría decidir con criterio dónde invertir el siguiente esfuerzo de análisis.

Para evaluar el sistema, nuestra propuesta es utilizar ejemplos conocidos y cambios que deberían resultar inocuos. Interesa medir qué problemas detecta, qué alertas descarta y cuánto trabajo humano requiere verificar sus conclusiones. Contar únicamente hallazgos premiaría informes abundantes aunque fueran difíciles de utilizar. La unidad práctica de valor sería un defecto confirmado con información suficiente para corregirlo.

En la integración continua, sugerimos empezar con un alcance pequeño y una persona responsable de la clasificación. El equipo puede revisar si las alertas llegan con contexto suficiente, cuánto tardan en resolverse y qué errores se repiten. Solo después tendría sentido ampliar la ejecución o convertir determinados resultados en bloqueos automáticos de una entrega.

Estas recomendaciones no constituyen una validación independiente de la eficacia de la herramienta publicada. Señalan cómo evaluar una propuesta de este tipo en un repositorio propio. La decisión de adoptarla debería apoyarse en resultados reproducibles y costes observados, incluida la revisión humana. Una auditoría útil deja un rastro que permite comprobar sus conclusiones y conocer lo que todavía queda sin revisar.
