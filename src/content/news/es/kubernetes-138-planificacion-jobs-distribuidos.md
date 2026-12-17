---
translationId: kubernetes-138-job-scheduling-topology-20261216
lang: es
slug: kubernetes-138-planificacion-jobs-distribuidos
title: "Kubernetes 1.38 permite declarar cómo deben agruparse los pods de un Job"
description: "La integración beta lleva al manifiesto del Job los requisitos de cupo y topología que condicionan el arranque de cargas distribuidas."
publishedAt: 2026-12-16
sourceName: "Kubernetes"
sourceTitle: "Kubernetes v1.38: The Lotus of the Heart"
sourceUrl: "https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/"
author: "Kubernetes v1.38 Release Team"
tags: ["kubernetes", "sistemas-distribuidos", "infraestructura"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Kubernetes 1.38, publicado el 16 de diciembre, incorpora en beta la posibilidad de declarar los requisitos de planificación de un Job en su propio manifiesto. El campo `spec.scheduling` permite expresar que varios pods deben poder asignarse como grupo o que necesitan compartir un dominio de red. Para un entrenamiento distribuido, esos requisitos pueden decidir si el trabajo arranca con los procesos que necesita y cuánto cuesta la comunicación entre ellos. La función requiere activación explícita. [Anuncio de Kubernetes 1.38](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/)

Imaginemos un Job de ocho procesos que intercambian resultados en cada iteración. Con la planificación habitual, el clúster puede asignar cinco pods y dejar los demás pendientes por falta de capacidad. Esos cinco pueden ocupar recursos mientras la aplicación espera a sus pares. Con la política de grupo, conocida como *gang scheduling*, el planificador comprueba que puede colocar el mínimo solicitado antes de vincular los pods. Si el manifiesto añade una restricción de topología, también debe encontrar ese cupo dentro del dominio elegido, por ejemplo una sola zona. Un clúster con ocho plazas libres repartidas entre varias zonas podría, por tanto, dejar el Job en espera. [Documentación de la API de Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/)

El cambio también afecta a quién crea y mantiene los objetos de planificación. Cuando la integración está habilitada, el controlador del Job genera un `Workload` y un `PodGroup` antes de crear los pods de un Job independiente. Los pods quedan asociados al grupo, que contiene la política que usa el planificador. La documentación señala un detalle que importa al migrar manifiestos. El servidor puede aceptar una restricción de topología en el Job y omitirla en los objetos resultantes si la función correspondiente está desactivada. Por eso, una prueba de integración puede comprobar tanto la aceptación del manifiesto como la política que llega al `PodGroup`. [Comportamiento del controlador de Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/)

Un ensayo con capacidad deliberadamente fragmentada permite verificar dos resultados distintos. Con cupo insuficiente en cualquier dominio, el grupo debe quedar pendiente. Cuando se libera el cupo requerido dentro de uno de ellos, los pods deben poder asignarse juntos. En un clúster compartido también importa medir cuánto espera el Job antes de arrancar y cuánto tarda en completarse. Una ubicación más próxima puede reducir el tiempo de comunicación y, a la vez, exigir más espera para reunir los recursos.

La integración hace visible en el manifiesto una dependencia que de otro modo puede quedar implícita en el arranque de la aplicación. Su valor operativo está en poder verificar esa dependencia en el clúster y distinguir una espera causada por la política de colocación de un fallo posterior, cuando los procesos ya están en ejecución.
