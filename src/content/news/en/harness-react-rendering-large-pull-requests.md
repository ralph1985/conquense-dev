---
translationId: harness-react-diff-rendering-20261222
lang: en
slug: harness-react-rendering-large-pull-requests
title: "How Harness renders code reviews with more than 3,000 files in React"
description: "Harness keeps every file reachable from the change tree and limits full diff table rendering to rows near the viewport."
publishedAt: 2026-12-22
sourceName: "Harness"
sourceTitle: "How Harness Code renders 3,000-file pull requests without freezing the tab"
sourceUrl: "https://www.harness.io/blog/large-pull-request-rendering-react"
author: "Harish Viswanathan"
tags: ["react", "frontend", "web-performance", "code-review"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

A code review's file tree has to let reviewers jump to any change, even when the browser has drawn only the first few. Harness Code used to load its change list in batches as the user scrolled. Selecting a distant file in the tree could leave the interface without an element to scroll to. Mounting the full list solved that problem, but in a test with about 650 files it froze the tab for roughly 30 seconds, even though the network request finished in about 60 milliseconds. Harness has described a redesign that handles reviews with more than 3,000 files. [Harness engineering write-up](https://www.harness.io/blog/large-pull-request-rendering-react)

Each file keeps an outer element in normal document flow. That element can reserve empty space while still serving as a destination for the file tree. Near the viewport, React mounts the interactive header and viewer. The work is spread across animation frames, with a separate queue for building the diff tables. A row with focus or an open comment box stays mounted. Scrolling to another part of the review therefore leaves the comment editor intact.

The height estimate affects both the position of the text and how much work the browser does. If a row reserves too little space, the rows below it can come close enough to start mounting early. Harness estimates the number of visual lines the code will occupy based on the available width and the display mode. In a split diff, each column has less room and long lines wrap sooner. Previously visited rows can reuse their measured height and the parsed diff data. When a reviewer selects a file in the tree, the interface adjusts its position for a bounded interval while nearby rows settle.

The team also measured the cost of splitting the response into per-file diffs. In a separate test with 671 files and 1.7 MB of data, that step took about 23 milliseconds on the main thread. The freeze observed when mounting the full review came from building and committing hundreds of tables. Measuring the two stages separately changed where an optimization would pay off. [Measurements and viewer design](https://www.harness.io/blog/large-pull-request-rendering-react)

A regression test for a similar interface can follow the steps a reviewer takes. Open a large review, select a distant file from the tree and wait for nearby elements to load, then check whether the target remains visible. Repeat the sequence with a draft comment open to check that the interface preserves its state. A main-thread trace recorded during those steps can reveal a spike in work even when the server responds promptly.
