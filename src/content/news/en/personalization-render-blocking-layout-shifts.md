---
translationId: personalisation-render-blocking-layout-shift-20261221
lang: en
slug: personalization-render-blocking-layout-shifts
title: "Personalization without layout shifts: the cost of delaying the first render"
description: "A practical case explores how blocking=\"render\" can prevent shifts when personalized content is inserted and what it means for loading times."
publishedAt: 2026-12-21
sourceName: "Web Performance Calendar"
sourceTitle: "Web Personalisation above the fold without the Layout Shift cost"
sourceUrl: "https://calendar.perfplanet.com/2026/web-personalisation-above-the-fold-without-the-layout-shift-cost/"
author: "Ian Duffy"
tags: ["web-performance", "javascript", "frontend", "core-web-vitals"]
readingTime: 4
aiDisclosure: "AI-generated content."
---

Personalization can introduce a visual cost that routine tests do not always reveal. If a store displays a returning visitor’s recent searches above a banner, content added after loading can move that banner just as the visitor is about to click it. Ian Duffy examines this problem in Web Performance Calendar and presents an alternative based on a browser feature: `blocking="render"`.

The case matters because a synthetic test with a new visitor may not reproduce the state of someone returning with saved data. A page can appear stable in the lab and shift during a real session. A placeholder with suitable dimensions is one option, although it requires knowing or reserving the space even when personalized content is absent.

In the demonstration, the initial HTML includes an empty custom element. A small script, declared in the head with `async` and `blocking="render"`, reads `localStorage` and prepares the recent-search items. The browser can continue parsing HTML while it waits for the script, but delays the first paint until the script has executed. In that example, the content is already in place when the page appears, so it does not subsequently push the banner down.

The trade-off is explicit: avoiding the shift can delay what the visitor first sees. A slow download or a heavy script can worsen First Contentful Paint and Largest Contentful Paint. Duffy therefore recommends limiting blocking work and keeping the file small. There is no universal result: teams should compare both versions on representative devices and connections, including new and returning visits.

There are functional limits too. In the author’s Chrome tests, blocking ended at the first `await`, so it could not be used in that way to wait for a response obtained through `fetch()`. The article shows a static JSON import in a module as an alternative. The author also notes that the script and the structure it modifies must be in the initial HTML, a condition less suited to pages that rely entirely on client-side rendering.

The mechanism has other uses: a `link` with `rel="expect"` can wait until the parser finds an identified element in the document. According to the article, Firefox 162 joined existing Chrome and Safari support; teams should still check compatibility for the browsers their audiences use.

The practical lesson is to measure stability and speed together. Before blocking rendering, it is worth comparing the option of reserving space and checking that the content remains usable if the script fails or the feature is unavailable.
