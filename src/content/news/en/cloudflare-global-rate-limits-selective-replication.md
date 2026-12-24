---
translationId: cloudflare-global-rate-limiting-selective-replication-20261221
lang: en
slug: cloudflare-global-rate-limits-selective-replication
title: "Cloudflare coordinates global rate limits with selective replication"
description: "Cloudflare's firewall enforces global rate limits using asynchronous counters, keeping decisions local and reducing the amount of data it replicates."
publishedAt: 2026-12-21
sourceName: "Cloudflare Blog"
sourceTitle: "Introducing global rate limiting"
sourceUrl: "https://blog.cloudflare.com/global-rate-limiting"
author: "Andrew Jeffery, Andrei Berlin, Daniele Molteni"
tags: ["distributed-systems", "security", "infrastructure"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

Cloudflare has opened early access to rate-limiting rules that combine counts from multiple data centers. The change applies to web application firewall rules that identify traffic using attributes such as an API key or session. If an application receives requests tied to the same key from several locations, total usage can exceed the intended quota even when each center sees traffic below the threshold. Cloudflare's design keeps the decision at the point of entry and aggregates counts in the background. [Cloudflare Blog](https://blog.cloudflare.com/global-rate-limiting)

### Replication follows observed usage

The team used sampled traffic data to examine how many centers incremented each counter. Across the ten-minute and twelve-hour windows it analyzed, the team estimated that roughly 99% of counters received increments from a single center. That geographic concentration made it possible to limit the cost of coordination. A discovery service receives compact fingerprints of keys and promotes a counter to global replication when it sees the fingerprint at another center. Proxies send periodic increments to their data center, the centers aggregate them before passing them to the regional tier, and regions share information with one another. Lower tiers receive aggregated values according to their subscriptions. [Replication design](https://blog.cloudflare.com/global-rate-limiting)

One implication for any quota system is that cardinality and geographic distribution describe different costs. A service can have millions of active identifiers and require coordination for only a small fraction of them. It can also have a few shared keys that account for a substantial share of traffic. Measuring both dimensions helps teams size key discovery and the exchange of increments independently. Requests per second alone obscure that distinction.

### What the system can guarantee during a spike

Each center uses the latest total it has received and continues to check its local count. If the aggregate takes time to propagate, extra requests can get through during a distributed spike. When one location reaches the threshold on its own, it can enforce the limit immediately. Local protection remains available if coordination is interrupted. The feature is in early access as part of Advanced Rate Limiting. [Behavior during propagation](https://blog.cloudflare.com/global-rate-limiting)

How much temporary overshoot is acceptable depends on the resource being protected. An API that absorbs bursts with a queue may tolerate a margin that would be unsuitable for a resource with a hard capacity limit. To evaluate the design, teams can send a simultaneous burst from several locations and measure how many extra requests reach the origin, how long each entry point takes to act, and what happens when synchronization is delayed. Those measurements translate the configured quota into a load budget the service can handle.
