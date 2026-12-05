---
translationId: react2keys-credential-lifecycle-response-20261130
lang: en
slug: react2keys-credentials-react-application-security
title: "React2Keys: application security continues after the patch"
description: "A campaign against vulnerable servers offers a practical lesson: updating dependencies and regaining control of credentials require different checks."
publishedAt: 2026-11-30
sourceName: "CloudSEK"
sourceTitle: "React2Keys: AI-Powered React2Shell Campaign Steals 50,000+ AI, Cloud, Database, Payment, Registrar, and Crypto Keys from 19K+ Victims"
sourceUrl: "https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft"
author: "Conquense Dev Editorial"
tags: ["security", "react", "javascript", "cloud", "maintainability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On November 30, CloudSEK published an investigation into React2Keys. The company attributes the theft of more than 50,000 credentials from over 19,000 victims through React2Shell to this campaign. It also describes the use of AI services to check stolen credentials. These are findings from its investigation, rather than an independent census. [CloudSEK report](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft).

The technical context requires distinguishing between architectures. React’s original advisory, published on December 3, 2025, explains that CVE-2025-55182 allows unauthenticated code execution through a flaw in decoding requests on the server. An application can be exposed because it supports React Server Components even if it has not explicitly implemented server functions. Applications whose React code runs exclusively on the client fall outside the described scope. The team recommends updating affected packages. [React team advisory](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components).

For an engineering team, the practical consequence is to separate two questions: which version is running, and what access any third party still retains. An updated deployment answers the first. The second requires evidence about identities, permissions and activity. This distinction helps organize the response: assigning separate owners to deployment and investigation prevents a dependency update from prematurely closing the entire incident.

As a design reference, the Australian Information Security Manual, in its December 2026 edition, recommends temporary credentials for applications and workloads, centralized management of static credentials, and separate identities across applications and environments. For CI/CD, it also proposes restricting each secret to the task that needs it and rotating it immediately when compromise is suspected. These measures reduce the trust connections that a single identity can open. [Information Security Manual](https://www.cyber.gov.au/sites/default/files/2026-11/Information%20security%20manual%20%28December%202026%29.pdf).

One concrete application of those principles would be to build a small inventory for each service: owner, environment, identity used, accessible resources and revocation procedure. The editorial lesson drawn from this case is to turn that inventory into an operational tool. If nobody knows who can invalidate a credential, having a secrets manager does not by itself solve coordination during an emergency.

It is also useful to rehearse recovery in a controlled environment: revoke a test identity, issue its replacement and check that the service continues working without accepting the previous one. That exercise provides a verifiable criterion for maintainability. Instead of measuring only how long the team takes to ship a fix, it allows the team to measure how long it takes to restore a known access state. These are engineering recommendations derived from the analysis, rather than experimental results from the report.
