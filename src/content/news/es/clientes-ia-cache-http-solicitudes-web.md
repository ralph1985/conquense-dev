---
translationId: ai-link-fetchers-http-cache-behavior-20261216
lang: es
slug: clientes-ia-cache-http-solicitudes-web
title: "Tres consultas de un agente de IA pueden generar una sola petición al servidor"
description: "Un estudio experimental compara cómo distintos clientes de inteligencia artificial gestionan la caché HTTP, las redirecciones y la descarga de recursos web."
publishedAt: 2026-12-16
sourceName: "Web Performance Calendar"
sourceTitle: "What can AI Link Fetchers Learn from Web Performance?"
sourceUrl: "https://calendar.perfplanet.com/2026/what-can-ai-link-fetchers-learn-from-web-performance/"
author: "Conquense Dev"
tags: ["applied-ai", "http", "caching", "web-performance", "observability"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Cuando un asistente de inteligencia artificial afirma haber consultado tres veces una dirección web, ¿cuántas solicitudes ha recibido realmente el servidor? En varios de los servicios examinados por el investigador de rendimiento web Paul Calvano, la respuesta fue una. Una caché intermedia podía satisfacer las consultas posteriores sin volver a contactar con el origen.

El [experimento publicado en Web Performance Calendar](https://calendar.perfplanet.com/2026/what-can-ai-link-fetchers-learn-from-web-performance/) compara el comportamiento de diferentes clientes utilizados por servicios de IA para recuperar contenido. Los resultados muestran diferencias incluso entre aplicaciones comercializadas bajo una misma marca, algo relevante para quienes desarrollan servicios consumidos por agentes o utilizan estos sistemas para verificar información cambiante.

## Observar las solicitudes desde el servidor

Calvano preparó un entorno propio con recursos diseñados para comprobar la gestión de caché, la compresión y las redirecciones. El servidor registraba las solicitudes y sus cabeceras, mientras que las herramientas de diagnóstico recogían información sobre las conexiones. Los asistentes también debían comunicar los resultados obtenidos.

Cruzar ambos registros permite distinguir distintas fases de una consulta. El agente puede solicitar una operación a su herramienta de navegación, la herramienta puede recuperar una respuesta almacenada y el servidor puede permanecer completamente ajeno a esa segunda lectura.

En las pruebas de caché, las versiones web y de escritorio de ChatGPT y Claude mostraron indicios de reutilización de respuestas. Otras aplicaciones examinadas, entre ellas Claude Code y la versión de escritorio de Codex, presentaron un comportamiento diferente en los escenarios evaluados. Todos los servicios consiguieron completar la cadena de redirecciones utilizada en el ensayo.

## Qué ocurre cuando faltan instrucciones de caché

Uno de los ejemplos más ilustrativos empleaba una página que generaba un número aleatorio. Al consultar la misma dirección desde sesiones independientes, el investigador obtuvo el mismo valor. La respuesta carecía de instrucciones explícitas sobre su periodo de validez, lo que permitía aplicar criterios heurísticos de almacenamiento.

Para un desarrollador, este comportamiento merece atención al publicar información que cambia con frecuencia. Pensemos en una página que muestra la última compilación disponible, el estado de una incidencia o el resultado reciente de un proceso automatizado. La ausencia de una política de caché clara puede dificultar la interpretación de una consulta aparentemente actualizada.

Una estrategia de comprobación consiste en incluir un identificador de versión y una marca temporal en cada respuesta. Así se puede contrastar el contenido recuperado con los registros del servidor y determinar qué versión llegó al consumidor. Las pruebas deberían contemplar tanto lecturas consecutivas como consultas realizadas desde sesiones diferentes.

## Una fotografía limitada de servicios cambiantes

Las mediciones se realizaron desde una ubicación de Estados Unidos en diciembre de 2026. Calvano había repetido las pruebas en noviembre con resultados equivalentes. El estudio permite describir el comportamiento observado durante esas ejecuciones, aunque las infraestructuras intermediarias pueden cambiar con el tiempo.

La consecuencia práctica es que una integración con agentes necesita observabilidad en ambos extremos. Registrar las operaciones solicitadas por el modelo y las peticiones recibidas por el origen permite investigar respuestas desactualizadas sin atribuir automáticamente el problema al razonamiento del asistente.
