---
translationId: alphaproof-code-libsignal-maquina-20261216
lang: es
slug: alphaproof-code-verificacion-formal-libsignal-maquina
title: "Agentes de IA ayudan a verificar la seguridad de libsignal hasta el código máquina"
description: "Google DeepMind describe un flujo con Lean y agentes que prueba propiedades de seguridad sobre el ejecutable compilado de libsignal, con especificaciones revisadas por personas."
publishedAt: 2026-12-16
sourceName: "Google DeepMind"
sourceTitle: "Formally Verifying Signal’s Security at the Machine-Code Level"
sourceUrl: "https://deepmind.google/documents/36/Formal_Verification_of_Signal_6_1.pdf"
author: "Swarat Chaudhuri, Andrew Ferraiuolo, Anton Kovsharov, Tej Chajed, Sam Schlesinger, Karn Seth, Jonathan Katz, Charles  S."
tags: ["verificación formal", "seguridad", "IA aplicada", "Rust"]
readingTime: 5
aiDisclosure: "Contenido generado automáticamente con IA."
---

## Pruebas sobre el ejecutable, no solo sobre el código fuente

Google DeepMind publicó el 16 de diciembre un trabajo sobre AlphaProof Code, un sistema en el que personas y agentes de IA colaboran para verificar propiedades de seguridad mediante el asistente de pruebas Lean. El equipo lo aplicó a libsignal, la implementación de referencia del protocolo Signal, y afirma haber demostrado propiedades relevantes sobre su código máquina compilado sin modificar. El resultado interesa a la ingeniería de software porque apunta a una forma de reducir la distancia entre lo que se especifica como seguro y lo que finalmente ejecuta el procesador.

La verificación formal traduce requisitos a enunciados matemáticos y demuestra que un programa los satisface. A diferencia de las pruebas habituales, que ejercitan casos concretos, una demostración puede cubrir todos los comportamientos contemplados por la especificación. El reto es que elaborar modelos y pruebas formales para software de producción suele exigir mucho trabajo experto. Según el artículo, el proyecto generó alrededor de cuatro millones de líneas de Lean, a partir de unas 15.000 líneas de especificaciones específicas de Signal revisadas por personas y otras 15.000 líneas de semántica reutilizable para código máquina Arm.

El flujo separa tres responsabilidades. Primero, un agente redacta especificaciones bajo orientación humana; agentes revisores las critican y ayudan a comprobar que no sean vacías o demasiado débiles. La persona responsable resuelve ambigüedades y aprueba el texto que define qué propiedades se consideran válidas. Después, el sistema compila el código y lo representa con semántica formal para AArch64. Por último, agentes autónomos descomponen los objetivos y construyen pruebas, que Lean verifica con su núcleo. Un mecanismo comparador confirma que la prueba corresponde a una copia aislada de la especificación aprobada.

Esa distinción es central: los millones de líneas de demostración generadas por agentes no se aceptan por confianza en el modelo, sino porque el verificador de Lean valida cada paso. En cambio, la especificación sí forma parte de la base de confianza. Una prueba puede ser impecable y aun así no demostrar la intención humana si esa intención se expresó mal. El equipo probó sus especificaciones reintroduciendo cuatro vulnerabilidades corregidas anteriormente e inyectando decenas de errores sintéticos y realistas; informa que las especificaciones detectaron esas alteraciones dentro del alcance considerado.

El trabajo cubre propiedades como secreto hacia adelante, seguridad posterior a la vulneración y confidencialidad y autenticidad de mensajes frente a atacantes clásicos. También incluye garantías sobre conversaciones grabadas frente a futuros atacantes cuánticos, bajo los supuestos criptográficos del modelo. Los autores advierten que su semántica representa la ejecución sobre Arm de 64 bits con Linux, pero no verifica el hardware ni el sistema operativo. Por tanto, la garantía tiene un perímetro explícito: no equivale a demostrar que toda la plataforma sea segura.

Para equipos que mantienen software crítico, la lección técnica no es que la IA elimine la revisión especializada. El enfoque desplaza parte del esfuerzo desde escribir pruebas hacia redactar, cuestionar y mantener especificaciones fieles a los requisitos. También ofrece un patrón de colaboración: las personas fijan el significado de la seguridad y revisan la especificación; los agentes exploran y producen pruebas; un núcleo pequeño y verificable valida los resultados. El código de Lean se publicó en GitHub, lo que permite examinar el artefacto. El informe presenta un caso de gran escala, no una solución automática lista para cualquier repositorio.
