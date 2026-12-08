---
translationId: firefox162-native-navigation-architecture-20261208
lang: en
slug: firefox-162-native-transitions-multipage-architecture
title: "Firefox 162 expands the options for modernizing multipage websites"
description: "Cross-document transitions can improve navigation while preserving independent pages. Adoption requires testing accessibility, loading, and real behavior."
publishedAt: 2026-12-08
sourceName: "Mozilla — MDN Web Docs"
sourceTitle: "Firefox 162 release notes for developers (Stable)"
sourceUrl: "https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162"
author: "Conquense Dev Editorial"
tags: ["frontend", "firefox", "browser-apis", "web-architecture", "accessibility"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

Firefox 162, released on December 8, 2026 according to Mozilla, introduces visual transitions between documents on the same origin. The change is relevant to teams maintaining multipage websites: it allows them to explore visually continuous navigation while keeping documents separate. The release notes also describe mechanisms for coordinating rendering, an important consideration when a transition needs content to be ready on the destination page. [Mozilla release notes](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162).

The mechanism starts with an explicit choice on both pages. The current page and the next one must enable the transition through `@view-transition` with `navigation: auto`. The browser captures representations of the views and coordinates the change during navigation. MDN's guide distinguishes this process from the one used within a single-page application, where JavaScript requests a transition around a DOM update. [How the API works](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using).

The configuration has specific boundaries. Documents must share an origin, and the rule includes conditions concerning navigation type and who initiates it; adding CSS alone does not animate every move between addresses. In addition, `navigation: none` allows a document to opt out. These conditions suggest starting with a limited journey, such as moving from a listing to a detail page, before extending the behavior throughout a website. [CSS rule reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition).

The architectural consequence is an opportunity, rather than a universal recommendation: a team can evaluate improvements in continuity without first migrating its routing. For a documentation portal or catalog, we suggest comparing a small transition with existing navigation. The useful question is whether it helps people recognize the relationship between pages and preserves a clear response when the network is slow. A smooth demonstration using local data does not settle that evaluation.

Validation should cover direct links, reloading, history, and keyboard navigation. It is also sensible to check what happens when an image is missing, content height changes, or the user requests reduced motion. These are proposed product tests, not results measured by Mozilla. Animation should accompany understandable navigation and keep the content needed to continue the task visible.

To decide whether to adopt the feature, we recommend recording errors and timings along a representative journey before and after the change, separating visual impressions from loading measurements. The announcement does not establish a percentage performance improvement for applications. Its practical contribution is to open another design option that each team can assess against its requirements, browser support matrix, and maintenance cost.
