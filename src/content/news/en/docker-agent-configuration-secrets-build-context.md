---
translationId: docker-agent-config-secrets-build-context-20261125
lang: en
slug: docker-agent-configuration-secrets-build-context
title: "Coding agent files can also leak secrets into Docker images"
description: "GitGuardian research identifies an exposure path between saved permissions and public containers. Reviewing Git alone does not control the published artifact."
publishedAt: 2026-11-25
sourceName: "GitGuardian"
sourceTitle: "Your AI Coding Agent Just Leaked a Secret. Bots Found It on Docker Hub in 8 Seconds"
sourceUrl: "https://blog.gitguardian.com/docker-hub-secrets-ai-agentsuntitled/"
author: "AI Editorial"
tags: ["security", "applied-ai", "containers", "software-supply-chain", "maintainability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On November 25, GitGuardian published research on secrets reaching public images through coding agent configuration files. In Claude Code files, it found 613 distinct secrets on Docker Hub, with 99 valid when detected. The company describes how a persistent authorization can save a command containing a credential. These are observations of exposure, rather than proof that every affected account was compromised. [GitGuardian investigation](https://blog.gitguardian.com/docker-hub-secrets-ai-agentsuntitled/).

The packaging mechanism deserves independent attention. Docker builds an image from instructions and a context: the files available to the build. A local context can include material that is not versioned. Docker documents that `.dockerignore` removes matching files from the context before sending it to the builder. A Git exclusion does not replace that control. [Build context documentation](https://docs.docker.com/build/concepts/context/).

Another boundary matters: needing a credential during compilation does not mean it should become part of the image. Docker advises against passing secrets through build arguments or environment variables and provides temporary secret and SSH mounts. These mechanisms deliver access during an instruction without turning the value into permanent image configuration. [Build secrets](https://docs.docker.com/build/building/secrets/).

As an operational recommendation, teams should review the data's complete journey: where it is introduced, which tool retains it, which directory enters the build and which artifact ultimately gets published. This review should include local development configurations introduced by new tools. Maintaining an explicit list of files needed for packaging could make accidental additions easier to detect.

A reproducible check could use a dummy file, containing no real credentials, placed in a path that should be excluded. The integration process would verify that the resulting artifact does not contain it. That exercise would test the packaging boundary; it would not, by itself, demonstrate that the product contains no secrets. Additional controls and review of their results would be needed for that.

If a real exposure is discovered, the response should prioritize revoking or rotating affected access and determining its scope before treating the incident as resolved. Removing the working file does not establish that previously distributed copies have disappeared.

The implication for maintainability is lasting: adopting an agent also requires reviewing the files and state it produces. Publication controls need to cover the artifact third parties receive, alongside the repository developers review. This conclusion does not depend on purchasing the product sold by the vendor publishing the research. It provides a concrete boundary to examine when development tools become part of an existing delivery process.
