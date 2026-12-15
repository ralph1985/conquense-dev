---
translationId: meta-xstream-event-time-cutover-20261214
lang: es
slug: meta-xstream-migracion-tiempo-evento
title: "Cómo migró Meta sus flujos de datos con una frontera por tiempo de evento"
description: "Meta trasladó el estado de XStream a RocksDB local y diseñó el relevo de escrituras, las comprobaciones en paralelo y la reparación tras una reversión."
publishedAt: 2026-12-14
sourceName: "Engineering at Meta"
sourceTitle: "From Batch to Streaming: Reusing a Migration Methodology at Meta Scale"
sourceUrl: "https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/"
author: "Zihao Tao, Morteza Hamzi, Weijia Deng, Brock M, Henry Hu y Jack Hsueh"
tags: ["sistemas-distribuidos", "streaming", "rocksdb", "migraciones"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Meta publicó el 14 de diciembre cómo trasladó el estado de cientos de flujos activos de XStream, su plataforma de procesamiento continuo. Esos flujos calculan señales que los modelos de clasificación de anuncios consultan en tiempo real. Antes, cada lectura o actualización de estado requería una petición a ZippyDB, una base de datos distribuida. El equipo aprovechó que cada flujo consulta repetidamente las mismas claves y llevó el estado al disco local con RocksDB. Las copias periódicas en almacenamiento en la nube permiten recuperar el estado tras un fallo de máquina. [Caso técnico de Meta](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)

El relevo se definió según el final de cada ventana de datos, medido por el tiempo de los eventos. Cada versión podía así decidir si le correspondía escribir un resultado aunque procesara los eventos con cierto retraso respecto a la otra. Meta dejó una coincidencia deliberada en el punto exacto del corte. El almacén conserva la última escritura que recibe, de modo que un resultado anterior que llegue tarde puede desplazar temporalmente a uno más reciente. La siguiente actualización del usuario vuelve a calcular su ventana completa y restablece el valor actualizado. [Diseño del corte de escrituras](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)

La validación en paralelo también tuvo que tener en cuenta el desfase. El equipo comparó valores cuando dos escrituras del mismo usuario eran casi simultáneas. Para el resto comprobó la cobertura, es decir, si la versión nueva también producía un registro para el usuario. Una muestra mínima evitaba dar por buena una hora en la que apenas hubiera datos. Esta distinción importa en flujos con poco tráfico. Dos conjuntos vacíos pueden coincidir aunque una canalización haya dejado de emitir resultados, de modo que una comprobación sin evidencia suficiente queda pendiente de una revisión con más datos. [Comprobaciones de calidad de los datos](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)

Durante el periodo de validación tras el relevo, la versión anterior siguió consumiendo eventos y actualizando su propio estado. Así podía retomar las escrituras de inmediato si aparecía un problema. Reparar los valores ya servidos por la versión nueva requería otro trabajo. Una tarea temporal partía de una copia de estado y reproducía los eventos desde el corte para reescribir los resultados afectados. Hasta que esa tarea o una actualización posterior los sustituyera, los consumidores podían seguir leyendo valores producidos por la versión nueva. [Mecanismo de reversión y reparación](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)

Para un equipo que prepare una migración similar, la duración de la observación tiene un coste operativo concreto. Mantener ambas versiones listas para escribir consume capacidad y, si hay que revertir, cada hora adicional de actividad de la versión nueva amplía el historial que se debe reprocesar. El tamaño de cada lote de migración depende tanto de cuánto tarda el flujo nuevo en reunir todo el historial que necesita como de cuánto tardaría en corregir los resultados que ya puso a disposición de sus consumidores. [Capacidad y reversión en XStream](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)
