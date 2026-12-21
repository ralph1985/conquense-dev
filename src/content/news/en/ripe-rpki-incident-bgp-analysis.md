---
translationId: cloudflare-rpki-bgp-outage-analysis-20261218
lang: en
slug: ripe-rpki-incident-bgp-analysis
title: "Analysis of RIPE’s RPKI incident shows measurable effects on BGP"
description: "Cloudflare and RIPE NCC examine how a temporarily invalid trust certificate affected routes, visibility, and the volume of BGP updates."
publishedAt: 2026-12-18
sourceName: "Cloudflare Blog"
sourceTitle: "Observing BGP during an RPKI outage"
sourceUrl: "https://blog.cloudflare.com/bgp-during-rpki-outage/"
author: "Bryton Herdes and Ties de Kock"
tags: ["security", "networking", "systems", "reliability"]
readingTime: 6
aiDisclosure: "AI-generated content."
---

An analysis published by Cloudflare and RIPE NCC shows how a brief failure in publishing an RPKI certificate spread into Internet routing. The report examines BGP data from the November 18 incident and offers a concrete operational lesson: a layer designed to validate routes can itself become a point of fragility when validators and operator policies react differently to a failure.

The problem began when RIPE NCC’s trust anchor certificate became available up to about fifteen minutes before its validity period began. Validators that downloaded the temporarily invalid certificate could lose the validation data associated with that root. Because the certificate sits at the top of the RPKI hierarchy, an error there can invalidate the information that depends on it.

The article compares access logs for the certificate with data from RIPE RIS collectors. The authors reconstructed active BGP sessions and used a pre-incident snapshot of VRPs—the data derived from route origin authorizations—to classify announcements. This methodology matters: it makes it possible to observe both which routes appeared or disappeared and when systems recovered valid information.

During the incident, thousands of announcements that had previously been invalid became visible to collectors. With validation data missing, those prefixes moved to a “NotFound” state, which many networks accept. The report also found up to 85 previously valid prefixes that became invisible when they entered that state, pointing to networks that filter “NotFound” routes. Such a policy can withdraw legitimate routes when the system supplying validation data temporarily fails.

The authors also observed an extraordinary increase in BGP UPDATE messages. Some of the extra traffic was associated with networks that propagate RPKI state in BGP communities: when a prefix changed from “Valid” to “NotFound” and then back to “Valid,” it triggered unnecessary updates and route changes. The article recommends not exporting those states as transitive attributes and following RFC 10102 guidance.

Two practical measures stand out. The first is implementing RFC 10097, which defines rules for handling old or not-yet-valid certificates and reduces the risk that they break validation. The second is for origin validation to accept routes in both “Valid” and “NotFound” states; rejecting the latter can turn an RPKI interruption into a traffic outage for customers.

The study does not claim that every network experienced the same consequence: impact depended on validator implementation and filtering rules. Its technical value lies precisely in combining standards, logs, and routing data to show how local resilience decisions can amplify or contain a shared incident.
