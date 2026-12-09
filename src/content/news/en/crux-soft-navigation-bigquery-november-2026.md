---
translationId: crux-november-soft-navigation-bigquery-20261208
lang: en
slug: crux-soft-navigation-bigquery-november-2026
title: "CrUX expands navigation data for analyzing SPA performance"
description: "The November dataset adds FCP and navigation types to BigQuery, helping teams examine full page loads alongside internal transitions."
publishedAt: 2026-12-08
sourceName: "Google Chrome for Developers"
sourceTitle: "Release notes — Chrome UX Report — November 2026"
sourceUrl: "https://developer.chrome.com/docs/crux/release-notes"
author: "AI Editorial"
tags: ["frontend", "javascript", "web-performance", "browser-apis", "observability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

The November Chrome UX Report update, published on December 8, adds experimental First Contentful Paint and navigation type data that include soft navigations to BigQuery. These fields had already been available in the CrUX APIs since the previous month. The addition makes it easier to analyze traditional entries alongside internal transitions in JavaScript applications. [CrUX release notes](https://developer.chrome.com/docs/crux/release-notes).

The technical problem arises when an application changes screens without loading another HTML document. Users experience a new page, while much traditional instrumentation continues to observe the same document. Chrome describes a soft navigation through a user interaction, a visible URL change and a painted update. It also acknowledges that this definition can produce false positives or negatives. [Measurement documentation](https://developer.chrome.com/docs/web-platform/soft-navigations).

The signals deserve separate treatment. FCP identifies the first appearance of content; LCP approximates when the main content appears; INP observes responsiveness to interactions; and CLS measures visual stability. Furthermore, the CrUX BigQuery dataset aggregates data by origin, so detailed diagnosis by screen may require a site's own real user measurement. [Metrics methodology](https://developer.chrome.com/docs/crux/methodology/metrics).

The variants that include these transitions remain experimental. Google is retaining stable scores during their evaluation and is targeting graduation in May 2027, subject to feedback. Having additional data therefore does not mean every report has already changed its definition. [Explanation of the experiment](https://web.dev/blog/crux-experimental-soft-navs).

As a practical application, a team could maintain two parallel series in its dashboard: the stable definition and the experimental one. Each chart should identify its population, period and navigation type. This would make it easier to investigate whether a difference reflects a real optimization, a different mix of visits or a change in measurement methodology. This is an analytical recommendation, rather than an announced result for a particular product.

It would also be reasonable to select representative journeys before modifying the router: entering a detail page directly, reaching it from a listing and returning through browser history. If a transition receives a favorable value but leaves controls blocked or essential content pending, the team needs to investigate that experience through traces and functional tests.

The lesson for frontend architecture is specific: performance should be evaluated across the journeys people actually use. This expansion provides another tool for doing so, but an aggregate number cannot establish that an SPA is superior to a multipage website. An architecture decision still needs context about accessibility, operational complexity and the behavior of critical screens.
