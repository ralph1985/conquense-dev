---
translationId: cloudflare-security-audit-evidence-workflows-20261209
lang: en
slug: cloudflare-ai-security-audits-verifiable-evidence
title: "Cloudflare moves control of AI security audits from prompts into code"
description: "The rebuilt security-audit-skill offers a way to examine coverage, evidence, and reviewable conclusions in automated security audits."
publishedAt: 2026-12-09
sourceName: "Cloudflare"
sourceTitle: "Open-sourcing the new security-audit skill: Built from the bugs we found and the ones we missed"
sourceUrl: "https://blog.cloudflare.com/new-security-audit-skill/"
author: "Conquense Dev"
tags: ["applied-ai", "security", "testing", "maintainability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 9, Cloudflare published a rebuilt security-audit-skill. The change moves much of the coordination previously entrusted to the model into code: it divides review into units and adds independent checks. The company describes instances where a model claimed to have executed an exploit without doing so. [Original Cloudflare article](https://blog.cloudflare.com/new-security-audit-skill/).

The engineering takeaway is that an automated audit needs an observable execution contract. Asking for thoroughness does not define how to verify it. For a team building a similar workflow, we suggest recording the inputs each review received, the files it examined, and the operations it performed. This information distinguishes a reasonable suspicion from a conclusion supported by code and from reproduced behavior.

As an example, imagine an alert about unauthorized document access. The report should identify the data a user can control, the path to the query, and the allegedly missing permission check. If the hypothesis depends on external configuration, that should be declared as an unresolved condition. The resulting text should let another engineer investigate without reconstructing the entire conversation.

Reproduction deserves separate treatment. We suggest requiring a command, a defined environment, retained output, and an explanation of the expected result. When no test has been executed, the report should say so directly. A plausible code snippet can help design a test, but does not by itself demonstrate that the application exhibits the described behavior.

Coverage also needs a straightforward representation. A table of reviewed components, trust boundaries, and open questions may be enough to start. If a service calls into another repository, record that boundary and assign the question to its owner. Presenting a partial review as complete would prevent informed decisions about where to invest the next round of analysis.

To evaluate the system, we propose using known examples alongside changes that should be harmless. Measure which problems it detects, which alerts it dismisses, and how much human work is needed to verify its conclusions. Counting findings alone would reward lengthy reports even if they were difficult to use. The practical unit of value would be a confirmed defect with enough information to fix it.

For continuous integration, we suggest starting with a small scope and a person responsible for triage. The team can examine whether alerts arrive with sufficient context, how long they take to resolve, and which errors recur. Only afterward would it make sense to expand execution or turn particular results into automatic release blockers.

These recommendations do not constitute independent validation of the published tool's effectiveness. They describe how to evaluate a proposal of this kind in a team's own repository. Adoption should rest on reproducible results and observed costs, including human review. A useful audit leaves a trail that allows its conclusions to be checked and shows what still remains unreviewed.
