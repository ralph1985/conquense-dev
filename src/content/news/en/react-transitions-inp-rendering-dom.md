---
translationId: react-transition-inp-render-commit-20261213
lang: en
slug: react-transitions-inp-rendering-dom
title: "When a React transition improves INP"
description: "An experiment with filterable lists shows how to distinguish React rendering costs from the work that blocks the browser during DOM updates."
publishedAt: 2026-12-13
sourceName: "Web Performance Calendar"
sourceTitle: "What startTransition can and can’t do for INP"
sourceUrl: "https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/"
author: "Tejas Kumar"
tags: ["react", "javascript", "web-performance"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

A list that filters as you type can respond slowly for two reasons that call for different changes. React may spend too much time computing the next view, or the browser may be busy while changes are applied to the document. Tejas Kumar isolated both costs in a test published by Web Performance Calendar on December 13. With `startTransition`, median Interaction to Next Paint (INP) fell from 784 to 24 ms for the list that was expensive to render and from 520 to 408 ms for the list with a large DOM. [Experiment and results](https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/)

The distinction starts with state. A controlled text field needs to reflect each keystroke immediately. The state that determines which results to show can have a different priority. In the experiment, the field gets an urgent update and the list is recalculated in a transition. React can then interrupt result rendering if another keystroke arrives and resume work with the latest query. During that interval, the interface may show results from the previous query. [`startTransition` reference](https://react.dev/reference/react/startTransition)

The DOM introduces another limit. Once React starts the commit, the phase in which it applies changes to the document, a new keystroke may have to wait in the queue until it finishes. In one instrumented run, the experiment's traces showed a 147 ms commit while thousands of rows were being removed. When the list was capped at 200 mounted rows, median INP was 64 ms even with urgent updates. That cap stood in for reducing the number of elements on the page through pagination or virtualization. [Traces and reduced-DOM test](https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/)

The test used React 19.3.1, Chrome 158, and a fourfold CPU slowdown, with 20 runs per mode for the main figures. The numbers are useful for comparing those lab configurations. In a real application, a team can start with a slow interaction seen in production and reproduce it with a similar amount of data. It helps to record both the keystroke and when the updated list appears, because the user needs the field to respond and the results to arrive. [Experiment methodology](https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/) · [INP diagnosis guide](https://web.dev/articles/optimize-inp)

A browser trace shows how long the event waited in the queue, how long processing took, and when the next frame appeared. If the wait coincides with a previous update to thousands of nodes, reducing the number of mounted elements addresses that cause. If computing the view is expensive, a transition can prioritize the field while React prepares the results. The component profiler counts work associated with commits, so the trace also helps reveal interrupted renders that consumed CPU time. [Diagnosing interaction phases](https://web.dev/articles/manually-diagnose-slow-interactions-in-the-lab) · [Analysis of interrupted renders](https://calendar.perfplanet.com/2026/what-starttransition-can-and-cant-do-for-inp/)
