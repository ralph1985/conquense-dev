---
translationId: cloudflare-global-rate-limiting-selective-replication-20261221
lang: es
slug: cloudflare-limites-globales-replicacion-selectiva
title: "Cloudflare coordina los límites de tráfico con replicación selectiva"
description: "El firewall de Cloudflare aplica límites globales con contadores asíncronos, una arquitectura que conserva la respuesta local y reduce la replicación."
publishedAt: 2026-12-21
sourceName: "Cloudflare Blog"
sourceTitle: "Introducing global rate limiting"
sourceUrl: "https://blog.cloudflare.com/global-rate-limiting"
author: "Andrew Jeffery, Andrei Berlin, Daniele Molteni"
tags: ["sistemas-distribuidos", "seguridad", "infraestructura"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Cloudflare ha abierto el acceso anticipado a reglas de limitación de tráfico que combinan recuentos de distintos centros de datos. El cambio afecta a las reglas del firewall de aplicaciones que identifican tráfico mediante atributos como una clave de API o una sesión. Si una aplicación recibe peticiones asociadas a la misma clave desde varias ubicaciones, el uso total puede superar la cuota prevista aunque cada centro observe un volumen inferior al umbral. El diseño de Cloudflare conserva la decisión en el punto de entrada y agrega los recuentos en segundo plano. [Cloudflare Blog](https://blog.cloudflare.com/global-rate-limiting)

### Replicar según el uso observado

El equipo examinó en cuántos centros se incrementaba cada contador a partir de datos de tráfico muestreados. En las ventanas analizadas, de diez minutos y doce horas, estimó que alrededor del 99 % de los contadores solo recibía incrementos desde un centro. Esa concentración geográfica permitió limitar el coste de coordinación. Un servicio de descubrimiento recibe huellas compactas de las claves y promueve un contador a la replicación global cuando observa su huella en otro centro. Los proxies envían incrementos periódicos a su centro, los centros agregan antes de subir al nivel regional y las regiones comparten información entre sí. Las capas inferiores reciben valores agregados conforme a sus suscripciones. [Diseño de la replicación](https://blog.cloudflare.com/global-rate-limiting)

Una implicación para cualquier sistema de cuotas es que la cardinalidad y la distribución geográfica describen costes distintos. Un servicio puede tener millones de identificadores activos y necesitar coordinación para una fracción pequeña. También puede tener pocas claves compartidas que concentren una parte importante del tráfico. Medir ambas dimensiones ayuda a dimensionar por separado el descubrimiento de claves y el intercambio de incrementos. La cantidad de peticiones por segundo, por sí sola, oculta esa diferencia.

### Qué se puede garantizar durante un pico

Cada centro usa el último total recibido y mantiene su comprobación local. Si el agregado tarda en propagarse, pueden pasar peticiones adicionales durante un pico distribuido. Cuando una ubicación alcanza el umbral por sí sola, puede aplicar el límite de inmediato. Si se interrumpe la coordinación, sigue disponible la protección local. La función está en acceso anticipado dentro de Advanced Rate Limiting. [Comportamiento durante la propagación](https://blog.cloudflare.com/global-rate-limiting)

La tolerancia a ese exceso temporal depende de qué se esté protegiendo. Una API que amortigua ráfagas con una cola puede aceptar un margen que sería inadecuado para un recurso con una capacidad rígida. Para evaluar el diseño conviene probar una ráfaga simultánea desde varias ubicaciones y medir cuántas solicitudes adicionales llegan al origen, cuánto tarda en actuar cada punto de entrada y qué ocurre si la sincronización se retrasa. Esas mediciones permiten traducir una cuota configurada en un presupuesto de carga que el servicio pueda asumir.
