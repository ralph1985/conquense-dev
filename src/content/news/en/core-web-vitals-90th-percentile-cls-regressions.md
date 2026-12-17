---
translationId: web-vitals-cls-p90-publisher-audit-20261214
lang: en
slug: core-web-vitals-90th-percentile-cls-regressions
title: "A publisher finds a layout regression its performance report missed"
description: "An audit of mobile traffic shows how P90 and the share of affected views expose layout shifts that stay below the radar at P75."
publishedAt: 2026-12-14
sourceName: "Web Performance Calendar"
sourceTitle: "P75 is for Google, P90 is for the product"
sourceUrl: "https://calendar.perfplanet.com/2026/p75-is-for-google-p90-is-for-the-product/"
author: "Joan Leon"
tags: ["frontend", "web-performance", "core-web-vitals"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

For eight days, a third-party pop-up shifted a digital publisher's content when it appeared on mobile devices. Between 15% and 21% of page views fell into the poor visual stability category. The regular report continued to show a good result. In an audit published on December 14, consultant Joan Leon reconstructed the incident using real-user measurements. The 75th percentile for Cumulative Layout Shift (CLS) ranged from 0.02 to 0.07, while the 90th percentile was around 0.75. The publisher was unnamed and some figures were rounded. [Web Performance Calendar audit](https://calendar.perfplanet.com/2026/p75-is-for-google-p90-is-for-the-product/)

CLS summarizes visual instability using the worst burst of unexpected content shifts. Google evaluates Core Web Vitals at the 75th percentile and considers a CLS of 0.1 or lower good. If measurements are sorted from lowest to highest, P75 marks a point about three quarters of the way through the observations. A regression concentrated in less than a quarter of page loads can leave that point in the green. P90 takes a reading farther up the distribution and can pick up the deterioration. The share of loads above a threshold adds a separate measure of how widespread the problem is. [CLS definition and thresholds](https://web.dev/articles/cls)

Public histograms from the Chrome UX Report (CrUX) can provide an approximate P90 category. If the shares of good loads and loads that need improvement add up to clearly less than 90%, that percentile falls in the poor category. With three bins, the histogram can only provide a category estimate. Near the cutoff, the estimate becomes less reliable. A rolling 28-day window can also dilute an eight-day incident. First-party telemetry makes it possible to calculate the percentile from a single day's observations and filter by section or device, provided the segment has enough traffic. [Histogram and worked example](https://calendar.perfplanet.com/2026/p75-is-for-google-p90-is-for-the-product/)

The audit also showed the operational cost of looking farther up the distribution. For the LCP loading metric, a single-day rule would have opened five alerts that the author could not tie to a known incident. Requiring two consecutive days would have left two alerts. With the same persistence rule, the pop-up would have triggered a CLS alert on the second day. That comparison helps determine what each dashboard should measure. P75 preserves a common benchmark. A segmented P90, read alongside sample size and the share of affected views, helps frontend teams investigate localized regressions that warrant attention. [Audit results and alert rules](https://calendar.perfplanet.com/2026/p75-is-for-google-p90-is-for-the-product/)
