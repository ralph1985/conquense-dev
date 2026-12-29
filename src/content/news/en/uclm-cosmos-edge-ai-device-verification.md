---
translationId: uclm-cosmos-edge-ai-service-verification-20261214
lang: en
slug: uclm-cosmos-edge-ai-device-verification
title: "UCLM will study how to verify commands from local AI before execution"
description: "The COSMOS project combines small language models and explicit rules to coordinate devices in digital health, agriculture, and industry."
publishedAt: 2026-12-14
sourceName: "Escuela Superior de Informática de la UCLM"
sourceTitle: "Nuevo proyecto de investigación nacional COSMOS en el grupo ARCO"
sourceUrl: "https://esi.uclm.es/index.php/2026/12/14/proyecto-cosmos-edge-ai-arco/"
author: "Escuela Superior de Informática de la UCLM"
tags: ["castilla-la-mancha", "applied-ai", "iot", "verification"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

The ARCO group at the University of Castilla-La Mancha will investigate how to coordinate sensors, services, and physical equipment using AI that runs close to the devices. On December 14, the School of Computer Science in Ciudad Real presented COSMOS, a project scheduled to run through November 2029. Its proposed architecture lets a language model formulate a plan and puts that plan through checks before it can have a physical effect. [UCLM project announcement](https://esi.uclm.es/index.php/2026/12/14/proyecto-cosmos-edge-ai-arco/)

COSMOS proposes using small language models to interpret objectives written in natural language and suggest combinations of services. A symbolic reasoning engine will evaluate those proposals using causal knowledge, safety rules, domain policies, and privacy restrictions. The engine can revise or reject a plan. The planned architecture includes formal checks, tests in an isolated environment, and monitoring during execution. The team aims to keep processing close to devices to reduce the need to send sensitive data to external servers. [Architecture announced by UCLM](https://esi.uclm.es/index.php/2026/12/14/proyecto-cosmos-edge-ai-arco/)

A hypothetical example illustrates the integration work. An instruction to irrigate a plot can translate into reading a sensor, selecting a valve, and requesting that it open. To evaluate the sequence, the engine needs to know which area the valve controls, when the reading was taken, and which conditions must be met before irrigation is authorized. If the reading is stale, the system needs a predefined response for that state. Explicitly representing these conditions makes it possible to test the same case with recent data, old data, and a disconnected sensor without moving the real equipment.

What happens after a plan is approved also matters. Between the initial check and the delivery of a command, a device can lose its connection or change state. Monitoring during execution addresses that interval. To assess whether the design works, a demonstrator could measure how long the system takes to decide, how many commands that violate the rules it identifies, and what information remains available to reconstruct the decisions. These are examples of possible evaluation measures, since the announcement describes an architecture and research objectives that still await validation.

The team, led by Félix Jesús Villanueva and Xavier del Toro García, expects to deliver a reference architecture, orchestration software, formal models of services, and evaluation tools. The planned validation covers digital health, smart agriculture, and industry. Those demonstrators will allow the researchers to study which guarantees can be expressed and checked in settings with different devices and requirements. [Project objectives and schedule](https://esi.uclm.es/index.php/2026/12/14/proyecto-cosmos-edge-ai-arco/)
