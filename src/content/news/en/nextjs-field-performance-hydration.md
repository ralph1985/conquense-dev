---
translationId: nextjs-field-performance-client-boundaries-20261231
lang: en
slug: nextjs-field-performance-hydration
title: "Next.js on real phones: how much work does the page leave to the browser?"
description: "An analysis of CrUX and HTTP Archive links Server Component use to better mobile metrics and explains how to interpret the association."
publishedAt: 2026-12-31
sourceName: "Web Performance Calendar"
sourceTitle: "Next.js: fast on paper, slow in the field"
sourceUrl: "https://calendar.perfplanet.com/2026/next-js-fast-on-paper-slow-in-the-field/"
author: "Estela Franco"
tags: ["nextjs", "react", "web-performance", "core-web-vitals"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

Of the Next.js sites Estela Franco analyzed, 35% had good scores on all three mobile Core Web Vitals, compared with 53% across all sites. Among the 100,000 highest-traffic sites in the sample, the figures were 24% and 42%, respectively. The widest gap in that group was in Interaction to Next Paint (INP), which measures how long it takes for the response to an interaction to become visible. The analysis, published on December 31 in Web Performance Calendar, combines real-world data from the Chrome UX Report (CrUX) with crawl data from HTTP Archive. [Estela Franco’s analysis](https://calendar.perfplanet.com/2026/next-js-fast-on-paper-slow-in-the-field/)

A page can show its main content while still taking time to respond to the first tap. During hydration, React prepares client components to handle interactions on the HTML already on screen. That work shares the main thread with tasks that process the tap and update the display. In the App Router, the `"use client"` directive defines an entry point for client code and extends to the modules it imports. On a product detail page, for example, the purchase button may require client code while the description and specifications can stay in server components. The code boundary then follows what each part of the interface does.

To observe that boundary, Franco loaded home pages in headless Chrome and classified React elements according to whether they came from Server Components. Among sites that sent content in their initial HTML, 52% of those with at least a quarter of the measured elements coming from the server achieved good INP, compared with 35% of those below that cutoff. The share was also associated with better Largest Contentful Paint (LCP), which measures when the largest content element appears on screen. The 25% figure serves as a statistical cutoff in the analysis. Components were measured on the home page, while CrUX aggregates visits across the entire origin, and the mix of content sites and interactive applications may influence the result. [Methods and results](https://calendar.perfplanet.com/2026/next-js-fast-on-paper-slow-in-the-field/#data-and-methods)

Putting the findings to work starts with a specific route. A trace of the first use of a search box or a selector can show whether the interaction coincides with JavaScript evaluation or a costly interface update. Comparing the same route before and after moving some content to the server helps isolate the effect of the change. Real-user measurements, broken down by page when there is enough traffic, show whether visitors benefit. The device matters, too. In one of Franco’s tests on the same site and Wi-Fi network, LCP was 2.8 seconds on a laptop with CPU throttling and 6.3 seconds on a phone. The example shows how much the diagnosis can change when measurements come from the device where the interaction takes place. [Test on a real phone](https://calendar.perfplanet.com/2026/next-js-fast-on-paper-slow-in-the-field/)
