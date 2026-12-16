---
translationId: uber-spire-workload-startup-20261215
lang: es
slug: uber-spire-identidad-arranque-cargas
title: "Uber convierte la identidad de servicio en un requisito para arrancar cargas"
description: "Uber explica cómo coordinó SPIRE, Envoy y el arranque de contenedores para evitar que las cargas se conectaran antes de recibir su identidad."
publishedAt: 2026-12-15
sourceName: "Uber Engineering"
sourceTitle: "Scaling Workload Authentication at Uber"
sourceUrl: "https://www.uber.com/us/en/blog/scaling-workload-authentication/"
author: "Prasad Borole, Chirag Kapadia, Yangmin Zhu"
tags: ["seguridad", "sistemas", "kubernetes", "spire"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Una carga recién desplegada en Uber podía intentar abrir su primera conexión antes de que la infraestructura tuviera listo su certificado. El equipo de ingeniería explica cómo cambió ese orden tras trasladar la autenticación a la malla de servicios. El cambio convirtió la identidad en una condición que la plataforma verifica antes de ejecutar la carga. Uber cifra el resultado actual en unos 40 millones de certificados X.509 diarios y un retraso de propagación de identidad inferior a un segundo en el percentil 99 para el conjunto de sus plataformas de ejecución. [Informe de Uber Engineering](https://www.uber.com/us/en/blog/scaling-workload-authentication/)

### La autenticación pasa al transporte

En el diseño anterior, los equipos integraban bibliotecas de autenticación en el middleware de aplicaciones Go y Java. Uber pasó la verificación al transporte con Envoy para abarcar servicios y trabajos que usaban otros lenguajes y protocolos. El proxy de origen inicia una conexión con TLS mutuo usando la identidad de la carga. El proxy de destino verifica esa identidad y aplica la política de acceso del servicio. SPIRE se encarga de emitir las credenciales. Su arquitectura separa la comprobación de la identidad del nodo de la comprobación de la carga que se ejecuta en él. [Diseño de Uber](https://www.uber.com/us/en/blog/scaling-workload-authentication/) · [Conceptos de SPIRE](https://spiffe.io/docs/latest/spire-about/spire-concepts/)

### El certificado tiene que llegar a tiempo

Al ampliar la cobertura, Uber midió más de 30 segundos en el percentil 99 entre la planificación de una carga y la disponibilidad de su identidad. En Kubernetes, el equipo introdujo un gestor que obtiene de SPIRE certificados de corta duración y los prepara para Envoy antes de arrancar el pod. Para las plataformas que seguían dependiendo de la propagación de registros de SPIRE, el equipo activó una caché que incorpora cambios conforme llegan los eventos. Las pérdidas de eventos provocaron incoherencias y trabajo adicional de firma, lo que llevó a Uber a colaborar con los responsables del proyecto. [Detalles del aprovisionamiento y de la caché](https://www.uber.com/us/en/blog/scaling-workload-authentication/)

Una propagación más rápida acorta la ventana en la que puede ocurrir el fallo. La garantía de orden viene de una comprobación independiente en el entorno de ejecución. Antes de dejar que el contenedor ejecute su aplicación, comprueba que Envoy dispone del certificado y de la configuración adecuada. Mientras espera, el contenedor permanece en estado creado. Esta distinción importa al interpretar la telemetría de un despliegue. Un contenedor que espera su identidad y una aplicación que ha arrancado y falla en su primera conexión son estados distintos, con responsables y diagnósticos diferentes. [Comprobación de arranque descrita por Uber](https://www.uber.com/us/en/blog/scaling-workload-authentication/)

La otra decisión afecta a las actualizaciones de SPIRE. Uber prueba combinaciones de versiones del servidor y los agentes, despliega los cambios por etapas y usa cargas sintéticas para comprobar continuamente que el sistema registra cargas y emite identidades. Esas comprobaciones reproducen el recorrido del que depende un arranque real. Para un equipo de plataforma que centraliza la autenticación, medir ese recorrido permite observar el efecto de una actualización sobre las cargas que llegan durante el despliegue. [Validación de actualizaciones en Uber](https://www.uber.com/us/en/blog/scaling-workload-authentication/)
