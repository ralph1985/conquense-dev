---
translationId: messaging-load-test-baselines-self-service-20261231
lang: en
slug: self-service-load-testing-reproducible-baselines
title: "How a messaging backend made load testing self-service"
description: "An InfoQ case study shows how to stabilize the test environment, compare against traceable baselines, and integrate load testing into CI/CD."
publishedAt: 2026-12-31
sourceName: "InfoQ"
sourceTitle: "Building a Self-Service Performance Testing Platform"
sourceUrl: "https://www.infoq.com/articles/performance-testing-platform-self-service/"
author: "Raisa Lipatova"
tags: ["testing", "performance", "ci-cd", "observability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

A performance engineering team went from about five manual load tests per quarter to more than 200 automated runs for a messaging backend. Team member Raisa Lipatova describes in InfoQ how the environment became a service developers could use directly. The change mattered to infrastructure teams as well. When latency increased after a component or cluster upgrade, they needed to know which version the result was compared against and whether the difference could be reproduced. [InfoQ case study](https://www.infoq.com/articles/performance-testing-platform-self-service/)

One early problem was the load the test itself generated. To give simulated users access, the scenario concentrated too many logins at the start of the run and exceeded even the observed production peak rate. The team prepared the data needed to simulate users who were already signed in and adjusted login and reconnect rates to match production. This detail affects what a test can tell you. Two runs with the same request volume can put different pressure on authentication, caches, or the database if the mix of operations changes. [Workload design and data preparation](https://www.infoq.com/articles/performance-testing-platform-self-service/)

The team stored its results in VictoriaMetrics and could mark specific runs as baselines. The automated workflow eventually handled deployment, environment checks, warm-up, the test itself, and reporting. To interpret deviations, Lipatova describes how the team broadened monitoring to cover the network, load balancers, and other dependencies. During a transition to Kubernetes, the tests showed increased latency before a production incident. The smaller test environment could not reproduce the exhaustion of the `conntrack` limit that eventually affected the live service. That difference between environments helps determine which signals warrant investigation and which need an additional check at production scale. [Baselines, automation, and the incident](https://www.infoq.com/articles/performance-testing-platform-self-service/)

The team added AI once it already had structured, comparable reports. During initial validation, the automated analysis agreed with the human assessment in more than 80% of runs. Ambiguous cases still went through manual review, and the team reused previously reviewed reports to check changes to the model, configuration, or instructions. The figure measures agreement within the process described. For a team already running tests in CI/CD, one way to apply the case is to keep the tested version, workload profile, and chosen baseline with each result. A latency alert then opens up a comparison someone else can repeat and examine. [Validation of automated reports](https://www.infoq.com/articles/performance-testing-platform-self-service/)
