---
translationId: browser-evaluation-seeded-defects-20261218
lang: en
slug: browser-tests-ai-web-apps-seeded-defects
title: "A browser test passed web apps with their logic disabled"
description: "A preprint shows how flaws in an automated evaluator inflated the measured improvement of a model that generated web applications."
publishedAt: 2026-12-18
sourceName: "arXiv"
sourceTitle: "Browser-Based Evaluation Can Overstate Gains in Web App Generation"
sourceUrl: "https://arxiv.org/abs/2612.31761"
author: "Shrey Shah and Justin Wagle"
tags: ["testing", "javascript", "applied-ai", "frontend"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

An agent that opens a web app, clicks its buttons, and records changes can mark a task complete even when the app is incapable of solving it. Shrey Shah and Justin Wagle measured this problem in a preprint published on December 18. After three errors in the browser executor were corrected, the model's estimated improvement fell from 0.048 to 0.014 on a zero-to-one scale. The researchers kept the same 1,512 apps, the same tests, and the same scoring rule for that comparison. [arXiv preprint](https://arxiv.org/abs/2612.31761)

The errors affected routine steps in interface testing. The executor ignored associations between fields and `label` elements and could enter several values into the first field. If no control matched the target, the program fell back to the first candidate and marked the search as successful. When that interaction submitted a form, a reload could count as a state change even if the JavaScript logic was missing. Each step could appear in the trace although the app never performed the requested operation. [Analysis of the executor errors](https://arxiv.org/html/2612.31761v1#S4)

To see how much the problem mattered, the authors removed the scripts from 29 working apps. At a threshold of 0.5, the original executor passed 28 of the copies and the corrected executor passed one. The fix also reduced passes among working apps from 28 to 20. That shows why both control groups matter. A test that catches more broken apps can lose sensitivity to valid implementations. An independent evaluator and the study's deterministic tests also found no statistically significant improvement over the starting model. [Validation with seeded defects](https://arxiv.org/html/2612.31761v1#S4.SS1)

The main experiment used a 500-million-parameter code model and single-file apps. The authors also observed differences between executors in experiments with a 7-billion-parameter model, where every app included scripts. The presence of JavaScript provides a signal about implementation. To establish whether a feature works, the test has to reach the outcome the task calls for. [Study discussion](https://arxiv.org/html/2612.31761v1#S6)

To apply the idea to a frontend suite, a team could start with a working calculator and prepare two variants that look the same. One loses its button handler, and the other returns an incorrect value. The test locates the fields by their labels, performs the calculation, and checks the exact result after the interaction. Running the same journey against the working version and both variants shows whether the automation can distinguish a completed task from a sequence of clicks that merely looks right.
