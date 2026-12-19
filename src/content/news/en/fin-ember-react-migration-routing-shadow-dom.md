---
translationId: fin-ember-react-routing-bridge-20261208
lang: en
slug: fin-ember-react-migration-routing-shadow-dom
title: "How Fin migrates from Ember to React one route at a time"
description: "Fin combines Shadow DOM, two routers, and an event bridge to migrate pages to React while its teams continue deploying the product."
publishedAt: 2026-12-08
sourceName: "Fin"
sourceTitle: "Building the React future we want, inside the Ember app we have"
sourceUrl: "https://fin.ai/blog/building-the-react-future-inside-the-ember-app"
author: "Pat O'Callaghan"
tags: ["frontend", "react", "ember", "architecture"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

Fin has moved its Inbox to an application that runs entirely on React. The move is part of a migration away from Ember in a codebase that stood at roughly two million lines at the start of the project. Pat O’Callaghan of the Frontend Experience team explains that more than 30 product teams were deploying about 45 times a day. The strategy was to let each team migrate complete pages within the existing application while preparing those pages to run in a standalone application as well. [Fin’s engineering article](https://fin.ai/blog/building-the-react-future-inside-the-ember-app).

The first prototype hosted React in an `iframe`. Style isolation came built in, but modals and floating elements were confined to the frame. The team also ran into problems with React DevTools and with the product’s guided tours, which could not reach inside the frame. The team switched to mounting React in the same document, inside a Shadow DOM. That let React use its own CSS reset and version of Tailwind while Ember kept its own. [Prototypes and style isolation](https://fin.ai/blog/building-the-react-future-inside-the-ember-app).

The division of responsibilities becomes clear during navigation. Ember retains control of the URL and hands over to React Router when users reach a migrated route. If a link on that page points to an Ember route, control returns to the host router. React pages can use their own data loaders and search parameters. At startup, they receive global values such as language and theme from the host. [Router integration](https://fin.ai/blog/building-the-react-future-inside-the-ember-app).

Shared functions such as notifications and analytics tracking went through a publish-subscribe channel. Each new event required approval from the team responsible for the migration, because someone would need to remove that dependency once the equivalent service was implemented in React. When the new application provided platform services such as notifications and observability, pages that had been running inside Ember could mount there without changes to their code. The Inbox was the first to make the switch, although the team had planned to leave it until last. [Event bridge and Inbox migration](https://fin.ai/blog/building-the-react-future-inside-the-ember-app).

The case suggests a way to check whether a route is ready to leave its host application. The same page can be tested in both mounting configurations, opened directly with search parameters, and reached through links and browser history. Shared services can be tested separately, with particular attention to events that still need a consumer in Ember. That list of dependencies helps estimate the remaining work even when the page already looks finished inside the old interface.
