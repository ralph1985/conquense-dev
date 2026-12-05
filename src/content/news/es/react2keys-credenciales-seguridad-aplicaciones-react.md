---
translationId: react2keys-credential-lifecycle-response-20261130
lang: es
slug: react2keys-credenciales-seguridad-aplicaciones-react
title: "React2Keys: la seguridad de una aplicación continúa después del parche"
description: "Una campaña contra servidores vulnerables plantea una lección práctica: actualizar dependencias y recuperar el control de las credenciales requieren verificaciones distintas."
publishedAt: 2026-11-30
sourceName: "CloudSEK"
sourceTitle: "React2Keys: AI-Powered React2Shell Campaign Steals 50,000+ AI, Cloud, Database, Payment, Registrar, and Crypto Keys from 19K+ Victims"
sourceUrl: "https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft"
author: "Redacción Conquense Dev"
tags: ["security", "react", "javascript", "cloud", "maintainability"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

CloudSEK publicó el 30 de noviembre una investigación sobre React2Keys. La compañía atribuye a esta campaña el robo de más de 50.000 credenciales de más de 19.000 víctimas mediante React2Shell. También describe el uso de servicios de IA para comprobar credenciales sustraídas. Son resultados de su investigación, no un censo independiente. [Informe de CloudSEK](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft).

El contexto técnico exige distinguir arquitecturas. El aviso original de React, publicado el 3 de diciembre de 2025, explica que CVE-2025-55182 permite ejecutar código sin autenticación mediante un fallo al decodificar solicitudes en el servidor. Una aplicación puede estar expuesta por admitir React Server Components aunque no haya implementado explícitamente funciones de servidor. Las aplicaciones cuyo código React funciona exclusivamente en el cliente quedan fuera del alcance descrito. El equipo recomienda actualizar los paquetes afectados. [Aviso del equipo de React](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components).

Para un equipo de ingeniería, la consecuencia práctica es separar dos preguntas: qué versión está ejecutándose y qué acceso conserva cualquier tercero. Un despliegue actualizado permite responder a la primera. La segunda necesita evidencias sobre identidades, permisos y actividad. Esta distinción sirve para organizar la respuesta: asignar responsables diferentes al despliegue y a la investigación evita que un cambio de dependencia cierre prematuramente todo el incidente.

Como referencia de diseño, el Information Security Manual australiano, en su edición de diciembre de 2026, recomienda credenciales temporales para aplicaciones y cargas de trabajo, gestionar centralmente las credenciales estáticas y utilizar identidades distintas entre aplicaciones y entornos. Para CI/CD, también propone limitar cada secreto a la tarea que lo necesita y rotarlo inmediatamente ante sospechas de compromiso. Estas medidas reducen las conexiones de confianza que una sola identidad puede abrir. [Information Security Manual](https://www.cyber.gov.au/sites/default/files/2026-11/Information%20security%20manual%20%28December%202026%29.pdf).

Una aplicación concreta de esos principios sería construir un inventario pequeño por servicio: responsable, entorno, identidad utilizada, recursos accesibles y procedimiento de revocación. El objetivo editorial que se desprende de este caso es convertir ese inventario en una herramienta operativa. Si nadie sabe quién puede invalidar una credencial, disponer de un gestor de secretos no resuelve por sí solo la coordinación durante una emergencia.

También conviene ensayar la recuperación en un entorno controlado: revocar una identidad de prueba, emitir su sustituta y comprobar que el servicio sigue funcionando sin aceptar la anterior. Esa prueba proporciona un criterio verificable para la mantenibilidad. En lugar de medir únicamente cuánto tarda el equipo en publicar una corrección, permite medir cuánto tarda en recuperar un estado de acceso conocido. Son recomendaciones de ingeniería derivadas del análisis, no resultados experimentales del informe.
