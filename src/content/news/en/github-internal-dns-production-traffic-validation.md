---
translationId: github-excelsior-dns-shadow-validation-20261228
lang: en
slug: github-internal-dns-production-traffic-validation
title: "GitHub tested its new internal DNS with live queries before switching over"
description: "GitHub consolidated its internal DNS on PowerDNS and used live traffic to compare the two systems before switching the production query path."
publishedAt: 2026-12-28
sourceName: "The GitHub Blog"
sourceTitle: "Re-architecting GitHub’s DNS: Building a simpler, more resilient stack"
sourceUrl: "https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/"
author: "Fabian Aguilar Gomez"
tags: ["dns", "powerdns", "infrastructure", "reliability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

When an internal DNS query failed at GitHub, the team could see the same symptom whether the problem was in the resolver, an authoritative server, or record synchronization. On December 28, the company described how it replaced that architecture with Excelsior, a system based on PowerDNS. The migration included a period when the new system received live queries while the old one continued answering clients. [The GitHub Blog](https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/)

The previous installation used Unbound for resolution and caching, NSD as an intermediate authoritative server, and PowerDNS as the source of the records. Excelsior puts the PowerDNS resolver and authoritative server on each machine. The resolver can forward queries for internal zones to its local authoritative server. This removes several dependencies between machines from the normal query path. [Excelsior architecture](https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/)

Distributing records remains a separate problem. Lightning Stream synchronizes the authoritative servers’ LMDB databases through snapshots in Azure Blob Storage. Each machine applies updates to its local copy and can continue answering during a temporary interruption of the shared storage. Convergence is eventual, so the ability to answer and the freshness of the answer are separate properties. A process also polls the authoritative server’s API and updates the resolver’s forwarding configuration when it detects that a zone was added or removed. [PowerDNS replication and configuration](https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/)

To rehearse the switch, GitHub used dnstap to duplicate queries and send them to Excelsior in parallel. The test response stayed out of the client’s request flow, allowing the team to compare responses, latency, and resource usage under a representative load. This approach can help establish that a new implementation preserves the behavior clients expect and can handle the usual query volume before it takes responsibility for answering. [Validation with dnstap](https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/)

The architecture suggests two concrete checks for teams operating services with local copies. The first is to measure how long a published change takes to reach the machines serving traffic. The second is to check when clients can use it. For example, a newly created zone might already be in the local database while the resolver is still waiting for its next configuration update. Observing both steps helps explain how a server can answer routine queries successfully and still fail to resolve a recently added name.
