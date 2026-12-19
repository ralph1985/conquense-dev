---
translationId: vercel-quickjs-workflow-snapshots-20261217
lang: en
slug: vercel-quickjs-resuming-long-running-workflows
title: "Vercel snapshots QuickJS state to resume long-running workflows"
description: "Workflow SDK restores JavaScript engine state and replays subsequent events, so the cost of resuming depends on a shorter section of the event log."
publishedAt: 2026-12-17
sourceName: "Vercel"
sourceTitle: "Workflow SDK now supports unlimited events per run"
sourceUrl: "https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run"
author: "Nathan Rajlich"
tags: ["javascript", "quickjs", "systems", "performance"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 17, Vercel announced that Workflow SDK runs using QuickJS with snapshots are exempt from the default limit of 25,000 events per run on its platform. The change is aimed at processes that suspend and resume frequently over long periods, such as a conversation that advances one message per turn or a workflow that polls a service. In those cases, recovery can take longer even when each new operation still does the same amount of work. [Vercel’s announcement](https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run).

The default runtime, `node:vm`, reconstructs state by running the workflow again from the start and replaying its event log. If the process resumes after every event, the first recovery has one event to replay, the second has two, and so on. The cumulative cost of replay therefore grows quadratically with that pattern. With QuickJS, the SDK can save the virtual machine’s memory when the workflow suspends and restore it later. Resuming only requires processing events recorded after the latest snapshot. [QuickJS runtime documentation](https://workflow-sdk.dev/docs/advanced/quickjs-runtime).

Vercel sets the initial threshold at 1,000 events by default. Its illustrative comparison shows a resume taking 654 milliseconds with `node:vm` at 24,999 events, versus 78 milliseconds with QuickJS at the same point. At 999 events, before the threshold, the same chart shows 48 and 111 milliseconds, respectively. The figures show why it makes sense to observe latency both before a snapshot is available and after one has been restored. [Vercel’s published comparison](https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run).

The runtime is chosen when each run starts. Changing the configuration affects new workflows, while runs already in progress keep their runtime. The exemption requires `workflow` 5.2.3 or later, and selecting a runtime through `start()` requires version 5.9.0 or later. The change applies to the code that orchestrates the workflow. Step functions still run with access to Node.js, and QuickJS lacks some globals that orchestration code could use under Node.js. [Requirements and compatibility](https://vercel.com/changelog/workflow-sdk-now-supports-unlimited-events-per-run), [runtime documentation](https://workflow-sdk.dev/docs/advanced/quickjs-runtime).

For a team operating durable workflows, the unit of analysis is the entire run. A short process that finishes in a handful of steps and a session that accumulates thousands of resumes can have very different cost profiles even when both are written in JavaScript. Measuring resume time by event history size and checking that state restores correctly after a pause lets a team evaluate the effect of the change with the application’s actual workloads.
