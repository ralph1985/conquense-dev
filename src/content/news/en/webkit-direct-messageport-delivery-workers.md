---
translationId: webkit-messageport-direct-delivery-20261229
lang: en
slug: webkit-direct-messageport-delivery-workers
title: "WebKit keeps the main thread from delaying messages between workers"
description: "A MessagePort change enables direct delivery within one process and lowers latency in WPE WebKit tests with a busy main thread."
publishedAt: 2026-12-29
sourceName: "Igalia WebKit Team"
sourceTitle: "WebKit Igalia Periodical #92"
sourceUrl: "https://blogs.igalia.com/webkit/blog/2026/wip-92/"
author: "Igalia WebKit Team"
tags: ["webkit", "javascript", "workers", "web-performance"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

WebKit has changed how it delivers `MessagePort` messages between workers or worklets running in the same process. Igalia documented the change on December 29. Previously, a long task on the main thread could delay a conversation between two background threads. One example was an `AudioWorklet` receiving data from a worker. Fixing that internal route removes a source of latency without changing the API applications use. [Igalia report](https://blogs.igalia.com/webkit/blog/2026/wip-92/)

`MessageChannel` creates two connected ports. An application can transfer one of them to connect two contexts. In WebKit's previous delivery route, sending and receiving after a port transfer could involve the main thread even when both endpoints were on background threads in the same process. If the main thread was busy, it took longer to handle the message. With direct delivery, the engine pairs the ports on the first send that meets those conditions. Subsequent messages enter the receiver's queue, and the engine wakes its thread. Each channel protects its own queues. [WebKit change](https://github.com/WebKit/WebKit/commit/032ca0915515e522d6b41e20d29f0c63f56a652e)

Delivery order deserves as much attention as speed. When the direct route starts, the receiver first takes any messages still pending on the previous route. If a port is transferred again, WebKit ends the pairing and returns queued messages to the general delivery mechanism ahead of later sends. A regression test can therefore check that the sequence is preserved even when the engine changes how it delivers messages while the channel is in use. The patch includes a dedicated test for that transfer. [Tests for the change](https://github.com/WebKit/WebKit/commit/032ca0915515e522d6b41e20d29f0c63f56a652e)

In a release build of WPE WebKit, the median time for 1,000 round trips between two workers fell from 70.5 to 14 milliseconds. The same test, with the main thread busy for 20 out of every 25 milliseconds, fell from 373 to 13 milliseconds. Those figures measure the message route in that environment. To find out how much a particular application gains, it would also be necessary to measure the work at each endpoint and the size and frequency of the messages. [WebKit measurements](https://github.com/WebKit/WebKit/commit/032ca0915515e522d6b41e20d29f0c63f56a652e)

The case suggests a way to test applications that rely on coordination between threads. A test can send numbered messages while the interface runs a costly task, record the time each response takes, and check the order after transferring a port. It is also worth distinguishing delivery delay from the time the receiver spends processing each message. Testing both scenarios, with the main thread idle and under load, helps reveal whether the problem comes from application work or from a browser dependency that an idle measurement would hide.
