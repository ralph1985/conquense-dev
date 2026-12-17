---
translationId: kubernetes-138-job-scheduling-topology-20261216
lang: en
slug: kubernetes-138-distributed-job-scheduling
title: "Kubernetes 1.38 lets Jobs declare how their pods should be grouped"
description: "The beta integration brings group capacity and topology requirements for distributed workloads into the Job manifest."
publishedAt: 2026-12-16
sourceName: "Kubernetes"
sourceTitle: "Kubernetes v1.38: The Lotus of the Heart"
sourceUrl: "https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/"
author: "Kubernetes v1.38 Release Team"
tags: ["kubernetes", "distributed-systems", "infrastructure"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

Kubernetes 1.38, released on December 16, adds a beta feature that lets a Job declare its scheduling requirements in its own manifest. The `spec.scheduling` field can express that several pods must be schedulable as a group or that they need to share a network topology domain. For distributed training, those requirements can determine whether a job starts with the processes it needs and how much time those processes spend communicating. The feature requires explicit enablement. [Kubernetes 1.38 announcement](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/)

Consider a Job with eight processes that exchange results on every iteration. With ordinary scheduling, a cluster can place five pods and leave the rest pending because it lacks capacity. Those five can occupy resources while the application waits for their peers. With a group policy known as gang scheduling, the scheduler checks that it can place the required minimum before binding the pods. If the manifest adds a topology constraint, the scheduler must also find that capacity within the chosen domain, such as a single zone. A cluster with eight free slots spread across multiple zones could therefore leave the Job pending. [Job API documentation](https://kubernetes.io/docs/concepts/workloads/controllers/job/)

The change also affects who creates and maintains the scheduling objects. With the integration enabled, the Job controller creates a `Workload` and a `PodGroup` before creating the pods of a standalone Job. The pods are associated with the group, which holds the policy used by the scheduler. The documentation points out a detail that matters when migrating manifests. The server can accept a topology constraint on the Job and omit it from the resulting objects if the corresponding feature is disabled. An integration test can therefore check both that the manifest is accepted and that the policy reaches the `PodGroup`. [Job controller behavior](https://kubernetes.io/docs/concepts/workloads/controllers/job/)

A test with deliberately fragmented capacity can verify two different outcomes. With insufficient capacity in every domain, the group should remain pending. Once the required capacity becomes available within one domain, the pods should be schedulable together. In a shared cluster, it also matters how long the Job waits before starting and how long it takes to complete. Placing pods closer together can reduce communication time while increasing the wait to bring the necessary resources together.

The integration makes a dependency visible in the manifest that might otherwise remain implicit in the application's startup behavior. Its operational value comes from being able to verify that dependency in the cluster and distinguish a wait caused by the placement policy from a failure that occurs after the processes are running.
