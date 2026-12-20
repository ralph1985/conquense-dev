---
translationId: talksmedia-javascript-main-thread-testing-20261218
lang: es
slug: talksmedia-reduce-tiempo-javascript-hilo-principal
title: "Cómo TalksMedia redujo un 45 % el tiempo de ejecución de JavaScript en móviles"
description: "Las pruebas con versiones locales de scripts sobre páginas reales permitieron detectar tareas largas y corregir problemas que permanecían ocultos en entornos aislados."
publishedAt: 2026-12-18
sourceName: "Chrome for Developers"
sourceTitle: "How TalksMedia cut script main-thread time by 45%+ with Chrome DevTools for agents"
sourceUrl: "https://developer.chrome.com/blog/talksmedia-devtools-agents-script-yield"
author: "Conquense Dev"
tags: ["javascript", "web-performance", "chrome-devtools", "testing", "core-web-vitals"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Un componente JavaScript puede superar todas las pruebas de rendimiento en una página de demostración y provocar retrasos perceptibles cuando se integra en una web real. TalksMedia se encontró con este problema al optimizar sus scripts publicitarios, que conviven con aplicaciones, gestores de consentimiento y hojas de estilos sobre los que tiene un control limitado.

Un [caso técnico publicado por Chrome for Developers](https://developer.chrome.com/blog/talksmedia-devtools-agents-script-yield) explica cómo la compañía consiguió reducir el tiempo que sus scripts ocupaban el hilo principal del navegador. La mediana pasó de 465 a 254 milisegundos en móviles y de 102 a 43 milisegundos en escritorio, según la comparación realizada con datos de HTTP Archive entre agosto y diciembre de 2026.

## Probar una versión local dentro de una página real

La dificultad inicial era reproducir las condiciones de cada medio digital. Un proveedor externo difícilmente dispone de un entorno de preproducción que replique todas las combinaciones de código, contenido y configuración presentes entre sus clientes.

TalksMedia modificó Chrome DevTools for agents para interceptar determinadas solicitudes de red y responder con una compilación local del script. El navegador de pruebas cargaba la página habitual del medio, pero ejecutaba la versión candidata del componente. Los demás visitantes seguían recibiendo los archivos publicados.

Esta posibilidad permite investigar una regresión conservando buena parte del contexto que la desencadena. También exige controlar las condiciones del experimento. La interceptación introduce trabajo adicional, desactiva la caché HTTP de la página y puede verse afectada por los service workers. Para comparar dos versiones resulta necesario aplicar la misma configuración a ambas.

## Una subasta que monopolizaba el navegador

Las trazas revelaron que los adaptadores encargados de preparar las solicitudes de una subasta publicitaria ejecutaban su trabajo consecutivamente dentro de una misma tarea. Mientras JavaScript mantenía ocupado el hilo principal, el navegador tenía menos oportunidades de atender una interacción.

El equipo probó a devolver el control al navegador antes de que cada adaptador preparase su solicitud. En un ensayo con 17 participantes, la mediana de duración del bucle descendió de 65 a 24,1 milisegundos.

El alcance de esa medición es importante. Se realizó sobre una única página, con Chrome de escritorio, una ralentización de CPU de cuatro veces y aproximadamente seis subastas por configuración. El resultado demuestra que fue posible dividir el trabajo en tareas más pequeñas. Para conocer el efecto sobre los usuarios hacen falta mediciones adicionales.

## Separar el coste del componente de la experiencia completa

Los datos de campo recogidos mediante Chrome UX Report mostraron que la mediana de Interaction to Next Paint entre los orígenes móviles comparados descendió de 158 a 139 milisegundos. La evolución incluye el conjunto de la página y puede reflejar otros cambios realizados durante el periodo.

Para un equipo que mantiene componentes compartidos, el procedimiento ofrece una estrategia de validación reutilizable. Se pueden seleccionar páginas representativas, automatizar interacciones concretas y comparar trazas antes de distribuir una actualización. Después, las métricas de campo permiten comprobar si la mejora también aparece bajo las condiciones de uso habituales.

La parte más valiosa del experimento es la posibilidad de investigar el comportamiento de una dependencia dentro del entorno donde realmente compite por los recursos del navegador.
