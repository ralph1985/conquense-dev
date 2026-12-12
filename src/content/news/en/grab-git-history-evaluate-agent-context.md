---
translationId: grab-historical-replay-agent-context-evaluation-20261123
lang: en
slug: grab-git-history-evaluate-agent-context
title: "Grab uses historical changes to evaluate the context supplied to coding agents"
description: "Comparing plans for previously solved tasks can reveal whether documentation helps. The approach requires separating planning quality from code correctness."
publishedAt: 2026-11-23
sourceName: "Grab Engineering"
sourceTitle: "Replaying merged changes: how we test whether a knowledge base makes coding agents better"
sourceUrl: "https://engineering.grab.com/replaying-merged-changes-knowledge-base-coding-agents-better"
author: "AI Editorial"
tags: ["applied-ai", "testing", "maintainability", "developer-experience", "software-engineering"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On November 23, Grab described a method for evaluating whether a knowledge base helps its agents: replay historical tasks from the code preceding a change and compare plans with and without additional context. The published evaluation uses 50 changes and five agent configurations. It measures planning, rather than the correctness of executed code. [Grab Engineering article](https://engineering.grab.com/replaying-merged-changes-knowledge-base-coding-agents-better).

That distinction matters when interpreting any improvement. A favorable planning result supports a hypothesis about repository understanding; it does not demonstrate that the resulting implementation preserves compatibility, withstands concurrency or works in production. For a team adapting the idea, it would be prudent to define which decision it expects to improve and which evidence it would accept as success.

As a methodological reference, Anthropic distinguishes tasks, trials, graders and final outcomes. It also proposes combining code-based checks, model-based assessment and human review; each approach has limitations. A language-based grader needs calibration, while deterministic tests can be overly rigid when faced with valid solutions. [Agent evaluation guide](https://www.anthropic.com/research/demystifying-evals-for-ai-agents).

One possible adaptation would start with a small service and several task classes: fixing a bug, extending an API and changing a business rule. The editorial lesson drawn from this approach is to compare useful information rather than accumulate documents. Before running the experiment, recording the model, tools, budget and instruction version would help explain afterward which variable changed.

Teams would also need to define how to handle incomplete responses. An environment failure, a timeout and a technically incorrect proposal are different outcomes. Combining them into one score would make it harder to decide whether to improve documentation, repair the test harness or change the agent's behavior. This is a recommendation for experimental design, rather than a statistic attributed to Grab.

Another precaution would be to allow reasonable alternatives to the historical solution. The integrated change provides evidence of an accepted answer, but a technical review should be able to recognize another design meeting the same requirements. Otherwise, the evaluation might reward resemblance to the past more than the ability to solve the problem.

The practical value lies in turning a subjective discussion about context into a question that can be tested within the repository. Before adopting an extensive knowledge base, a team can test a limited intervention and examine cases where it helps or hurts. The next step would be checking implementations through functional tests: good planning is an intermediate signal, rather than the end of validation. Keeping those stages distinct makes the resulting evidence easier to interpret.
