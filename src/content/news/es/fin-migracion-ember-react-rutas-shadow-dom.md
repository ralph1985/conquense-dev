---
translationId: fin-ember-react-routing-bridge-20261208
lang: es
slug: fin-migracion-ember-react-rutas-shadow-dom
title: "Cómo Fin migra de Ember a React una ruta a la vez"
description: "Fin combina Shadow DOM, dos enrutadores y un puente de eventos para migrar páginas a React mientras sus equipos siguen desplegando el producto."
publishedAt: 2026-12-08
sourceName: "Fin"
sourceTitle: "Building the React future we want, inside the Ember app we have"
sourceUrl: "https://fin.ai/blog/building-the-react-future-inside-the-ember-app"
author: "Pat O'Callaghan"
tags: ["frontend", "react", "ember", "arquitectura"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Fin ha trasladado su bandeja de entrada a una aplicación que funciona íntegramente en React. El paso forma parte de una migración desde Ember en una base de código que, al inicio del proyecto, rondaba los dos millones de líneas. Pat O’Callaghan, del equipo de Frontend Experience, explica que más de 30 equipos de producto desplegaban unas 45 veces al día. La estrategia consistió en dejar que cada equipo migrase páginas completas dentro de la aplicación existente y prepararlas para funcionar también en una aplicación independiente. [Artículo de ingeniería de Fin](https://fin.ai/blog/building-the-react-future-inside-the-ember-app).

El primer prototipo alojaba React en un `iframe`. El aislamiento de estilos venía de serie, pero los modales y los elementos flotantes quedaban confinados al marco. También surgieron problemas con React DevTools y con las visitas guiadas del producto, que no podían acceder al contenido del marco. El equipo pasó a montar React en el mismo documento, dentro de un Shadow DOM. Así pudo mantener un reset de CSS y una versión de Tailwind propios para React, mientras Ember conservaba los suyos. [Prototipos y aislamiento de estilos](https://fin.ai/blog/building-the-react-future-inside-the-ember-app).

El reparto de responsabilidades se aprecia al navegar. Ember conserva el control de la URL y delega en React Router al llegar a una ruta migrada. Si un enlace en esa página lleva a una ruta de Ember, el control vuelve al enrutador anfitrión. Las páginas React pueden usar sus propios cargadores de datos y parámetros de búsqueda. Durante el arranque reciben del anfitrión valores globales como el idioma y el tema. [Integración de los enrutadores](https://fin.ai/blog/building-the-react-future-inside-the-ember-app).

Las funciones compartidas, como las notificaciones o el registro de eventos de analítica, pasaban por un canal de publicación y suscripción. Cada evento nuevo requería la aprobación del equipo responsable de la migración, porque alguien tendría que retirar esa dependencia al implementar el servicio equivalente en React. Cuando la nueva aplicación ya ofrecía servicios de plataforma como las notificaciones y la observabilidad, las páginas que funcionaban dentro de Ember pudieron montarse en ella sin cambios en su código. La bandeja de entrada fue la primera en dar el salto, aunque el equipo había previsto dejarla para el final. [Puente de eventos y migración de la bandeja de entrada](https://fin.ai/blog/building-the-react-future-inside-the-ember-app).

El caso sugiere una forma de comprobar si una ruta está preparada para salir de su aplicación anfitriona. La misma página se puede probar en ambos montajes, abrir directamente con parámetros de búsqueda y recorrer mediante enlaces y el historial del navegador. Los servicios compartidos se pueden comprobar por separado, con especial atención a los eventos que aún requieren un consumidor en Ember. Esa lista de dependencias permite estimar el trabajo pendiente incluso cuando la página ya parece terminada dentro de la interfaz anterior.
