---
translationId: servo-focus-html-interoperability-20261221
lang: en
slug: servo-focus-html-specification-scrolling
title: "A Servo benchmark clarifies when a focus() call should scroll the page"
description: "Igalia traced a Speedometer bottleneck to a mismatch between the HTML specification and the behavior of other browser engines."
publishedAt: 2026-12-21
sourceName: "Igalia Blogs"
sourceTitle: "Working on Servo and improving the web platform for everyone"
sourceUrl: "https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/"
author: "Manuel Rego"
tags: ["browsers", "javascript", "html", "testing", "web-performance"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

A performance investigation in Servo led to a change in the HTML specification. While examining Speedometer, the Igalia team found that the engine recalculated layout and could scroll the page when `focus()` was called on an element that already had focus. The sequence followed the wording of the specification, while the other engines tested skipped that work. Manuel Rego documented the case on December 21, after WHATWG merged the change to the standard on December 7. [Igalia’s report](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/) · [WHATWG change](https://github.com/whatwg/html/pull/13281)

The problem recurred in TodoMVC-jQuery, one of the Speedometer tests. Each iteration adds, completes, and removes one hundred tasks. After each operation, the application rebuilds the list and calls `focus()` on the same text input. The field already had focus during those 300 calls per iteration. The team could see the difference outside the benchmark as well. If the page was scrolled until the active field disappeared from view and `focus()` was called again, the previous version of Servo brought the field back into view. The other engines tested preserved the scroll position. [Performance investigation](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/)

The HTML algorithm now records whether the focusing steps updated focus. Only when that update occurs does it evaluate the steps that may show a visual focus indicator or scroll the element, according to the applicable options. Tests were added to Web Platform Tests so the behavior can be checked in different engines. In Servo, the patch reduced the TodoMVC-jQuery subtest time by 54 percent and raised the overall Speedometer score by 3.4 percent. Rego noted that the team found no real website with a comparable workload and that, in some popular libraries, the observed differences were on the order of microseconds. [Servo results](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/) · [Interoperability tests](https://github.com/web-platform-tests/wpt/pull/65371)

The comparison also uncovered a separate WebKit bug. A call to `focus()` scheduled a scroll that an immediate call to `window.scrollTo(0, 0)` should have been able to cancel. An early return prevented that cancellation in the case under test. WebKit merged the patch and a regression test. For teams maintaining dialogs, selectors, or flows that return focus to a control after closing, both findings suggest a concrete check. Verify which element is active and where the page ends up, including when the control already had focus before the action ran. A test that checks only the active element can pass even when the screen jumps. [Igalia’s account of the WebKit fix](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/)
