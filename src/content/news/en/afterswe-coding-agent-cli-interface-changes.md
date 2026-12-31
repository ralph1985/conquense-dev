---
translationId: afterswe-cli-interface-changes-20261225
lang: en
slug: afterswe-coding-agent-cli-interface-changes
title: "AfterSWE measures how much a command-line interface changes when agents decide"
description: "A technical report compares open-ended and specific requests by tracking observable changes to command-line commands, options, and output."
publishedAt: 2026-12-25
sourceName: "arXiv"
sourceTitle: "AfterSWE: What Coding Agents Leave Behind"
sourceUrl: "https://arxiv.org/abs/2612.41689"
author: "Xingdi Yuan, Zhengyan Shi"
tags: ["applied-ai", "testing", "cli", "maintainability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

A script can depend on the order of the rows a command prints, the format of its output, or the exit status it returns. A change intended to make interactive use easier can alter any of that behavior and still pass the project’s tests. Xingdi Yuan and Zhengyan Shi examined this problem in AfterSWE, a report published on December 25 that measures how command-line tools’ interfaces change when a coding agent is asked to modify them.

The authors prepared 116 open-ended requests across 29 open-source tools. Eight systems attempted each request five times, yielding 4,640 runs. The verifier compares help text before and after each run to identify new options, subcommands, and positional arguments. It also executes a fixed set of commands on the same inputs and compares output and exit status. If any of those invocations changes, the verifier adds one to the count, regardless of how many invocations changed. [AfterSWE methodology](https://arxiv.org/abs/2612.41689)

For open-ended requests, the verifier detected two or more changes in 26% of runs. Across 1,840 runs with requests specifying a single change, the rate was 0.5%. In a comparison limited to task and system combinations present in both groups, the respective rates were 24.4% and 0.5%. The paired requests could still reflect different user goals. These figures describe the behavior observed with this set of tools, agents, and requests. [AfterSWE results and controls](https://arxiv.org/abs/2612.41689)

In a second phase, the researchers selected the 40 open-ended requests most likely to produce multiple changes. Even among patches that passed the project’s tests, the number of detected changes varied by system. Selecting those tasks concentrates cases that are prone to change. The verifier’s results also depend on which invocations it exercises, and the count measures the extent of observable change. Deciding which changes were justified requires reviewing the request and the patch. [Evaluation and measurement limits](https://arxiv.org/abs/2612.41689)

The idea can be applied to an individual code review. When an agent modifies a CLI, the team can save a few representative invocations that its scripts already use and compare the results before and after the patch. If the task is to add a way to sort a list, one test can exercise the new option and another can check the order produced by a call with no arguments. The review then has evidence about both the requested feature and the behavior that existing callers encounter.
