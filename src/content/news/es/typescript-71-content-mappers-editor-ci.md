---
translationId: typescript-71-stable-content-mappers-20261217
lang: es
slug: typescript-71-content-mappers-editor-ci
title: "TypeScript 7.1 lleva los componentes de archivo único al chequeo de tipos de tsc"
description: "Los content mappers conectan archivos como .vue o .astro con TypeScript y permiten comprobar desde la terminal los tipos del código incrustado."
publishedAt: 2026-12-17
sourceName: "Microsoft TypeScript Blog"
sourceTitle: "Announcing TypeScript 7.1"
sourceUrl: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/"
author: "Daniel Rosenwasser"
tags: ["typescript", "frontend", "tooling", "integracion-continua"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

TypeScript 7.1 ya está disponible en versión estable e incorpora los *content mappers*, extensiones que permiten al compilador analizar código JavaScript y TypeScript incrustado en otros formatos. Un componente de archivo único puede combinar una plantilla, un bloque de código y estilos. El servicio de lenguaje que usa el editor y la herramienta que comprueba tipos en la terminal han necesitado integraciones distintas para entender esa mezcla. La nueva versión del compilador ofrece un punto de integración que ambos pueden utilizar. [Anuncio de TypeScript 7.1](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)

El proyecto registra el paquete del mapper en `compilerOptions.contentMappers` dentro de `tsconfig.json`. El paquete puede declarar qué extensiones reconoce, y el equipo puede especificarlas en la configuración. Cuando un archivo entra en el programa a través de una importación o de la configuración del proyecto, TypeScript solicita al mapper una representación virtual y un mapa de posiciones. Con esa correspondencia, un error detectado en el código generado puede señalar el fragmento correspondiente del componente que el desarrollador tiene abierto. Microsoft muestra Vue, Astro y CSS Modules en un mismo proyecto y señala que algunos de los mappers del ecosistema todavía se distribuyen en versiones preliminares.

Activar el mapper implica ejecutar un programa externo. En la terminal, `tsc` exige `--runExternalCode`. En VS Code, la integración requiere que el espacio de trabajo sea de confianza y que se conceda permiso al mapper. Esa decisión también afecta a la integración continua. Incorporar el paquete al archivo de bloqueo da al equipo una versión concreta que revisar y reproducir. Si la comprobación procesa contribuciones externas, el entorno que ejecuta esas dependencias debe ajustarse a los permisos que necesita el trabajo. [Configuración y permisos de los content mappers](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/#content-mappers)

Una migración pequeña puede revelar dónde se comporta de forma diferente cada integración. Un proyecto de prueba con un componente válido y otro con un error de tipos deliberado permite comprobar si el editor y el comando de CI localizan el mismo fragmento. Conviene añadir un componente importado desde otro archivo y otro incorporado por `include`, ya que son dos maneras de entrar en el programa. Si el proyecto también usa módulos CSS, una referencia a una clase inexistente sirve para comprobar qué tipos aporta el mapper elegido.

La decisión de adopción depende de qué comprobaciones realiza hoy cada herramienta. Un framework puede ofrecer diagnósticos propios sobre sus plantillas o convenciones. Antes de retirar su comando de validación, el equipo puede ejecutar ambos recorridos sobre los mismos casos y revisar qué errores conserva cada uno. Un cambio de versión del mapper podrá volver a comprobarse con esos casos, tanto en el editor como en CI.
