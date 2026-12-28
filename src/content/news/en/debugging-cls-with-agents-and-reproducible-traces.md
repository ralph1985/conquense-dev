---
translationId: cls-agent-replay-css-delivery-20261224
lang: en
slug: debugging-cls-with-agents-and-reproducible-traces
title: "A CLS experiment shows why the timing of CSS matters"
description: "An experiment with AI agents compares three fixes for the same layout shift and shows how to verify which one takes effect in time."
publishedAt: 2026-12-24
sourceName: "Web Performance Calendar"
sourceTitle: "Fix me, fix me not: debugging CLS with AI agents"
sourceUrl: "https://calendar.perfplanet.com/2026/fix-me-fix-me-not-debugging-cls-with-ai-agents/"
author: "Ivailo Hristov"
tags: ["frontend", "web-performance", "css", "testing", "ai"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

The same CSS rule produced two different results in an attempt to fix a layout shift in an e-commerce grid. When a script applied the rule after the grid appeared on screen, the links moved 269 pixels. When the stylesheet reserved that space from the first paint, the links stayed in place. Ivailo Hristov documented the comparison in Web Performance Calendar on December 24 in a case study that uses an AI agent to replay the user journey and record what the browser does. [Hristov’s experiment](https://calendar.perfplanet.com/2026/fix-me-fix-me-not-debugging-cls-with-ai-agents/)

The demonstration starts with a common problem in debugging Cumulative Layout Shift (CLS), a metric for the visual stability of a page. The trace identified the links and a section below them as the elements that shifted. Screenshots from immediately before and after the shift located its cause above both. An image wrapper was already in the DOM, started at zero pixels tall, and grew when the image arrived. That distinction determines where to intervene. An existing wrapper can reserve space through CSS. If the component inserts the wrapper itself later, the timing of that insertion also becomes part of the problem. [The case study’s trace and screenshots](https://calendar.perfplanet.com/2026/fix-me-fix-me-not-debugging-cls-with-ai-agents/)

In Chromium, with a viewport of 390 by 844 pixels, the baseline test recorded a CLS of 0.237. Injecting `aspect-ratio: 4 / 3` late produced the same score and moved the shift earlier, to the moment the style arrived. A fixed minimum height of 180 pixels brought CLS down to 0.061, although the links still moved 89 pixels. Putting the 4:3 ratio in the initial stylesheet brought CLS to zero for that journey. The result depends on how the rule is delivered. A DevTools override that applies before the page loads can confirm the geometry while missing a delay introduced by a script running in production. [Results for the three variants](https://calendar.perfplanet.com/2026/fix-me-fix-me-not-debugging-cls-with-ai-agents/)

The agent helps repeat the steps and gather evidence that another team member can review. To compare changes, the article holds the browser, viewport, network conditions, and sequence of scrolling and waiting constant. It also checks the computed style, because a cache or redirect can cause the test to load the previous version. Saving the journey and traces lets the team repeat the check when the theme changes. For a responsive interface, the acceptance criteria can cover another viewport width, a longer title, and whether the links still work. The test then checks both the stability of the content and the task the user came to complete. [Verification procedure](https://calendar.perfplanet.com/2026/fix-me-fix-me-not-debugging-cls-with-ai-agents/)
