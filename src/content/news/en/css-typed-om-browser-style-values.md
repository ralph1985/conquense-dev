---
translationId: css-typed-om-baseline-integration-20261214
lang: en
slug: css-typed-om-browser-style-values
title: "CSS Typed OM reaches Baseline and simplifies working with styles in JavaScript"
description: "Major browsers now expose CSS values as typed objects. Units, the cascade, and browser support determine where they are worth using."
publishedAt: 2026-12-14
sourceName: "web.dev"
sourceTitle: "New to the web platform in November"
sourceUrl: "https://web.dev/blog/web-platform-11-2026"
author: "Jeremy Wagner"
tags: ["css", "javascript", "web-apis", "interoperability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

CSS Typed Object Model (CSS Typed OM) is now listed as Baseline Newly available, according to Jeremy Wagner's December 14 web platform roundup on web.dev. Firefox 161 joins existing Chromium and Safari support, making a common API available for reading and writing certain CSS values from JavaScript as typed objects. The change is especially relevant to visual editors and components that measure values, adjust styles in response to an action, and need to preserve the units of those values. [Web platform roundup](https://web.dev/blog/web-platform-11-2026) · [Firefox 161 release notes](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/161)

With traditional interfaces, a script receives values such as `24px` and may end up separating the number from the unit manually. With Typed OM, a simple length can arrive as a `CSSUnitValue`, with separate `value` and `unit` properties. The `CSS.px()` and `CSS.em()` functions let scripts specify the unit when constructing values to write. A component editor could, for example, add two pixels to a setting expressed in pixels during a drag gesture and save the result as a CSS value. The same control can preserve `auto` as a separate editing mode because a keyword is represented as a `CSSKeywordValue`. [MDN guide to CSS Typed OM](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)

Choosing the read interface is part of the design. `attributeStyleMap` accesses an element's inline declarations and allows changes to them. `computedStyleMap()` returns values computed after the cascade has been applied. An inspector may need both views to show the user's adjustment separately from the value that results when it is combined with the stylesheets. When saving an editable configuration, bear in mind that the computed value may use a different unit and that the browser's representation can normalize the syntax the user entered. [`attributeStyleMap` reference](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/attributeStyleMap) · [CSS value serialization](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Object_Model/CSS_value_serialization)

Common support covers a specific set of interfaces. The web.dev roundup reports that color interfaces such as `CSSColorValue` and `CSSRGB` remain unavailable in browsers. Compound numeric expressions also need their own handling because code that reads a property may receive a mathematical representation instead of a quantity with a single unit. Tests for a size editor can include cases such as `auto`, percentages, and `calc(100% - 1rem)` alongside simple lengths. [Browser compatibility status](https://web.dev/blog/web-platform-11-2026) · [MDN value types](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Typed_OM_API)

For a product that supports older browser versions, a small integration can test the typed path and keep the string interface where needed. Tests can compare the style ultimately applied to a component by each path. This lets shared code work with explicit units where it needs them and keeps compatibility decisions at the point where it accesses the browser.
