---
translationId: css-wrapped-listbox-feature-detection-20261208
lang: en
slug: css-wrapped-listbox-capability-detection
title: "New CSS controls pose a challenge: detecting behavior, not just syntax"
description: "CSS Wrapped 2026 highlights advances in native controls, but a CSSWG issue shows why accepting a property does not guarantee implementing all its variants."
publishedAt: 2026-12-08
sourceName: "Chrome for Developers"
sourceTitle: "CSS Wrapped 2026"
sourceUrl: "https://developer.chrome.com/blog/css-wrapped-2026"
author: "Conquense Dev Editorial"
tags: ["frontend", "css", "javascript", "accessibility", "testing"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 8, Chrome published CSS Wrapped 2026, a selection of 33 interface features added to the browser during the year. For component library maintainers, the overview raises a practical question: how to adopt native capabilities without confusing recognition of a property with support for every variation of its behavior. The catalog describes advances in Chrome; it does not guarantee compatibility across browsers. [Chrome announcement](https://developer.chrome.com/blog/css-wrapped-2026).

One example is customization of select controls in listbox mode, activated through multiple or a size greater than one. The interactive experience demonstrates how appearance: base-select works with these lists. It also presents focusgroup as a declarative mechanism for the roving tabindex pattern. Both proposals affect responsibilities that commonly fall to JavaScript code in components. [CSS Wrapped technical examples](https://chrome.dev/css-wrapped-2026/).

The compatibility problem is documented in an issue Bramus opened on December 1 in the CSS Working Group repository. Checking appearance: base-select does not distinguish between a browser that customizes dropdowns and one that also customizes listboxes. The proposed test constructs a temporary control and examines its layout and the contents of its options. This is a detection proposal, not a new guarantee provided by the standard. [CSSWG issue](https://github.com/w3c/csswg-drafts/issues/14915).

That distinction matters when migrating existing components. As an implementation principle, teams should first define the behavior their product needs and then check that specific capability. An overly broad condition can enable styles whose visual structure depends on functionality that is still missing. For a selection list, progressive enhancement should preserve an alternative that allows users to choose and submit values even when the advanced presentation disappears.

Accessibility adds another dimension. MDN's guide to keyboard widgets explains that roving tabindex requires moving focus and updating which element participates in Tab navigation. It also recommends retaining a visible indicator and coordinating keyboard and mouse interactions. Adopting a declarative solution requires checking how that experience is preserved. [MDN guide, updated June 2, 2025](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Keyboard-navigable_JavaScript_widgets).

A useful evaluation would test one representative component before changing an entire library. The trial should cover entering and leaving with Tab, internal navigation, selection, form submission, and operation without the visual enhancement. Beyond comparing screenshots, teams should observe focus and the resulting values. The decision to remove code would then rest on verified behavior and fewer maintenance responsibilities, rather than solely on a demonstration that works in the development browser.
