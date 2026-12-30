---
translationId: aws-esc-preflight-partition-aware-iac-20261223
lang: es
slug: aws-preflight-infraestructura-codigo-particiones
title: "AWS lleva la comprobación de infraestructura entre particiones al pipeline"
description: "esc-preflight revisa planes de Terraform y plantillas de AWS para detectar dependencias de la partición comercial antes de desplegar en la nube soberana europea."
publishedAt: 2026-12-23
sourceName: "AWS Architecture Blog"
sourceTitle: "Building partition-aware infrastructure as code for the AWS European Sovereign Cloud"
sourceUrl: "https://aws.amazon.com/blogs/architecture/building-partition-aware-infrastructure-as-code-for-the-aws-european-sovereign-cloud/"
author: "Jonas Bürkel y Ben Freiberg"
tags: ["aws", "terraform", "ci-cd", "infraestructura"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

AWS presentó el 23 de diciembre `esc-preflight`, una herramienta de código abierto para revisar infraestructura como código antes de desplegar en AWS European Sovereign Cloud. Esta nube pertenece a una partición con cuentas, identidades y endpoints propios. Un proyecto puede compartir módulos de Terraform o componentes de AWS CDK entre los dos entornos y aun así generar una plantilla incompatible con el destino. Un identificador de recurso con el prefijo comercial, por ejemplo, puede quedar integrado en la salida de una dependencia que el equipo apenas tiene que tocar. [AWS Architecture Blog](https://aws.amazon.com/blogs/architecture/building-partition-aware-infrastructure-as-code-for-the-aws-european-sovereign-cloud/)

El escáner examina planes de Terraform, plantillas de CloudFormation o la salida que sintetiza CDK. Trabajar con esos artefactos permite revisar lo que la herramienta de despliegue recibirá después de evaluar variables y dependencias. El repositorio distingue un modo que consulta información pública y otro que, con permisos de lectura, comprueba aspectos de la cuenta de destino. Una revisión pública puede detectar un servicio incompatible. La comprobación de cuenta añade información sobre elementos como cuotas y zonas de disponibilidad. En Terraform, el plan debe corresponder al entorno que se quiere revisar, porque puede contener valores que el proveedor ya ha resuelto. [Repositorio de esc-preflight](https://github.com/aws-samples/sample-esc-preflight)

La separación también afecta a la identidad del pipeline. AWS propone que cada trabajo de despliegue obtenga credenciales temporales de su propia partición mediante OpenID Connect. Para Terraform, el diseño mantiene un estado por partición en su entorno correspondiente. El estado registra los recursos que administra Terraform y se utiliza para preparar cambios posteriores. Si un único estado abarca los dos destinos, una operación puede necesitar acceso a ambos, incluso cuando el cambio solo afecta a uno. La ubicación del ejecutor de CI también importa si los despliegues deben seguir funcionando durante una interrupción de la partición comercial. [Diseño de identidad y estado de AWS](https://aws.amazon.com/blogs/architecture/building-partition-aware-infrastructure-as-code-for-the-aws-european-sovereign-cloud/)

Las imágenes de contenedor ilustran otra dependencia que merece quedar explícita. Si ambos entornos necesitan la misma compilación, el pipeline puede copiarla entre registros por su digest, el identificador de su contenido. Una etiqueta puede llegar a apuntar a otra imagen. Usar el digest permite comprobar que la imagen promovida corresponde a la que pasó las pruebas. [Procedimiento de promoción de AWS](https://aws.amazon.com/blogs/architecture/building-partition-aware-infrastructure-as-code-for-the-aws-european-sovereign-cloud/)

Para un equipo que mantiene esta infraestructura, una revisión de cambios puede recorrer toda la cadena con preguntas concretas. ¿Qué recursos aparecen en el plan de cada destino? ¿Qué identidad ejecutará el despliegue y en qué entorno vivirá su estado? ¿Desde dónde se obtiene la imagen y cómo se verifica su contenido? Las respuestas quedan repartidas entre el plan, la configuración de CI y el registro de contenedores. Revisarlas juntas permite detectar una dependencia del entorno comercial antes de que se convierta en un fallo de despliegue.
