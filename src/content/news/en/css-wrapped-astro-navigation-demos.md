---
translationId: css-wrapped-static-architecture-20261221
lang: en
slug: css-wrapped-astro-navigation-demos
title: "How CSS Wrapped built adaptable navigation on top of static HTML"
description: "CSS Wrapped shows how to combine Astro, an accessible table of contents, and reproducible demos across different levels of browser support."
publishedAt: 2026-12-21
sourceName: "Chrome for Developers"
sourceTitle: "CSS Wrapped 2026: How we built it"
sourceUrl: "https://developer.chrome.com/blog/css-wrapped-2026-case-study"
author: "Conquense Dev Editorial"
tags: ["frontend", "css", "astro", "accessibility"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 21, the Chrome team published how it built CSS Wrapped 2026, a page showcasing 33 additions to the web platform. The case study addresses two common problems for documentation sites. The table of contents needs to stay useful in browsers with different capabilities, and each demo needs to be maintainable alongside the text that explains it. Astro generates the page statically. A central manifest sets the order of the sections and supplies both the navigation and parts of the metadata. Each feature keeps its explanation and technical links in its own module. [Chrome for Developers case study](https://developer.chrome.com/blog/css-wrapped-2026-case-study)

## The table of contents works from the initial HTML

The sidebar groups arrive expanded in the HTML, with direct links to the sections. In browsers that support them, `scroll-target-group` and `:target-current` highlight the link for the content being read. The site also has a visual implementation based on scroll-driven animations and an `IntersectionObserver` implementation for browsers that support neither CSS option. The initial markup preserves access to the sections even when the visitor turns off JavaScript. [Table of contents implementation](https://developer.chrome.com/blog/css-wrapped-2026-case-study#four-tier-scrollspy-fallback-strategy)

The visual highlight and the accessible state call for different checks. In the version that uses `:target-current`, a script keeps `aria-current` in sync with the active link. Assistive technologies can then pick up a state that CSS alone expresses visually. For a team maintaining a similar table of contents, this translates into specific tests. Check that the links work with JavaScript disabled, that focus stays visible when moving through them by keyboard, and that the highlighted item matches the one announced by the accessibility interface when the script runs. A change in color on its own tells you little about those behaviors. [Active state details](https://developer.chrome.com/blog/css-wrapped-2026-case-study#four-tier-scrollspy-fallback-strategy)

## The recording is part of the demo's code

All 30 interactive demos live in Git and sync to CodePen. Each includes a `recording.json` file that describes the actions to capture. The recorder plays the sequence in headless Chrome and captures frames through the Chrome DevTools Protocol. The site offers the video as an alternative for readers whose browsers lack support for the feature being demonstrated. [Recording workflow](https://developer.chrome.com/blog/css-wrapped-2026-case-study#automatically-scripted-video-fallbacks)

Keeping the sequence beside the demo lets reviewers examine the example and the steps that demonstrate it in the same change. If a selector or the main interaction changes, review can catch that the script needs updating too. Regenerating the video preserves the framing and the sequence, making versions easier to compare when the design changes. The recording exercises a sequence in the engine that runs it. Keyboard navigation and behavior in other engines remain checks for the site itself.
