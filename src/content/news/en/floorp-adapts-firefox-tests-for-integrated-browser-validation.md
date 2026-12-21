---
translationId: floorp-mozilla-browser-test-infrastructure-20261212
lang: en
slug: floorp-adapts-firefox-tests-for-integrated-browser-validation
title: "Floorp adapts Firefox tests to validate the assembled browser"
description: "Floorp explains how it selects and runs Mozilla tests against its integrated browser, and what limits remain in that coverage."
publishedAt: 2026-12-12
sourceName: "Floorp Blog"
sourceTitle: "Floorp Advent Calendar 2026 — Bringing Mozilla's Test Infrastructure into Floorp"
sourceUrl: "https://blog.floorp.app/en/development/261212-mozilla-test-infrastructure/"
author: "Ryosuke Asano"
tags: ["testing", "browsers", "firefox", "maintainability"]
readingTime: 5
aiDisclosure: "AI-generated content."
---

Floorp has described how it reuses part of Firefox’s testing infrastructure to check the browser it builds on that foundation. The useful lesson for other derived software projects is that using an existing suite can save years of work, but it does not automatically make the original tests a valid guarantee for a modified product.

The coverage includes tools from Firefox’s source tree such as xpcshell, for JavaScript modules, and mochitest and browser-chrome, which exercise interfaces and browser behavior in conditions close to a real session. This kind of testing helps catch failures that isolated function checks miss: problems with startup, windows, tabs, or interactions with the interface.

The challenge lies in the differences between the two products. Mozilla’s tests can assume Firefox’s name, preferences, and capabilities. Floorp adds features, changes others, and removes some. Therefore, running the entire suite and treating the result as a verdict would be misleading: a test might fail because a Firefox expectation does not apply to Floorp, or pass without covering a feature unique to the derivative.

The described workflow starts by pinning the Firefox version on which Floorp is based. The `floorp-runtime.lock.json` file records the runtime commit and tree; candidate tests are collected from that specific revision. Browser-chrome cases are classified, and selected targets are saved in a manifest. This means a later run can explain which tests were chosen and which source they came from, rather than relying on a shifting or implicit selection.

The infrastructure then runs those tests on change requests against the assembled browser. This distinction matters: passing source-level checks does not prove that the integrated application behaves correctly. Results are preserved alongside information connecting the runtime, Floorp source, and tested package. If a regression appears, that evidence chain helps identify the particular combination that produced it.

The current scope has clear limits. The described workflow runs on Linux x86_64; by itself, it does not prove behavior on Windows, macOS, or Linux aarch64. Nor does it replace final checks on the signed package that is distributed. It is an earlier layer for finding integration problems before the product reaches that final verification.

The practical lesson is to keep test selection and provenance under control. Reusing mature tests is efficient when a project identifies which contracts still apply, pins the source version, and makes clear which platform and artifact were evaluated. Inherited coverage is valuable, but its relevance depends on explicit decisions by the team maintaining the derivative product.
