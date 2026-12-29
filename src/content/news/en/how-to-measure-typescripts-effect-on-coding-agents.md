---
translationId: typescript-agent-diagnostics-evaluation-20261227
lang: en
slug: how-to-measure-typescripts-effect-on-coding-agents
title: "How to measure TypeScript’s effect on coding agents"
description: "A study covered by InfoQ shows how task labels and the delivery of diagnostics shape comparisons between JavaScript and TypeScript."
publishedAt: 2026-12-27
sourceName: "InfoQ"
sourceTitle: "Evil Martians Study Finds Static Types Do Not Help Agents Solve More Coding Problems"
sourceUrl: "https://www.infoq.com/news/2026/12/types-make-agents-no-better/"
author: "Bruno Couriol"
tags: ["typescript", "javascript", "testing", "applied-ai"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 27, InfoQ published an analysis of Evil Martians’ experiments on how coding agents perform with static types. The work examines a concrete decision for teams integrating these agents into their repositories: what changes when the assistant receives TypeScript diagnostics as it works. The answer depends both on the tasks it receives and on how its editing tool delivers those warnings. [InfoQ analysis](https://www.infoq.com/news/2026/12/types-make-agents-no-better/)

The first difficulty arises before the agent even runs. Classifying an issue by its repository’s primary language can put it in the wrong group. Material UI contains fixes limited to JavaScript files, while projects such as Preact type-check files with the `.js` extension. Evil Martians reclassified 823 tasks from three benchmarks according to the files their reference fixes touched. In 472 cases, the kind of code edited differed from the original label. After also adjusting for difficulty, JavaScript without type checking performed as well or better across the three benchmarks. The aggregate comparison within Material UI produced a tie. [Evil Martians study](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time)

The second problem was integration. The researchers ran 25 tasks from seven repositories with Claude Code and Opus 5.5. With the language server plugin installed, the agent wrote files through the terminal in 70 out of 75 runs. That editing path sat outside the mechanism that delivered diagnostics. When the team restricted writes to the instrumented editing tool, the agent received type errors in 23 of 39 runs on TypeScript tasks. Some warnings arrived after its final step. In this sample, the median TypeScript solve rate was 92% in the baseline configuration and 77% when the plugin was combined with the editing restriction. The sample comprised 13 TypeScript tasks and 12 JavaScript tasks, with three runs per configuration. [Experiment details](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time)

For a frontend team, the experimental design offers a way to evaluate its own integration. Enabling a language server, delivering a diagnostic, and using it to correct a change are three events that can be recorded individually. An evaluation using the same issues, model, and acceptance tests can show whether a warning arrived in time, whether it prompted a correction, and whether that correction preserved the expected behavior. One simple case would be to observe how an agent reacts when a prop changes type and several components still rely on the previous contract.

The task completion rate measures the immediate outcome of that session. How useful types are for a later migration, API clarity, or code review is a separate question that requires different metrics. The study helps define the first question without extrapolating its percentages to other models, repositories, or configurations.
