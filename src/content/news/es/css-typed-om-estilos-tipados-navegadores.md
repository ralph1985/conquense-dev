---
translationId: css-typed-om-baseline-integration-20261214
lang: es
slug: css-typed-om-estilos-tipados-navegadores
title: "CSS Typed OM alcanza Baseline y simplifica el manejo de estilos desde JavaScript"
description: "Los navegadores principales ya exponen valores CSS como objetos tipados. Las unidades, la cascada y la compatibilidad determinan dónde compensa usarlos."
publishedAt: 2026-12-14
sourceName: "web.dev"
sourceTitle: "New to the web platform in November"
sourceUrl: "https://web.dev/blog/web-platform-11-2026"
author: "Jeremy Wagner"
tags: ["css", "javascript", "apis-web", "interoperabilidad"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

CSS Typed Object Model (CSS Typed OM) ya figura como Baseline Newly available, según el repaso de la plataforma web que Jeremy Wagner publicó en web.dev el 14 de diciembre. La incorporación de Firefox 161 al soporte que ya ofrecían Chromium y Safari permite usar una API común para leer y escribir ciertos valores CSS desde JavaScript con objetos tipados. El cambio interesa especialmente a editores visuales y componentes que recogen medidas, ajustan estilos en respuesta a una acción y necesitan conservar las unidades de esos valores. [Novedades de la plataforma web](https://web.dev/blog/web-platform-11-2026) · [Notas de Firefox 161](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/161)

Con las interfaces tradicionales, un script recibe valores como `24px` y puede acabar separando manualmente el número de la unidad. Con Typed OM, una longitud simple puede llegar como `CSSUnitValue`, con `value` y `unit` por separado. Las funciones `CSS.px()` y `CSS.em()` permiten construir valores con la unidad explícita al escribir. Por ejemplo, un editor de componentes puede sumar dos píxeles a un ajuste expresado en píxeles durante un gesto de arrastre y guardar el resultado como un valor CSS. El mismo control puede conservar `auto` como modo de edición independiente, porque una palabra clave se representa como `CSSKeywordValue`. [Guía de CSS Typed OM de MDN](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)

Elegir la interfaz de lectura forma parte del diseño. `attributeStyleMap` accede a las declaraciones en línea del elemento y permite modificarlas. `computedStyleMap()` devuelve los valores calculados tras aplicar la cascada. Un inspector puede necesitar ambas vistas para mostrar por separado el ajuste que hizo el usuario y el valor que resulta de combinarlo con las hojas de estilo. Para guardar una configuración editable, conviene recordar que el valor calculado puede haber cambiado de unidad y que la representación del navegador puede normalizar la sintaxis introducida. [Referencia de `attributeStyleMap`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/attributeStyleMap) · [Serialización de valores CSS](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Object_Model/CSS_value_serialization)

El soporte común cubre un conjunto concreto de interfaces. El repaso de web.dev indica que las interfaces de color como `CSSColorValue` y `CSSRGB` siguen pendientes en los navegadores. Las expresiones numéricas compuestas también requieren su propio tratamiento, ya que el código que lee una propiedad puede recibir una representación matemática en vez de una cantidad con una sola unidad. Las pruebas de un editor de tamaños pueden incorporar casos como `auto`, porcentajes y `calc(100% - 1rem)` junto con longitudes sencillas. [Estado de compatibilidad](https://web.dev/blog/web-platform-11-2026) · [Tipos de valores en MDN](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Typed_OM_API)

Para un producto que admite versiones anteriores de los navegadores, una integración pequeña puede probar la ruta tipada y conservar la interfaz de cadenas donde haga falta. Las comprobaciones pueden comparar el estilo que termina aplicándose a un componente con cada ruta. Así, el código compartido trabaja con unidades explícitas allí donde las necesita y mantiene las decisiones de compatibilidad en el punto de acceso al navegador.
