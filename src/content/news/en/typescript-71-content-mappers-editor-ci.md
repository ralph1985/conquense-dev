---
translationId: typescript-71-stable-content-mappers-20261217
lang: en
slug: typescript-71-content-mappers-editor-ci
title: "TypeScript 7.1 brings single-file components to tsc type checking"
description: "Content mappers connect formats such as .vue and .astro to TypeScript so teams can type-check embedded code from the command line."
publishedAt: 2026-12-17
sourceName: "Microsoft TypeScript Blog"
sourceTitle: "Announcing TypeScript 7.1"
sourceUrl: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/"
author: "Daniel Rosenwasser"
tags: ["typescript", "frontend", "tooling", "continuous-integration"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

TypeScript 7.1 is now available as a stable release and adds *content mappers*, extensions that allow the compiler to analyze JavaScript and TypeScript embedded in other formats. A single-file component can combine a template, a block of code and styles. The language service used by an editor and the command-line type checker have needed separate integrations to understand that mix. The new compiler release gives both a common integration point. [TypeScript 7.1 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)

The project registers a mapper package in `compilerOptions.contentMappers` inside `tsconfig.json`. The package can declare which extensions it recognizes, and the team can specify them in the configuration. When a file enters the program through an import or project configuration, TypeScript asks the mapper for a virtual representation and a position map. That correspondence allows an error detected in the generated code to point to the relevant part of the component the developer has open. Microsoft demonstrates Vue, Astro and CSS Modules in a single project and notes that some ecosystem mappers are still distributed as prereleases.

Enabling the mapper means running an external program. On the command line, `tsc` requires `--runExternalCode`. In VS Code, the integration requires a trusted workspace and permission to run the mapper. That decision also affects continuous integration. Adding the package to the lockfile gives the team a specific version to review and reproduce. If the check processes external contributions, the environment running those dependencies should have permissions appropriate to the job. [Content mapper configuration and permissions](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/#content-mappers)

A small migration can reveal where the integrations behave differently. A test project with a valid component and another with a deliberate type error lets the team check whether the editor and CI command point to the same part of the file. It is worth adding one component imported by another file and one picked up through `include`, since these are two ways to enter the program. If the project also uses CSS Modules, a reference to a nonexistent class can show what types the chosen mapper provides.

The adoption decision depends on which checks each tool performs today. A framework may provide its own diagnostics for templates or conventions. Before retiring its validation command, the team can run both workflows against the same cases and see which errors each still catches. A mapper version change can then be checked against those cases again, in both the editor and CI.
