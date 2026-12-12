---
translationId: firefox-nav-bench-performance-test-design-20261207
lang: en
slug: firefox-nav-bench-navigation-performance-testing
title: "Mozilla introduces nav-bench: lessons from measuring navigation journeys"
description: "Firefox's new benchmark provides a starting point for tests that account for navigation, shared state, and measurement quality."
publishedAt: 2026-12-07
sourceName: "Mozilla"
sourceTitle: "A new navigation benchmark for Firefox"
sourceUrl: "https://blog.mozilla.org/performance/2026/12/07/a-new-navigation-benchmark-for-firefox/"
author: "Conquense Dev"
tags: ["frontend", "web-performance", "testing", "browsers"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 7, Mozilla explained nav-bench, a Raptor based benchmark that visits recordings of nine sites in one session. It combines full page loads and click driven navigation, calculating a score from SpeedIndex. The article also documents how instrumentation itself distorted results. [Mozilla's technical explanation](https://blog.mozilla.org/performance/2026/12/07/a-new-navigation-benchmark-for-firefox/).

For frontend teams, the practical implication is to review which journey their performance test represents. Opening a page from scratch answers one specific question. Entering, searching, viewing a result, and returning answers another. We suggest treating both scenarios as separate contracts, with explicit expectations and test data, particularly when an application combines initial rendering with navigation managed by JavaScript.

One example would be a store whose catalog loads correctly, but whose return journey from a product page retains too much state. A test limited to the first visit would not investigate that journey. Studying it would require fixing the search, the products visited, and the return point. Teams would also need to decide whether the browser starts with empty storage or a prepared session.

The design should separate conditions intended to remain constant from those whose variation matters. Browser version, screen dimensions, content, and execution machine can be recorded alongside the result. When a difference appears, the team then has context for deciding whether to investigate a code change or repeat the measurement under comparable conditions.

Our recommendation is to retain results for each step even when an overall score exists. When evaluating a router modification, teams need to know what happens when opening a route and returning to it. An aggregate helps reveal trends, but diagnosis requires connecting each observation to an action. A performance budget should state which specific experience it aims to protect.

We also suggest auditing the work performed by the test itself. Screenshots, data preparation, and log collection should have clear boundaries relative to the measured window. One useful check is to compare runs using different instrumentation and see whether the conclusion changes. That comparison does not replace profiling; it helps formulate the hypothesis to investigate more precisely.

To interpret laboratory results, document their coverage. Is an established connection being evaluated? Is there a cache? Is the server response recorded? These are legitimate choices, but they define the experiment's limits. Before translating an improvement into a promise for users, we suggest comparing it with product measurements under representative conditions.

The most approachable application for a small project would be to add one important journey to its existing checks. For example: homepage, search, detail, and return. Then record the conditions, repeat enough runs to understand variation, and save a trace when a meaningful difference appears. The value lies in being able to explain the result and use it to make an engineering decision.
