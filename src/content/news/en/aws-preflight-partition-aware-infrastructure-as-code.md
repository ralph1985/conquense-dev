---
translationId: aws-esc-preflight-partition-aware-iac-20261223
lang: en
slug: aws-preflight-partition-aware-infrastructure-as-code
title: "AWS brings cross-partition infrastructure checks into the pipeline"
description: "esc-preflight scans Terraform plans and AWS templates for commercial-partition dependencies before deployment to the European Sovereign Cloud."
publishedAt: 2026-12-23
sourceName: "AWS Architecture Blog"
sourceTitle: "Building partition-aware infrastructure as code for the AWS European Sovereign Cloud"
sourceUrl: "https://aws.amazon.com/blogs/architecture/building-partition-aware-infrastructure-as-code-for-the-aws-european-sovereign-cloud/"
author: "Jonas Bürkel and Ben Freiberg"
tags: ["aws", "terraform", "ci-cd", "infrastructure"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 23, AWS introduced `esc-preflight`, an open-source tool for checking infrastructure as code before deploying to the AWS European Sovereign Cloud. The cloud belongs to a partition with its own accounts, identities, and endpoints. A project can share Terraform modules or AWS CDK components across the two environments and still generate a template incompatible with its target. A resource identifier with a commercial prefix, for example, can end up in the output of a dependency the team rarely needs to touch. [AWS Architecture Blog](https://aws.amazon.com/blogs/architecture/building-partition-aware-infrastructure-as-code-for-the-aws-european-sovereign-cloud/)

The scanner examines Terraform plans, CloudFormation templates, or the output synthesized by CDK. Working with these artifacts makes it possible to review what the deployment tool will receive after variables and dependencies have been evaluated. The repository describes a mode that queries public information and another that checks aspects of the target account using read permissions. A public scan can flag an incompatible service. An account check adds information about details such as quotas and availability zones. With Terraform, the plan must correspond to the environment being checked because it can contain values the provider has already resolved. [esc-preflight repository](https://github.com/aws-samples/sample-esc-preflight)

The separation also affects pipeline identity. AWS proposes that each deployment job obtain temporary credentials for its own partition through OpenID Connect. For Terraform, the design keeps separate state for each partition in its corresponding environment. State records the resources Terraform manages and is used to prepare subsequent changes. If a single state spans both targets, an operation can require access to both even when the change affects only one. Where the CI runner lives also matters if deployments must continue during a commercial-partition outage. [AWS design for identity and state](https://aws.amazon.com/blogs/architecture/building-partition-aware-infrastructure-as-code-for-the-aws-european-sovereign-cloud/)

Container images illustrate another dependency worth making explicit. If both environments need the same build, the pipeline can copy it between registries by its digest, an identifier for its content. A tag can come to point to a different image. Using the digest makes it possible to check that the promoted image matches the one that passed testing. [AWS image promotion procedure](https://aws.amazon.com/blogs/architecture/building-partition-aware-infrastructure-as-code-for-the-aws-european-sovereign-cloud/)

For a team maintaining this infrastructure, a change review can trace the whole chain with concrete questions. Which resources appear in each target's plan? Which identity carries out the deployment, and where does its state live? Where does the image come from, and how is its content verified? The answers are spread across the plan, the CI configuration, and the container registry. Reviewing them together can expose a dependency on the commercial environment before it becomes a deployment failure.
