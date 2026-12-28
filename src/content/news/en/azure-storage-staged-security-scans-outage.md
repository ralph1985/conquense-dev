---
translationId: azure-storage-staged-security-scans-20261221
lang: en
slug: azure-storage-staged-security-scans-outage
title: "Azure adopts staged rollouts for security scans after a storage outage"
description: "Microsoft’s review explains how an internal scan triggered a latent defect and why diagnostic jobs also need limits on their scope."
publishedAt: 2026-12-21
sourceName: "CSO Online"
sourceTitle: "Security testing tripped Azure during mid-December Microsoft outages"
sourceUrl: "https://www.csoonline.com/article/4263809/security-testing-tripped-azure-during-mid-december-microsoft-outages.html"
author: "Shweta Sharma"
tags: ["distributed-systems", "cloud", "security", "reliability", "azure"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

Microsoft has extended staged rollout controls to its security scans after one of those jobs caused an Azure Storage outage. The authorized internal scan triggered a latent defect in the Host Agent, the service that monitors the health of each server. When that agent stops unexpectedly, Azure takes the server out of service until it can verify that the server is safe to operate. The mechanism protects data, but if it activates on several servers at once, it can also make the storage resources they serve temporarily inaccessible. [CSO Online coverage](https://www.csoonline.com/article/4263809/security-testing-tripped-azure-during-mid-december-microsoft-outages.html) · [Microsoft’s incident review](https://azure.status.microsoft/en-us/status/history?trackingId=YG6T-SK8)

The impact began at 17:20 UTC on December 13. The scan ended roughly an hour later, but it had left the agent unstable on part of the infrastructure. Access to more than 99.9 percent of affected data returned by 04:30 UTC on December 14. The last storage resources recovered at 11:55 UTC. Microsoft recorded some impact in 57 public regions, with no more than 10 percent of storage nodes affected in any one region. Services such as virtual machines and databases were also disrupted because they depended on storage. Microsoft said data durability was preserved throughout the incident. [Timeline and scope](https://azure.status.microsoft/en-us/status/history?trackingId=YG6T-SK8)

To restore capacity, engineers first tested a procedure on a few servers that cleared the agent’s internal state and restarted it without rebooting the entire machine. After confirming that those servers stayed healthy, they expanded the operation in batches. The automation needed adjustments, and tooling and permission issues delayed the team’s ability to recover several clusters in parallel. The sequence illustrates a specific requirement for recovery procedures. In addition to validating a command, a drill can verify that the team has the permissions to run it at scale and can limit each batch while replicas remain in service. [Microsoft’s recovery procedure](https://azure.status.microsoft/en-us/status/history?trackingId=YG6T-SK8)

Azure treated the scan as an operational assessment and kept it outside deployment safeguards because it left the infrastructure unchanged. Microsoft says these jobs will now start with a limited scope and expand progressively across availability zones and regions. For platform teams, the incident offers a way to classify recurring jobs such as scans or diagnostics. Risk also depends on how many components can react to the same operation at the same time. Observing the first targets and being able to halt expansion can reveal that effect before the job reaches the rest of the infrastructure. [Post-incident measures](https://azure.status.microsoft/en-us/status/history?trackingId=YG6T-SK8)
