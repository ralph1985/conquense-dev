---
translationId: mobile-lcp-candidate-attribution-20261212
lang: en
slug: measuring-mobile-lcp-candidate-elements
title: "Measuring mobile LCP means identifying which element determines it on each visit"
description: "An analysis of synthetic tests shows why a consent notice, a text block, or the main image can determine LCP on the same page."
publishedAt: 2026-12-12
sourceName: "Web Performance Calendar"
sourceTitle: "Why is mobile LCP so hard to measure? And what can you do about it?"
sourceUrl: "https://calendar.perfplanet.com/2026/why-is-mobile-lcp-so-hard-to-measure/"
author: "Tammy Everts"
tags: ["web-performance", "frontend", "core-web-vitals", "testing"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

An e-commerce page can record its product image as Largest Contentful Paint (LCP) on one phone and a consent notice on another. Tammy Everts examines this variation in Web Performance Calendar, drawing on synthetic tests of US retail sites. Her review puts the share of origins with good mobile LCP at 67.4% in the November 2026 data, compared with 79.9% on desktop. The threshold is 2.5 seconds or less at the 75th percentile for each group. Investigating a particular result requires knowing which element produced the measurement. [Tammy Everts’s analysis](https://calendar.perfplanet.com/2026/why-is-mobile-lcp-so-hard-to-measure/)

### The candidate depends on the visit

LCP records when the largest eligible element in the visible area is painted. On a product page, a short screen can place the photo below the fold and make the title the measured element. A notice that appears late may take up enough space to determine LCP on another visit. The timing of the first interaction also matters, because the browser stops recording candidates when the user starts interacting. A single lab result reproduces one combination of screen, page state, and behavior. [How the LCP element is selected](https://calendar.perfplanet.com/2026/why-is-mobile-lcp-so-hard-to-measure/)

To diagnose a regression, a team can group real-user measurements by template and identify which component produced LCP, using stable labels such as “product photo” or “consent notice.” Suppose the 75th percentile worsens just after a change to the consent form. Comparing equivalent visits with and without the notice visible helps establish whether the candidate has changed. If visits where the photo is still the candidate also worsen, that cohort gives the team a way to investigate its own delay. The field report helps determine which states to reproduce in the lab. [Debugging performance in the field](https://web.dev/articles/debug-performance-in-the-field)

### From the element to the source of the delay

When the candidate is an image with an associated resource, the time to LCP can be broken down into the wait for the document’s first byte, the wait before the download starts, the download itself, and the wait before the element is painted. A trace might show, for example, that the photo is already cached and its display is still waiting for JavaScript to update the interface. That finding directs the investigation toward rendering. If the long phase is the wait before the download begins, the question becomes when the browser discovers the URL. Measuring the candidate and the dominant phase makes it possible to test a change on the kind of visit that actually needs it. [web.dev’s LCP optimization guide](https://web.dev/articles/optimize-lcp)
