---
translationId: azure-storage-staged-security-scans-20261221
lang: es
slug: azure-storage-escaneos-seguridad-despliegue-gradual
title: "Azure aplica despliegues graduales a los escaneos de seguridad tras su caída"
description: "Una revisión de Microsoft explica cómo un escaneo interno activó un fallo latente y por qué las tareas de diagnóstico también necesitan límites."
publishedAt: 2026-12-21
sourceName: "CSO Online"
sourceTitle: "Security testing tripped Azure during mid-December Microsoft outages"
sourceUrl: "https://www.csoonline.com/article/4263809/security-testing-tripped-azure-during-mid-december-microsoft-outages.html"
author: "Shweta Sharma"
tags: ["sistemas-distribuidos", "cloud", "seguridad", "fiabilidad", "azure"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Microsoft ha extendido los controles de despliegue gradual a sus escaneos de seguridad después de que una de esas tareas provocara una interrupción de Azure Storage. El escaneo interno y autorizado activó un defecto latente en el Host Agent, el servicio que supervisa el estado de cada servidor. Cuando ese agente se detiene de forma inesperada, Azure retira el servidor del servicio hasta comprobar que puede operar con seguridad. El mecanismo protege los datos, pero si se activa en varios servidores a la vez, también puede dejar temporalmente inaccesibles los recursos de almacenamiento que atienden. [Cobertura de CSO Online](https://www.csoonline.com/article/4263809/security-testing-tripped-azure-during-mid-december-microsoft-outages.html) · [Informe de Microsoft](https://azure.status.microsoft/en-us/status/history?trackingId=YG6T-SK8)

El impacto comenzó a las 17:20 UTC del 13 de diciembre. El escaneo terminó aproximadamente una hora después, pero había dejado inestable el agente en parte de la infraestructura. El acceso a más del 99,9 % de los datos afectados volvió a las 04:30 UTC del día 14. Los últimos recursos de almacenamiento se recuperaron a las 11:55 UTC. Microsoft registró algún impacto en 57 regiones públicas, con un máximo del 10 % de los nodos de almacenamiento afectados en cada región. Servicios como máquinas virtuales y bases de datos también sufrieron interrupciones por su dependencia del almacenamiento. Según Microsoft, la durabilidad de los datos se mantuvo durante el incidente. [Cronología y alcance](https://azure.status.microsoft/en-us/status/history?trackingId=YG6T-SK8)

Para recuperar la capacidad, los ingenieros probaron primero en unos pocos servidores un procedimiento que limpiaba el estado interno del agente y lo reiniciaba sin reiniciar toda la máquina. Tras comprobar que esos servidores se mantenían sanos, ampliaron la operación por lotes. La automatización necesitó ajustes y hubo problemas de herramientas y permisos antes de que el equipo pudiera recuperar varios clústeres en paralelo. La secuencia ilustra un requisito concreto de los procedimientos de recuperación. Además de validar el comando, un ensayo puede comprobar si el equipo tiene los permisos para ejecutarlo a escala y puede limitar el tamaño de cada lote mientras quedan réplicas en servicio. [Procedimiento de recuperación de Microsoft](https://azure.status.microsoft/en-us/status/history?trackingId=YG6T-SK8)

En Azure, el escaneo se trataba como una evaluación operativa y quedaba fuera de las protecciones de despliegue porque no modificaba la infraestructura. Microsoft indica que estas tareas comenzarán ahora con un alcance reducido y se ampliarán progresivamente entre zonas de disponibilidad y regiones. Para los equipos de plataforma, el caso aporta un criterio para clasificar tareas periódicas como escaneos o diagnósticos. El riesgo depende también de cuántos componentes pueden reaccionar a la misma operación al mismo tiempo. Observar los primeros destinos y poder detener la expansión permite detectar ese efecto antes de extender la tarea al resto de la infraestructura. [Medidas posteriores al incidente](https://azure.status.microsoft/en-us/status/history?trackingId=YG6T-SK8)
