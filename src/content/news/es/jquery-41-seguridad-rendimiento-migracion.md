---
translationId: jquery-41-redos-deduplication-maintenance-20261117
lang: es
slug: jquery-41-seguridad-rendimiento-migracion
title: "jQuery 4.1: seguridad y rendimiento en el mantenimiento del frontend"
description: "La actualización corrige un bloqueo por expresiones regulares y optimiza la eliminación de duplicados, mientras 3.x pasa a recibir solo correcciones críticas."
publishedAt: 2026-11-17
sourceName: "Official jQuery Blog"
sourceTitle: "jQuery 4.1.0 and 3.8.0 Released: Passing the Torch"
sourceUrl: "https://blog.jquery.com/2026/11/17/jquery-4-1-0-and-3-8-0-released-passing-the-torch/"
author: "Redacción Conquense Dev"
tags: ["javascript", "jquery", "frontend", "security", "performance"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

El equipo de jQuery publicó el 17 de noviembre las versiones 4.1.0 y 3.8.0. La segunda será la última entrega de funcionalidades prevista para 3.x, que continuará recibiendo únicamente correcciones críticas de seguridad y errores. Para quienes mantienen aplicaciones existentes, la noticia plantea dos trabajos: revisar la exposición a fallos y preparar la actualización de dependencias. [Anuncio oficial](https://blog.jquery.com/2026/11/17/jquery-4-1-0-and-3-8-0-released-passing-the-torch/).

Una corrección compartida aborda un caso de denegación de servicio mediante expresiones regulares, conocido como ReDoS. El parche elimina una ambigüedad en el reconocimiento de escapes hexadecimales de los selectores. Una secuencia larga seguida de un carácter inválido podía provocar una exploración combinatoria de alternativas y bloquear la página. El cambio incluye una prueba que construye una entrada problemática y comprueba que su procesamiento termina antes de un segundo. Ese umbral pertenece al test; no constituye una garantía general de latencia. [Código y prueba de regresión](https://github.com/jquery/jquery/commit/d41cf7ddbdd1c48a0a4c577026f83731c451073e).

La lección para las pruebas es concreta: rechazar una entrada inválida no basta si hacerlo consume demasiado tiempo. Como recomendación editorial, los equipos que construyen selectores dinámicamente deberían revisar sus entradas y añadir casos adversos junto a los ejemplos funcionales. La posibilidad de explotación en una aplicación concreta requiere analizar cómo llegan esos valores al selector; la existencia del fallo no demuestra por sí sola esa exposición.

En rendimiento, 4.1 mejora la fase de eliminación de duplicados de `jQuery.uniqueSort`. Antes se utilizaban borrados repetidos y un array auxiliar; ahora se compactan los elementos con dos índices. Esa fase pasa de un peor caso cuadrático a un recorrido lineal con espacio adicional constante, conservando el orden y la modificación del resultado en el mismo contenedor. La distinción importa: la operación mantiene una ordenación previa, por lo que sería incorrecto atribuir complejidad lineal a toda la función. [Implementación del cambio](https://github.com/jquery/jquery/commit/35789e7687d31512072098ce0d826079904938d2).

Para preparar el salto de versión, conviene separar la actualización de cualquier refactorización amplia. La guía oficial documenta incompatibilidades introducidas en 4.0, entre ellas APIs retiradas, cambios en la asignación de unidades CSS y un punto de entrada específico para usar la factoría con entornos como JSDOM. Son aspectos relevantes para evitar que una suite falle por la configuración de carga antes de comprobar el comportamiento real de la interfaz. [Guía de actualización](https://jquery.com/upgrade-guide/4.0/).

Una estrategia razonable consiste en registrar primero los recorridos críticos, actualizar en un entorno de prueba y resolver los avisos de jQuery Migrate. Su versión de desarrollo proporciona diagnósticos que la compilación comprimida no muestra. La guía recomienda retirar después la herramienta y volver a verificar la aplicación. Así, el criterio de cierre puede ser observable: formularios, eventos y peticiones siguen funcionando sin depender permanentemente de una capa de compatibilidad. [Procedimiento recomendado](https://jquery.com/upgrade-guide/4.0/).
