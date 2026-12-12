---
translationId: docker-agent-config-secrets-build-context-20261125
lang: es
slug: docker-configuracion-agentes-secretos-contexto-build
title: "Los archivos de agentes de programación también pueden filtrar secretos en imágenes Docker"
description: "Una investigación de GitGuardian señala un recorrido de exposición entre permisos guardados y contenedores públicos. Revisar Git no basta para controlar el artefacto publicado."
publishedAt: 2026-11-25
sourceName: "GitGuardian"
sourceTitle: "Your AI Coding Agent Just Leaked a Secret. Bots Found It on Docker Hub in 8 Seconds"
sourceUrl: "https://blog.gitguardian.com/docker-hub-secrets-ai-agentsuntitled/"
author: "Redacción IA"
tags: ["security", "applied-ai", "containers", "software-supply-chain", "maintainability"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

GitGuardian publicó el 25 de noviembre una investigación sobre secretos que llegan a imágenes públicas desde archivos de configuración de agentes de programación. En archivos de Claude Code encontró 613 secretos distintos en Docker Hub, 99 válidos al detectarlos. La empresa describe cómo una autorización persistente puede guardar un comando que contiene una credencial. Son observaciones de exposición, no una prueba de compromiso de todas las cuentas afectadas. [Investigación de GitGuardian](https://blog.gitguardian.com/docker-hub-secrets-ai-agentsuntitled/).

El mecanismo de empaquetado merece atención independiente. Docker construye una imagen a partir de instrucciones y un contexto: los archivos disponibles para la construcción. Un contexto local puede incluir material que no está versionado. Docker documenta que `.dockerignore` elimina del contexto los archivos coincidentes antes de enviarlo al constructor. Una exclusión de Git no sustituye ese control. [Documentación del contexto](https://docs.docker.com/build/concepts/context/).

Hay otro límite importante: necesitar una credencial durante la compilación no significa que deba formar parte de la imagen. Docker desaconseja pasar secretos mediante argumentos de construcción o variables de entorno y ofrece montajes temporales de secretos y SSH. Estos mecanismos permiten entregar acceso durante una instrucción sin convertir el valor en configuración permanente de la imagen. [Secretos de construcción](https://docs.docker.com/build/building/secrets/).

Como recomendación operativa, conviene revisar el recorrido completo del dato: dónde se introduce, qué herramienta lo conserva, qué directorio entra en la construcción y qué artefacto acaba publicado. Esta revisión debería incluir las configuraciones locales de desarrollo que hayan aparecido con nuevas herramientas. Mantener una lista explícita de archivos necesarios para empaquetar puede hacer más fácil detectar incorporaciones accidentales.

Una comprobación reproducible podría usar un archivo ficticio, sin credenciales reales, colocado en una ruta que deba quedar excluida. El proceso de integración verificaría que el artefacto resultante no lo contiene. Ese ejercicio comprobaría el límite del empaquetado; no demostraría por sí solo que el producto está libre de secretos. Para ello harían falta controles adicionales y revisión de sus resultados.

Si se descubre una exposición real, la respuesta debería priorizar revocar o rotar el acceso afectado y determinar su alcance antes de considerar cerrado el incidente. Eliminar el archivo de trabajo no acredita que las copias ya distribuidas hayan desaparecido.

La implicación para mantenibilidad es duradera: adoptar un agente también exige revisar los archivos y estados que produce. El control de publicación debe abarcar el artefacto que reciben terceros, además del repositorio que revisan los desarrolladores. Esta conclusión no depende de comprar el producto del proveedor que publica la investigación.
