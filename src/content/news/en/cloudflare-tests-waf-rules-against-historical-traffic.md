---
translationId: cloudflare-waf-traffic-history-rule-validation-20261222
lang: en
slug: cloudflare-tests-waf-rules-against-historical-traffic
title: "Cloudflare tests firewall rules against a week of real traffic"
description: "The Autonomous WAF beta groups requests over time and evaluates each proposed rule against the application’s historical traffic."
publishedAt: 2026-12-22
sourceName: "Cloudflare Blog"
sourceTitle: "Introducing Autonomous WAF: the attack is in the pattern"
sourceUrl: "https://blog.cloudflare.com/autonomous-waf/"
author: "Juan Miguel Cejuela, Denzil Correa and Daniele Molteni"
tags: ["web-security", "waf", "observability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 22, Cloudflare announced a closed beta for Autonomous WAF, a detection layer that reviews recent application traffic and proposes rules to the team that operates it. During this phase, customers decide whether to deploy each rule. The most relevant technical detail is that Cloudflare tests the proposed rule against seven days of logs from the same application before presenting it. The alert can therefore come with an estimate of how much legitimate traffic would be affected. [Cloudflare’s technical announcement](https://blog.cloudflare.com/autonomous-waf/)

A web application firewall typically evaluates each request as it passes through the service. That immediate intervention is useful against known patterns. Some anomalies require a different scale of observation. In one case Cloudflare described, the volume of requests for internal documents exceeded the usual level by more than 25 times over a fifteen-minute interval. Each query looked ordinary. The volume and concentration of requests made the incident visible when they were examined together. [Cloudflare’s beta data](https://blog.cloudflare.com/autonomous-waf/)

The beta compares traffic in each zone with its own history roughly every ten minutes. An initial statistical stage selects deviations, and a lightweight model helps distinguish candidates from legitimate changes, such as a surge in activity following a deployment. If the analysis confirms a suspicion, the platform generates an alert with a link to the relevant logs. The proposed rule goes through an additional evaluation: Cloudflare calculates how much of the incident it would have covered and which requests from the previous week would also have matched. [Detection and validation architecture](https://blog.cloudflare.com/autonomous-waf/)

In the first 65 hours, Cloudflare counted 30 alerts, grouped into 15 detections across four of the 17 enrolled zones. Only 13 alerts included a recommended rule that would subject the web client to an additional check. These are preliminary vendor results from a small sample, with a prolonged campaign accounting for much of the alert volume. Counting alerts, grouping them into incidents, and measuring how many allow an intervention with limited impact answer three distinct operational questions. [Early beta results](https://blog.cloudflare.com/autonomous-waf/)

The reference week also has limits. A month-end close, a manual import, or a one-off campaign can generate legitimate traffic that never appeared in that window. A rule that looks precise when replayed against the past still needs review by a team familiar with those workflows. The documented approach gives that review something concrete to work with: alongside the evidence for intervening, the operator receives an estimate of the intervention’s reach and can assess the consequences for users before applying the change.
