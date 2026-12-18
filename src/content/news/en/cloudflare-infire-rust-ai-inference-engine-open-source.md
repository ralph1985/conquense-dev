---
translationId: cloudflare-infire-rust-inference-engine-20261211
lang: en
slug: cloudflare-infire-rust-ai-inference-engine-open-source
title: "Cloudflare open-sources Infire and explains its approach to AI inference"
description: "The team explains why it built a Rust inference engine, focusing on control over batching, memory, and CUDA kernels to make better use of GPUs."
publishedAt: 2026-12-11
sourceName: "Cloudflare Blog"
sourceTitle: "Open-sourcing Infire: Lessons from building an inference engine in Rust"
sourceUrl: "https://blog.cloudflare.com/open-sourcing-infire/"
author: "Sven Sauleau"
tags: ["Rust", "applied AI", "GPU", "open source"]
readingTime: 4
aiDisclosure: "AI-generated content."
---

Cloudflare has open-sourced Infire and shared the technical decisions behind its development. It is an inference engine written in Rust for running AI models on GPUs. The company built it to increase throughput per GPU and serve inference demand with fewer accelerators, while keeping latency as a central constraint.

The team places Infire alongside other internal projects: Omni handles model scheduling and placement, while Unweight reduces memory use for model weights. Infire focuses on the inference engine itself. Building it instead of relying solely on existing components gave the team more control over batching, memory management, and CUDA kernels. Those areas matter because a model’s production performance depends not only on its architecture but also on how work is submitted and GPU resources are shared.

Batching groups multiple requests for processing together. It can increase throughput by reducing repeated work, but it also changes the balance between accelerator utilization and the waiting time for each request. Likewise, available memory constrains which models and workloads can run concurrently. A custom engine lets a team tune these mechanisms for its serving environment, while increasing the infrastructure it must maintain and validate.

The post also describes a common challenge in AI systems: model architectures evolve quickly. The team says that when Llama 4 began to feel outdated, it shifted its engineering effort toward newer models. After implementing Kimi K2.5 in Infire, supporting Kimi K2.7 Code mostly required loading its weights because the two models shared a compatible inference architecture. Architectural compatibility can reduce the work required to add models, though it does not remove the need to validate behavior and quality for each configuration.

Rust gives the team low-level control and a different development environment from many AI libraries written in Python or C++. However, the project also depends on CUDA and compatible hardware; publishing the code does not automatically make the engine a universal fit for every GPU, model, or workload. Interested teams need to assess its build and runtime requirements and compare results against their own traffic.

Infire’s technical value lies in making explicit the optimization layers that are often hidden behind an inference API: batch scheduling, memory, and GPU execution. The public code makes its design available for inspection and reuse, and lets other teams compare its decisions with those of alternative engines. The publication does not by itself prove that a custom engine is more efficient in every environment; it does provide a concrete account of why Cloudflare built one and the trade-offs involved.
