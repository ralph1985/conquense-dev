---
translationId: alphaproof-code-libsignal-maquina-20261216
lang: en
slug: alphaproof-code-libsignal-machine-code-verification
title: "AI agents help verify libsignal security down to machine code"
description: "Google DeepMind describes a Lean-based workflow with agents that proves security properties about compiled libsignal executables, using human-reviewed specifications."
publishedAt: 2026-12-16
sourceName: "Google DeepMind"
sourceTitle: "Formally Verifying Signal’s Security at the Machine-Code Level"
sourceUrl: "https://deepmind.google/documents/36/Formal_Verification_of_Signal_6_1.pdf"
author: "Swarat Chaudhuri, Andrew Ferraiuolo, Anton Kovsharov, Tej Chajed, Sam Schlesinger, Karn Seth, Jonathan Katz, Charles S.‌"
tags: ["formal verification", "security", "applied AI", "Rust"]
readingTime: 5
aiDisclosure: "AI-generated content."
---

## Proofs about the executable, not just the source code

Google DeepMind published a paper on December 16 about AlphaProof Code, a system in which people and AI agents collaborate to verify security properties with the Lean proof assistant. The team applied it to libsignal, the reference implementation of the Signal protocol, and says it proved relevant properties about its unmodified compiled machine code. The result matters to software engineering because it points to a way to narrow the gap between what is specified as secure and what the processor ultimately executes.

Formal verification turns requirements into mathematical statements and proves that a program satisfies them. Unlike ordinary tests, which exercise particular cases, a proof can cover all behaviors described by its specification. The challenge is that building formal models and proofs for production software usually takes substantial specialist effort. According to the paper, the project produced about four million lines of Lean, based on roughly 15,000 lines of Signal-specific, human-reviewed specifications and another 15,000 lines of reusable formal semantics for Arm machine code.

The workflow separates three responsibilities. First, an agent drafts specifications under human guidance; reviewer agents critique them and help check that they are not vacuous or too weak. The responsible human resolves ambiguities and approves the text that defines which properties count as valid. Next, the system compiles the code and represents it with formal semantics for AArch64. Finally, autonomous agents decompose the goals and construct proofs, which Lean checks with its kernel. A comparator mechanism confirms that a proof corresponds to a held-out copy of the approved specification.

That distinction is central: the millions of lines of agent-generated proofs are not accepted because the model is trusted, but because Lean’s verifier checks every step. The specification, however, is part of the trusted foundation. A proof can be impeccable and still fail to demonstrate human intent if that intent was expressed incorrectly. The team tested its specifications by reintroducing four previously fixed vulnerabilities and injecting dozens of synthetic and realistic bugs; it reports that the specifications detected those changes within the scope considered.

The work covers properties including forward secrecy, post-compromise security, and message confidentiality and authenticity against classical attackers. It also includes guarantees about recorded conversations against future quantum attackers, under the cryptographic assumptions in the model. The authors note that their semantics represents execution on 64-bit Arm with Linux, but does not verify the hardware or operating system. The guarantee therefore has an explicit boundary: it is not a proof that the entire platform is secure.

For teams maintaining critical software, the technical lesson is not that AI removes the need for expert review. The approach shifts some effort from writing proofs to drafting, challenging, and maintaining specifications that faithfully capture requirements. It also offers a collaboration pattern: people define the meaning of security and review the specification; agents explore and produce proofs; a small, checkable kernel validates the results. The Lean code was published on GitHub, making the artifact available for inspection. The paper presents a large-scale case, not an automatic solution ready for every repository.
