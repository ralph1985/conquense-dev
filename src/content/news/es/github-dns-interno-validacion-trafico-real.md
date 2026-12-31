---
translationId: github-excelsior-dns-shadow-validation-20261228
lang: es
slug: github-dns-interno-validacion-trafico-real
title: "GitHub probó su nuevo DNS interno con consultas reales antes de activarlo"
description: "GitHub consolidó su DNS interno en PowerDNS y comparó las respuestas de ambos sistemas con tráfico real antes de cambiar la ruta de producción."
publishedAt: 2026-12-28
sourceName: "The GitHub Blog"
sourceTitle: "Re-architecting GitHub’s DNS: Building a simpler, more resilient stack"
sourceUrl: "https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/"
author: "Fabian Aguilar Gomez"
tags: ["dns", "powerdns", "infraestructura", "fiabilidad"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Cuando fallaba una consulta DNS interna en GitHub, el equipo podía observar el mismo síntoma si el problema estaba en el resolvedor, en un servidor autoritativo o en la sincronización de registros. El 28 de diciembre, la compañía describió cómo sustituyó esa arquitectura por Excelsior, un sistema basado en PowerDNS. La migración incluyó una fase en la que el sistema nuevo recibió consultas reales mientras el antiguo seguía respondiendo a los clientes. [The GitHub Blog](https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/)

La instalación anterior usaba Unbound para resolver consultas y mantener la caché, NSD como servidor autoritativo intermedio y PowerDNS como fuente de los registros. Excelsior reúne el resolvedor y el servidor autoritativo de PowerDNS en cada máquina. El resolvedor puede reenviar las consultas de las zonas internas a su servidor autoritativo local. Con ello desaparecen varias dependencias entre máquinas de la ruta habitual de una consulta. [Arquitectura de Excelsior](https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/)

La distribución de registros sigue siendo un problema aparte. Lightning Stream sincroniza las bases de datos LMDB de los servidores autoritativos mediante instantáneas en Azure Blob Storage. Cada máquina aplica las actualizaciones a su copia local y puede seguir contestando durante una interrupción temporal del almacenamiento compartido. La convergencia es eventual, así que la capacidad de responder y la frescura de la respuesta son propiedades distintas. Además, un proceso consulta la API del servidor autoritativo y actualiza la configuración de reenvío del resolvedor al detectar altas o bajas de zonas. [Replicación y configuración en PowerDNS](https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/)

Para ensayar el cambio, GitHub usó dnstap para duplicar consultas y enviarlas a Excelsior en paralelo. La respuesta de prueba quedaba fuera del flujo del cliente, lo que permitía comparar respuestas, latencia y consumo de recursos con una carga representativa. Ese procedimiento sirve para comprobar que una implementación nueva conserva el comportamiento que esperan los clientes y soporta el volumen habitual antes de asumir la responsabilidad de contestar. [Validación con dnstap](https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/)

La arquitectura deja dos comprobaciones concretas para equipos que operan servicios con copias locales. La primera es medir cuánto tarda un cambio publicado en llegar a las máquinas que sirven tráfico. La segunda es comprobar cuándo los clientes pueden usarlo. Por ejemplo, una zona recién creada podría existir ya en la base de datos local mientras el resolvedor todavía espera su siguiente actualización de configuración. Observar ambos pasos ayuda a explicar cómo puede responder un servidor sin errores en las consultas habituales y, al mismo tiempo, fallar al resolver un nombre recién añadido.
