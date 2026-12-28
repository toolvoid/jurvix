---
title: "Doppio cuts the work of checking Lean\u2019s Mathlib by 44%"
date: 2026-12-28T08:19:07+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Doppio used 99.1 billion instructions to check Mathlib. Its proof explains what an acceptance guarantees and why a missing verdict needs care."
category: research
draft: false
image: /images/doppio-lean-proof-checker-mathlib-cover-v2.webp
imageAlt: "An abstract mathematical proof lattice converges into a verified result."
---

A team working on [Doppio](https://leanprover.github.io/doppio/) reduced the number of processor instructions needed to check a fixed export of [Mathlib](https://github.com/leanprover-community/mathlib4) by about 44% in two days. The December 24 report describes how AI agents wrote the checker in x86-64 assembly and supplied proofs for the optimisations.

The unusual part of the exercise was what each faster version had to preserve. A proof checker can save time by skipping work. In mathematics that raises an immediate question. What can someone trust after the faster program says yes?

## The promise runs in one direction

Mathlib contains mathematical results formalised in [Lean](https://lean-lang.org/). Doppio reads exported declarations and checks them against rules. Its developers used a verified reference checker called [con-leche](https://github.com/leanprover/con-leche) to specify what an acceptance must mean.

They proved that if Doppio accepts a file, the reference checker also accepts the declarations Doppio read. That last qualification sets the boundary of the result. To claim that the file describes exactly the theorem a mathematician intended, someone would also need to check how the statement was written and exported.

![What acceptance means. Doppio accepts a file. Reference accepts the. declarations Doppio read](/images/doppio-lean-proof-checker-mathlib-guide.svg)

*What acceptance means · Jurvix illustration*

A valid file can use a feature outside the supported set and leave Doppio unable to give a verdict. Treating that outcome as a disproof would turn a limitation of the software into a claim about mathematics. A library maintainer could instead send that file to another checker and record why the fast path stopped.

## Where the 44% comes from

<figure class="section-figure">
  <img src="/images/doppio-lean-proof-checker-mathlib-explainer-v2.svg" alt="Horizontal bars comparing 176.5 billion user-space instructions on December 22 to 99.1 billion on December 24, a 43.9 percent reduction on the fixed Lean 4.38 export." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Source-reported instruction counts, rounded for readability. This measures work on one fixed input. - Jurvix illustration.</figcaption>
</figure>

The first December 22 build in the project’s comparison used 176,502,901,985 user-space instructions on the Lean 4.38 export. The December 24 release used 99,098,323,919. The difference of roughly 77.4 billion amounts to a **43.9% reduction** against the first build.

The team separately reports 55.76 seconds on one virtual CPU and peak memory of 10.65 GiB for the release. Instruction count gives a way to compare the two builds on the same input. A person provisioning a machine also needs the memory figure, even if a minute of checking time fits comfortably into the schedule.

The researchers describe Doppio as an experimental preview. A project considering it for automated checks would need to decide how to handle files left without a verdict before relying on that timing.

## Why passing a library benchmark is not the same as soundness

The authors' comparison points to the [Lean Kernel Arena](https://arena.lean-lang.org/), which tests proof checkers with valid and invalid examples as well as Mathlib. In its December 24 snapshot, eleven entries recorded at least one wrong verdict. A fast checker that accepts everything would pass the library exercise and be useless at detecting errors.

A machine-checked soundness argument helps establish that accepted declarations satisfy the reference rules beyond those finite examples. It does not promise that Doppio supports every declaration format or that it will accept every valid proof.

That is why the reported instruction saving is interesting outside mathematical software: the agents were optimising an implementation with an independently checkable acceptance requirement. For a program without a formal specification, passing a benchmark would provide a much narrower kind of evidence. The authors' research preview is an example of that workflow, not a general guarantee about AI-written assembly.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Doppio research report and measurements](https://leanprover.github.io/doppio/)
- [Reference checker](https://github.com/leanprover/con-leche)
- [Mathlib library](https://github.com/leanprover-community/mathlib4)
- [Lean project](https://lean-lang.org/)
