---
translationId: github-oauth-redirect-fragments-migration-20261130
lang: es
slug: github-oauth-callbacks-sin-fragmentos
title: "GitHub eliminará los fragmentos en callbacks OAuth: cómo preparar la migración"
description: "La restricción llegará en febrero de 2027 y exige revisar la conexión entre el callback de autorización y las rutas del frontend."
publishedAt: 2026-11-30
sourceName: "GitHub Changelog"
sourceTitle: "Deprecating redirect URI fragments for OAuth and GitHub Apps"
sourceUrl: "https://github.blog/changelog/2026-11-30-deprecating-redirect-uri-fragments-for-oauth-and-github-apps/"
author: "Conquense Dev"
tags: ["security", "oauth", "frontend", "maintainability"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

GitHub anunció el 30 de noviembre que, desde el 1 de febrero de 2027, rechazará las solicitudes OAuth cuyo URI de redirección contenga un fragmento, la parte introducida por `#`. Afecta a OAuth Apps y GitHub Apps en github.com; GitHub Enterprise Server queda fuera. Durante la transición aparecen advertencias en la configuración y en el acceso de usuarios. [Anuncio de GitHub](https://github.blog/changelog/2026-11-30-deprecating-redirect-uri-fragments-for-oauth-and-github-apps/).

El fundamento es anterior al anuncio: OAuth 2.0 establece que el endpoint de redirección no puede incluir un fragmento. El flujo de código de autorización utiliza ese endpoint para devolver el código al cliente. Conviene distinguir la dirección registrada para recibir la respuesta del destino que la aplicación desea mostrar después del acceso. Son responsabilidades diferentes dentro del recorrido del usuario. [RFC 6749, publicado en octubre de 2012](https://www.rfc-editor.org/rfc/rfc6749).

La actualización de seguridad del protocolo añade otro criterio relevante: comparar las direcciones registradas mediante coincidencia exacta, con una excepción para puertos de localhost en aplicaciones nativas, y evitar redirecciones abiertas. Por tanto, trasladar el destino a un parámetro que acepte cualquier URL tampoco sería una solución adecuada. [RFC 9700, publicado en enero de 2025](https://www.rfc-editor.org/rfc/rfc9700).

Como propuesta de implementación, un equipo puede establecer un callback dedicado, por ejemplo `/auth/github/callback`, y resolver después la navegación hacia la pantalla de trabajo. En una aplicación que use rutas como `/#/projects`, esto permite mantener el esquema de navegación mientras se revisa el punto de entrada de autorización. Antes de adoptar esa solución hay que comprobar que el alojamiento entrega correctamente el callback y que el código responsable puede procesar la respuesta.

La revisión debería comenzar por un inventario pequeño: dirección configurada en el proveedor, valor enviado al iniciar el acceso y comportamiento de la aplicación al regresar. Comparar esos tres elementos por entorno ayuda a localizar diferencias entre desarrollo, pruebas y producción. Una búsqueda del carácter `#` puede orientar el diagnóstico, pero merece revisar también las direcciones construidas dinámicamente y la configuración administrada fuera del repositorio.

Para validar la migración, proponemos probar el acceso desde una sesión nueva, la cancelación del consentimiento y el regreso a una pantalla interna. También resulta útil abrir directamente el callback y comprobar cómo responde ante una petición incompleta. Si existe un destino posterior al acceso, las pruebas deberían verificar que solamente se admiten destinos internos previstos por la aplicación.

Estas comprobaciones son recomendaciones editoriales de ingeniería, no requisitos adicionales anunciados por GitHub. Su utilidad consiste en convertir un ajuste de configuración en un cambio verificable: el acceso termina en una sesión válida, la navegación conserva el destino esperado y los errores ofrecen una recuperación comprensible. El criterio de cierre debería incluir ese recorrido completo, además de la actualización de la dirección registrada.
