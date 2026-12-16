---
translationId: uber-spire-workload-startup-20261215
lang: en
slug: uber-spire-workload-identity-startup
title: "Uber makes service identity a prerequisite for workload startup"
description: "Uber explains how it coordinated SPIRE, Envoy, and container startup to prevent workloads from connecting before their identities were available."
publishedAt: 2026-12-15
sourceName: "Uber Engineering"
sourceTitle: "Scaling Workload Authentication at Uber"
sourceUrl: "https://www.uber.com/us/en/blog/scaling-workload-authentication/"
author: "Prasad Borole, Chirag Kapadia, Yangmin Zhu"
tags: ["security", "systems", "kubernetes", "spire"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

A newly deployed workload at Uber could try to open its first connection before the infrastructure had its certificate ready. The engineering team explains how it changed that sequence after moving authentication into its service mesh. The change made identity a condition the platform checks before letting the workload run. Uber now reports issuing about 40 million X.509 certificates a day and keeping the 99th-percentile identity propagation delay below one second across its workload platforms. [Uber Engineering’s report](https://www.uber.com/us/en/blog/scaling-workload-authentication/)

### Authentication moves to the transport layer

Under the earlier design, teams integrated authentication libraries into Go and Java application middleware. Uber moved verification to the transport layer with Envoy to cover services and jobs using other languages and protocols. The outbound proxy opens a mutual TLS connection using the workload’s identity. The inbound proxy verifies that identity and applies the destination service’s access policy. SPIRE issues the credentials. Its architecture separates verification of the node’s identity from verification of the workload running on it. [Uber’s design](https://www.uber.com/us/en/blog/scaling-workload-authentication/) · [SPIRE concepts](https://spiffe.io/docs/latest/spire-about/spire-concepts/)

### The certificate has to arrive on time

As coverage expanded, Uber measured a 99th-percentile delay of more than 30 seconds between scheduling a workload and making its identity available. In Kubernetes, the team introduced a manager that obtains short-lived certificates from SPIRE and prepares them for Envoy before the pod starts. For platforms that still depended on SPIRE registration propagation, the team enabled a cache that incorporates changes as events arrive. Missing events led to inconsistencies and additional signing work, prompting Uber to collaborate with the project’s maintainers. [Provisioning and caching details](https://www.uber.com/us/en/blog/scaling-workload-authentication/)

Faster propagation narrows the window in which the failure can occur. A separate runtime check guarantees the ordering. Before the container can execute its application, it checks that Envoy has the certificate and the appropriate configuration. While it waits, the container remains in the created state. This distinction matters when interpreting deployment telemetry. A container waiting for its identity and an application that has started but fails on its first connection are distinct states, with different owners and diagnoses. [Uber’s description of the startup check](https://www.uber.com/us/en/blog/scaling-workload-authentication/)

The other decision concerns SPIRE upgrades. Uber tests combinations of server and agent versions, rolls changes out in stages, and uses synthetic workloads to continually verify that the system registers workloads and issues identities. Those checks reproduce the sequence a real startup depends on. For a platform team centralizing authentication, measuring that sequence makes it possible to observe how an upgrade affects workloads arriving during the rollout. [How Uber validates upgrades](https://www.uber.com/us/en/blog/scaling-workload-authentication/)
