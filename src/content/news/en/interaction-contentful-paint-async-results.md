---
translationId: interaction-contentful-paint-async-ui-20261220
lang: en
slug: interaction-contentful-paint-async-results
title: "InteractionContentfulPaint measures when the results of an interaction appear"
description: "A Chromium API attributes visible changes to the interaction that caused them and helps measure asynchronous flows even when the URL stays the same."
publishedAt: 2026-12-20
sourceName: "Web Performance Calendar"
sourceTitle: "InteractionContentfulPaint – the powerful new performance API that may have escaped your notice this year"
sourceUrl: "https://calendar.perfplanet.com/2026/interaction-contentful-paint/"
author: "Conquense Dev Editorial"
tags: ["web-performance", "web-apis", "javascript", "chromium"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

A click on “Load more” can show a loading indicator almost immediately and still leave the user waiting for the results. Those two waits describe different problems. Interaction to Next Paint (INP) is based on the time until the next paint after the interaction. Finding out when the content the user clicked for actually appears requires looking at what happens afterward. In his December 20 Web Performance Calendar article, Barry Pollard covers `InteractionContentfulPaint`, an API that attributes contentful paints to the interaction that triggered them, even if the application stays at the same URL. [Barry Pollard’s article](https://calendar.perfplanet.com/2026/interaction-contentful-paint/)

## Attributing a paint to an interaction

An application can start a network request from an event handler, update the DOM when the response arrives, and load images afterward. Between those steps, the page might repaint because of an animation or work that began before the click. Chromium’s implementation tracks where asynchronous operations originated so it can associate content changes with the corresponding interaction. The entry exposes an `interactionId` and details about the largest contentful paint attributed to that interaction. An application can collect the entries with `PerformanceObserver`. [How attribution works](https://calendar.perfplanet.com/2026/interaction-contentful-paint/) · [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/InteractionContentfulPaint)

Attribution also matters when the URL does change. A candidate for the Largest Contentful Paint of an in-app navigation may appear before the router updates the address. If instrumentation groups entries solely by `navigationId`, that candidate can end up associated with the previous navigation. MDN recommends using the interaction identifier to link paints to the navigation that caused them. To check the integration, a team can reproduce a flow that changes the content before updating the URL and verify that the measurement retains the candidate. [MDN documentation on identifiers](https://developer.mozilla.org/en-US/docs/Web/API/InteractionContentfulPaint#using_navigationid_and_interactionid)

## What a product team can measure

To study “Load more,” a team could compare the initial response latency with the time until a visible result paints. If the first interval gets longer, a trace can help locate work blocking the main thread. If the second grows while the first stays stable, it is worth examining what happens between the request and the appearance of the results. The two intervals guide the investigation, and the trace helps verify the cause.

API support is limited to Chromium-based browsers, and it currently emits entries as the size of the painted content increases. A later update to a smaller element can fall outside the series. To use the data in production, track browser coverage and specify which result each measurement represents. The interface lets teams build metrics for a particular interaction and supplement their INP monitoring. [API limits](https://calendar.perfplanet.com/2026/interaction-contentful-paint/) · [MDN compatibility data](https://developer.mozilla.org/en-US/docs/Web/API/InteractionContentfulPaint#browser_compatibility)
