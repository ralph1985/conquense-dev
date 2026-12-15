---
translationId: meta-xstream-event-time-cutover-20261214
lang: en
slug: meta-xstream-event-time-migration
title: "How Meta migrated its data streams with an event-time cutover"
description: "Meta moved XStream state to local RocksDB and designed a write handover, side-by-side validation, and data repair after rollback."
publishedAt: 2026-12-14
sourceName: "Engineering at Meta"
sourceTitle: "From Batch to Streaming: Reusing a Migration Methodology at Meta Scale"
sourceUrl: "https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/"
author: "Zihao Tao, Morteza Hamzi, Weijia Deng, Brock M, Henry Hu, and Jack Hsueh"
tags: ["distributed-systems", "streaming", "rocksdb", "migrations"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 14, Meta published how it moved the state of hundreds of live pipelines on XStream, its stream processing platform. Those pipelines compute signals that ad ranking models read in real time. Previously, every state read or update required a request to ZippyDB, a distributed database. The team took advantage of each pipeline repeatedly accessing the same keys and moved the state to local disk with RocksDB. Periodic cloud storage backups allow the state to be recovered after a machine failure. [Meta's technical case study](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)

The handover was defined by the end of each data window, measured in event time. Each version could therefore decide whether it owned a result even if it processed events behind the other. Meta deliberately allowed overlap at the exact cutover point. The store keeps the last write it receives, so an older result that arrives late can temporarily displace a more recent one. The user's next update recomputes the full window and restores the current value. [Write cutover design](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)

Side-by-side validation also had to account for timing differences. The team compared values when two writes for the same user occurred almost simultaneously. For the rest, it checked coverage, meaning whether the new version also produced a record for the user. A minimum sample size kept an hour with very little data from passing automatically. This distinction matters for low-traffic pipelines. Two empty datasets can match even when a pipeline has stopped emitting results, so a check with insufficient evidence waits for a review with more data. [Data quality checks](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)

During the validation period after the handover, the old version kept consuming events and updating its own state. It could therefore resume writing immediately if a problem surfaced. Repairing values already served by the new version took additional work. A temporary job started from a state backup and replayed events since the cutover to rewrite the affected results. Until that job or a later update replaced them, consumers could still read values produced by the new version. [Rollback and repair mechanism](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)

For a team planning a similar migration, the length of the observation period has a concrete operating cost. Keeping both versions ready to write consumes capacity, and if a rollback is needed, each additional hour on the new version adds to the history that must be replayed. The size of each migration batch depends both on how long the new pipeline takes to accumulate the history it needs and on how long it would take to correct results already available to consumers. [Capacity and rollback in XStream](https://engineering.fb.com/2026/12/14/data-infrastructure/from-batch-to-streaming-reusing-a-migration-methodology-at-meta-scale/)
