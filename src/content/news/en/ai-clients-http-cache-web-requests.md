---
translationId: ai-link-fetchers-http-cache-behavior-20261216
lang: en
slug: ai-clients-http-cache-web-requests
title: "Three queries from an AI agent can generate a single server request"
description: "An experimental study compares how different AI clients handle HTTP caching, redirects and web resource retrieval."
publishedAt: 2026-12-16
sourceName: "Web Performance Calendar"
sourceTitle: "What can AI Link Fetchers Learn from Web Performance?"
sourceUrl: "https://calendar.perfplanet.com/2026/what-can-ai-link-fetchers-learn-from-web-performance/"
author: "Conquense Dev"
tags: ["applied-ai", "http", "caching", "web-performance", "observability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

When an artificial intelligence assistant claims to have consulted a web address three times, how many requests has the server actually received? For several of the services examined by web performance researcher Paul Calvano, the answer was one. An intermediary cache could satisfy subsequent queries without contacting the origin again.

The [experiment published in Web Performance Calendar](https://calendar.perfplanet.com/2026/what-can-ai-link-fetchers-learn-from-web-performance/) compares the behavior of different clients used by AI services to retrieve content. The results reveal differences even between applications marketed under the same brand, a relevant finding for developers building services consumed by agents or using these systems to verify changing information.

## Observing requests from the server

Calvano prepared a self-hosted environment containing resources designed to test caching, compression and redirect handling. The server recorded requests and their headers, while diagnostic tools collected information about connections. The assistants were also instructed to report their results.

Comparing both sets of records makes it possible to distinguish different stages of a query. An agent can request an operation from its browsing tool, the tool can retrieve a stored response and the server can remain completely unaware of that second read.

In the caching tests, the web and desktop versions of ChatGPT and Claude showed evidence of response reuse. Other applications examined, including Claude Code and the desktop version of Codex, behaved differently in the scenarios evaluated. Every service successfully completed the redirect chain used in the experiment.

## What happens when caching instructions are missing

One particularly revealing example involved a page that generated a random number. When querying the same address from independent sessions, the researcher received the same value. The response lacked explicit instructions about its freshness lifetime, allowing caches to apply heuristic storage rules.

For developers, this behavior deserves attention when publishing frequently changing information. Consider a page displaying the latest available build, the status of an incident or the recent result of an automated process. The absence of a clear caching policy can complicate the interpretation of an apparently fresh query.

One verification strategy involves including a version identifier and timestamp in each response. This allows teams to compare retrieved content against server logs and determine which version reached the consumer. Tests should cover both consecutive reads and queries performed from different sessions.

## A limited snapshot of changing services

The measurements were conducted from a location in the United States in December 2026. Calvano had repeated the tests in November with equivalent results. The study describes the behavior observed during those executions, although intermediary infrastructure can change over time.

The practical consequence is that agent integrations need observability at both ends. Recording operations requested by the model alongside requests received by the origin makes it possible to investigate stale responses without automatically attributing the problem to the assistant's reasoning.
