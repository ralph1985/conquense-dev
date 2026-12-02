---
translationId: github-oauth-redirect-fragments-migration-20261130
lang: en
slug: github-oauth-callbacks-without-fragments
title: "GitHub will remove fragments from OAuth callbacks: preparing the migration"
description: "The restriction arrives in February 2027 and calls for reviewing the connection between authorization callbacks and frontend routes."
publishedAt: 2026-11-30
sourceName: "GitHub Changelog"
sourceTitle: "Deprecating redirect URI fragments for OAuth and GitHub Apps"
sourceUrl: "https://github.blog/changelog/2026-11-30-deprecating-redirect-uri-fragments-for-oauth-and-github-apps/"
author: "Conquense Dev"
tags: ["security", "oauth", "frontend", "maintainability"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

GitHub announced on November 30 that, starting February 1, 2027, it will reject OAuth requests whose redirect URI contains a fragment, the portion introduced by `#`. This affects OAuth Apps and GitHub Apps on github.com; GitHub Enterprise Server is excluded. During the transition, warnings appear in application settings and during user sign-in. [GitHub announcement](https://github.blog/changelog/2026-11-30-deprecating-redirect-uri-fragments-for-oauth-and-github-apps/).

The underlying rule predates the announcement: OAuth 2.0 states that the redirection endpoint cannot include a fragment. The authorization code flow uses that endpoint to return the code to the client. It helps to distinguish the address registered to receive the response from the destination the application wants to display after sign-in. These serve different responsibilities within the user journey. [RFC 6749, published in October 2012](https://www.rfc-editor.org/rfc/rfc6749).

The protocol's security update adds another relevant criterion: compare registered addresses using exact matching, with an exception for localhost ports in native applications, and avoid open redirects. Moving the destination into a parameter that accepts any URL would therefore also be an unsuitable solution. [RFC 9700, published in January 2025](https://www.rfc-editor.org/rfc/rfc9700).

As an implementation proposal, a team could establish a dedicated callback, such as `/auth/github/callback`, and handle navigation to the working screen afterward. In an application using routes such as `/#/projects`, this allows the navigation scheme to remain while the authorization entry point is reviewed. Before adopting this solution, the team needs to check that hosting serves the callback correctly and that the responsible code can process the response.

The review should start with a small inventory: the address configured with the provider, the value sent when initiating sign-in, and the application's behavior on return. Comparing these three elements for each environment helps locate differences between development, testing, and production. Searching for the `#` character can guide diagnosis, but dynamically constructed addresses and configuration managed outside the repository also deserve inspection.

To validate the migration, we suggest testing sign-in from a fresh session, consent cancellation, and the return to an internal screen. Opening the callback directly and checking how it responds to an incomplete request is also useful. If there is a destination after sign-in, tests should verify that only internal destinations anticipated by the application are accepted.

These checks are editorial engineering recommendations, rather than additional requirements announced by GitHub. Their value lies in turning a configuration adjustment into a verifiable change: sign-in ends with a valid session, navigation preserves the expected destination, and errors offer an understandable recovery path. Completion criteria should cover that entire journey alongside updating the registered address.
