---
translationId: uclm-cosmos-edge-ai-service-verification-20261214
lang: es
slug: uclm-cosmos-ia-local-verificacion-dispositivos
title: "La UCLM investigará cómo verificar las órdenes de una IA local antes de ejecutarlas"
description: "El proyecto COSMOS combina modelos pequeños y reglas explícitas para coordinar dispositivos en salud digital, agricultura e industria."
publishedAt: 2026-12-14
sourceName: "Escuela Superior de Informática de la UCLM"
sourceTitle: "Nuevo proyecto de investigación nacional COSMOS en el grupo ARCO"
sourceUrl: "https://esi.uclm.es/index.php/2026/12/14/proyecto-cosmos-edge-ai-arco/"
author: "Escuela Superior de Informática de la UCLM"
tags: ["castilla-la-mancha", "ia-aplicada", "iot", "verificacion"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

El grupo ARCO de la Universidad de Castilla-La Mancha investigará cómo coordinar sensores, servicios y equipos físicos mediante inteligencia artificial que se ejecute cerca de los dispositivos. La Escuela Superior de Informática de Ciudad Real presentó el 14 de diciembre el proyecto COSMOS, previsto hasta noviembre de 2029. Su propuesta de arquitectura concede al modelo de lenguaje la capacidad de formular un plan y somete ese plan a comprobaciones antes de que pueda producir un efecto físico. [Presentación del proyecto en la UCLM](https://esi.uclm.es/index.php/2026/12/14/proyecto-cosmos-edge-ai-arco/)

COSMOS plantea utilizar modelos de lenguaje pequeños para interpretar objetivos escritos en lenguaje natural y proponer combinaciones de servicios. Un motor de razonamiento simbólico evaluará esas propuestas aplicando conocimiento causal, reglas de seguridad, políticas del dominio y restricciones de privacidad. El motor podrá corregir o descartar un plan. La arquitectura prevista incorpora comprobaciones formales, ensayos en un entorno aislado y monitorización durante la ejecución. El equipo quiere mantener el procesamiento cerca de los dispositivos para limitar la necesidad de enviar datos sensibles a servidores externos. [Arquitectura anunciada por la UCLM](https://esi.uclm.es/index.php/2026/12/14/proyecto-cosmos-edge-ai-arco/)

Un ejemplo hipotético ayuda a entender el trabajo de integración. Una instrucción para regar una parcela puede traducirse en consultar un sensor, seleccionar una válvula y solicitar su apertura. Para evaluar la secuencia, el motor necesita conocer qué zona controla la válvula, cuándo se obtuvo la lectura y qué condiciones deben cumplirse para autorizar el riego. Si la lectura está caducada, el sistema necesita una respuesta prevista para ese estado. Representar esas condiciones de forma explícita permite ensayar el mismo caso con datos recientes, datos antiguos y un sensor desconectado, sin mover el equipo real.

También importa lo que ocurre después de aprobar un plan. Entre la comprobación inicial y el envío de una orden, un dispositivo puede perder la conexión o cambiar de estado. La monitorización durante la ejecución aborda ese intervalo. Para comprobar si el diseño funciona, un demostrador podría medir cuánto tarda el sistema en decidir, cuántas órdenes incompatibles con las reglas identifica y qué información queda disponible para reconstruir las decisiones. Son ejemplos de evaluación posibles, dado que la presentación describe la arquitectura y los objetivos del proyecto, todavía pendientes de validación.

El equipo, dirigido por Félix Jesús Villanueva y Xavier del Toro García, espera entregar una arquitectura de referencia, software de orquestación, modelos formales de servicios y herramientas de evaluación. La validación prevista abarca salud digital, agricultura inteligente e industria. Esos demostradores permitirán estudiar qué garantías se pueden expresar y comprobar en entornos con dispositivos y requisitos distintos. [Objetivos y calendario del proyecto](https://esi.uclm.es/index.php/2026/12/14/proyecto-cosmos-edge-ai-arco/)
