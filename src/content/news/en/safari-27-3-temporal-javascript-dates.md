---
translationId: safari-273-temporal-date-models-20261214
lang: en
slug: safari-27-3-temporal-javascript-dates
title: "Safari 27.3 adds Temporal, giving JavaScript three distinct ways to model dates"
description: "Temporal arrives in Safari, making it easier to model calendar dates, instants, and local schedules with explicit rules for clock changes."
publishedAt: 2026-12-14
sourceName: "WebKit"
sourceTitle: "WebKit Features for Safari 27.3"
sourceUrl: "https://webkit.org/blog/18661/webkit-features-for-safari-27-3/"
author: "Kiet Ho, Antoine Quint, Brandel Zachernuk, Anne van Kesteren, Tim Nguyen, John Wilander, Keith Miller, and Jen Simmons"
tags: ["javascript", "safari", "browser-apis", "testing"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

Safari 27.3 adds `Temporal`, a native JavaScript API that can separately represent the date printed on an invoice, the instant a payment arrived, and the local time at which a task should run. That distinction affects which operations make sense for each value and what data should be preserved when the browser sends information to the server. [WebKit’s announcement](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/)

### Three values with different operations

Suppose a rental application records the last day of a lease. That value fits `Temporal.PlainDate`, which preserves the calendar day without assigning it a time or time zone. The record of when both parties signed fits `Temporal.Instant`, which places the signature on the timeline and allows the application to sort events involving users in different countries. A key handover scheduled for 4 p.m. in Madrid can be represented with `Temporal.ZonedDateTime`, which brings together the instant, the local time, and the time zone. The application can use that zone for local scheduling and also derive the instant a notification system needs. [MDN’s Temporal reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal)

The difference shows up when scheduling a task for the following day. If it must run at 4 p.m. every day, adding one calendar day preserves that local time across a seasonal clock change. If the rule calls for waiting exactly 24 hours after the last run, adding 24 hours to the same value may produce 3 p.m. or 5 p.m. the next day. Both results are correct for different business rules. Tests can check the local time in the first case and the elapsed time in the second. [MDN’s guide to zoned date arithmetic](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/add)

### What the application needs to decide

A time entered into a form may occur twice when the clocks go back or fall into a gap when they go forward. When constructing a `ZonedDateTime`, the `disambiguation` option lets the application decide how to handle both cases. A booking form can use `reject` and ask the user to select another time if the choice requires confirmation. An importer with an agreed rule can resolve the value automatically and document that rule with tests for both clock changes. [MDN’s disambiguation options](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime)

Adoption can start with one field whose meaning is clear. For a lease end date, the change can be tested from selection in the form to retrieval from the API, using clients in different time zones. Preserving the value as a calendar date throughout that journey avoids assigning a midnight the user never entered. The API’s arrival in Safari gives teams more options for implementing that contract in the browser. The choice between the native API and a compatibility layer depends on which versions the application still supports. [MDN’s Temporal compatibility reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal)
