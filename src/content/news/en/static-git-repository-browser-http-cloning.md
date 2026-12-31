---
translationId: static-git-browser-http-publication-20261226
lang: en
slug: static-git-repository-browser-http-cloning
title: "A static website can display Git repositories and let readers clone them"
description: "Alex Chan explains how a static HTTP server can deliver source and history pages, downloadable files, and working Git clones."
publishedAt: 2026-12-26
sourceName: "alexwlchan"
sourceTitle: "Publishing Git repos with a static site generator"
sourceUrl: "https://alexwlchan.net/2026/static-git/"
author: "Alex Chan"
tags: ["git", "frontend", "static-web", "http"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

On December 26, Alex Chan published an account of moving the publication of personal Git repositories to a self-hosted website. Each project has pages for browsing the file tree, looking through the history, or reading an individual change. Visitors can also download a copy of the latest code or clone the repository to work with its history. The interface is generated before deployment and served as HTML, with no JavaScript running in the browser. [alexwlchan](https://alexwlchan.net/2026/static-git/)

The data comes from a collection of bare Git repositories, which have no working tree. An explicit list determines which repositories the generator exports to the public site. At build time, the generator reads the repositories with `pygit2` and caches the extracted data using the latest commit ID. That lets it skip rereading the repository in many builds. The output includes HTML pages, individual files, and a compressed archive containing the latest versions of the files. Caddy serves the resulting build output. [Alex Chan’s publishing pipeline](https://alexwlchan.net/2026/static-git/)

Cloning uses Git’s basic HTTP transport. The client consults files such as `info/refs` and `objects/info/packs` to discover available references and packfiles. Git provides `git update-server-info` to prepare those indexes. From there, the server can answer the client’s requests with static files. The HTML representation of the history and the objects Git uses to reconstruct it are two products of the publishing process, with different consumers and different checks. [Git HTTP transport documentation](https://git-scm.com/docs/gitprotocol-http) and [git update-server-info manual](https://git-scm.com/docs/git-update-server-info.html).

Writes happen elsewhere. In Chan’s setup, a repository’s `post-receive` hook runs the project’s check script after receiving changes. When the project is public, the workflow can also rebuild the site. Outside contributors can send patches by email. This arrangement fits the case Chan describes, in which one person maintains the code and the website is designed for people who want to read or download it. [Testing and contributions in Chan’s workflow](https://alexwlchan.net/2026/static-git/)

One practical consequence is that a visual check covers only part of the publication. A history page can load correctly while the reference index advertised to the Git client still corresponds to an earlier version. To check for consistency, a maintainer can clone from the public URL and compare the resulting commit with the one displayed on the site. The cost of reading and converting the history falls on the build, so generation time and the browsing experience can also be measured independently.
