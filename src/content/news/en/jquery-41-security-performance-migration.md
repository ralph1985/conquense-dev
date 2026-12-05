---
translationId: jquery-41-redos-deduplication-maintenance-20261117
lang: en
slug: jquery-41-security-performance-migration
title: "jQuery 4.1: security and performance in frontend maintenance"
description: "The update fixes a regular expression hang and optimizes duplicate removal, while the 3.x branch moves to critical fixes only."
publishedAt: 2026-11-17
sourceName: "Official jQuery Blog"
sourceTitle: "jQuery 4.1.0 and 3.8.0 Released: Passing the Torch"
sourceUrl: "https://blog.jquery.com/2026/11/17/jquery-4-1-0-and-3-8-0-released-passing-the-torch/"
author: "Conquense Dev Editorial"
tags: ["javascript", "jquery", "frontend", "security", "performance"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

The jQuery team released versions 4.1.0 and 3.8.0 on November 17. The latter is the final planned feature release for 3.x, which will continue receiving only critical security and bug fixes. For developers maintaining existing applications, the news creates two tasks: reviewing exposure to defects and preparing the dependency upgrade. [Official announcement](https://blog.jquery.com/2026/11/17/jquery-4-1-0-and-3-8-0-released-passing-the-torch/).

A fix shared by both releases addresses regular expression denial of service, known as ReDoS. The patch removes an ambiguity in how selectors recognize hexadecimal escapes. A long sequence followed by an invalid character could trigger a combinatorial exploration of alternatives and freeze the page. The change includes a test that constructs a problematic input and checks that processing finishes within one second. That threshold belongs to the test; it is not a general latency guarantee. [Code and regression test](https://github.com/jquery/jquery/commit/d41cf7ddbdd1c48a0a4c577026f83731c451073e).

The testing lesson is specific: rejecting invalid input is insufficient if rejection takes too long. As an editorial recommendation, teams that construct selectors dynamically should review their inputs and add adversarial cases alongside functional examples. Whether a particular application is exploitable requires examining how those values reach the selector; the existence of the defect alone does not establish that exposure.

For performance, 4.1 improves the duplicate removal phase of `jQuery.uniqueSort`. Previously, it used repeated deletions and an auxiliary array; it now compacts elements using two indices. That phase moves from quadratic worst-case behavior to a linear pass with constant additional space, preserving order and updating the result in the same container. The distinction matters: the operation retains an earlier sorting step, so describing the entire function as linear would be incorrect. [Implementation change](https://github.com/jquery/jquery/commit/35789e7687d31512072098ce0d826079904938d2).

When preparing a major version upgrade, it is useful to separate the dependency change from broad refactoring. The official guide documents incompatibilities introduced in 4.0, including removed APIs, changes to CSS unit assignment, and a dedicated entry point for using the factory in environments such as JSDOM. These details help prevent a test suite from failing because of loading configuration before it can check actual interface behavior. [Upgrade guide](https://jquery.com/upgrade-guide/4.0/).

A reasonable strategy is to record critical user journeys first, upgrade in a test environment, and resolve jQuery Migrate warnings. Its development version provides diagnostics that the compressed build does not display. The guide recommends subsequently removing the tool and verifying the application again. This provides an observable completion criterion: forms, events, and requests continue working without permanently depending on a compatibility layer. [Recommended procedure](https://jquery.com/upgrade-guide/4.0/).
