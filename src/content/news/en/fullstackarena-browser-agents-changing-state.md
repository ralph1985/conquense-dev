---
translationId: fullstackarena-browser-agents-dynamic-state-20261230
lang: en
slug: fullstackarena-browser-agents-changing-state
title: "FullStackArena measures what happens when the web changes while an agent decides"
description: "A 781-task benchmark measures whether browser agents can complete web workflows while server state continues to change."
publishedAt: 2026-12-30
sourceName: "arXiv"
sourceTitle: "FullStackArena: Evaluating Browser Agents in Dynamic and Temporally Evolving Full-Stack Environments"
sourceUrl: "https://arxiv.org/abs/2612.49404"
author: "Jiaheng Lu et al."
tags: ["ai-agents", "testing", "browsers", "evaluation"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

An auction can close while a browser agent is deciding where to click. If a test uses a static page, the agent can choose the right selector and score well even though it would have been too late in the real application. FullStackArena, introduced in a December 30 preprint, builds that interval into the evaluation. The authors created six self-hosted web applications and 781 tasks. The scenarios include auctions, maps, and ride-hailing. In all of them, the server can update its state while the agent is still deliberating or has yet to interact with the page. [arXiv preprint](https://arxiv.org/abs/2612.49404)

The design lets evaluators repeat a dynamic scenario from the same starting conditions. The sites have their own backends and generate data streams using a simulation clock and task-specific seeds. Scheduled changes therefore follow the same timeline relative to the start of each test. An agent that takes longer to respond may encounter a different state when it acts, even if both agents started with the same screen. The evaluation criteria can check both the effect of an action and when it took place. In an auction, for example, locating the right listing and submitting a valid bid before the deadline are requirements that can be checked separately. [Task design and evaluation](https://arxiv.org/html/2612.49404v1#S3)

Pooling the results for four models in the configuration with no limit per wait action, the overall success rate rose from 16.0% to 17.7% when time information was supplied automatically. In some tasks, the clock helped the agents decide when to act. In others, the agents waited too long and missed the right moment. The six participants who provided the human reference completed 83.7% of the tasks. These figures apply to the benchmark and the agent configuration chosen by the authors. A comparison between models in this environment also reflects how long each spends between observing and acting. [Experimental results](https://arxiv.org/html/2612.49404v1#S4)

The approach can be applied to an end-to-end test. In a booking application, for example, the test server can withdraw a slot just after it appears on screen. With a controlled clock, the test can check that the application revalidates availability at confirmation, the interface shows the change, and the backend keeps a consistent state. When evaluating an agent, recording when it read the availability and when it tried to confirm helps distinguish a stale observation from a failure to interpret the form. That distinction directs the investigation toward data updates, waiting logic, or the component executing the action.
