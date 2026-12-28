---
title: "Doppio cuts the work of checking Lean\u2019s Mathlib by 44%"
date: 2026-12-28T08:19:07+05:30
summary: "Doppio used 99.1 billion instructions to check Mathlib. Its proof explains what an acceptance guarantees and why a missing verdict needs care."
category: research
draft: false
image: /images/doppio-lean-proof-checker-mathlib-cover.png
imageAlt: "A proof sheet with a check mark beside a reference copy."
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

The first December 22 build in the project’s comparison used 176,502,901,985 user-space instructions on the Lean 4.38 export. The December 24 release used 99,098,323,919. The difference of roughly 77.4 billion amounts to a **43.9% reduction** against the first build.

The team separately reports 55.76 seconds on one virtual CPU and peak memory of 10.65 GiB for the release. Instruction count gives a way to compare the two builds on the same input. A person provisioning a machine also needs the memory figure, even if a minute of checking time fits comfortably into the schedule.

The researchers describe Doppio as an experimental preview. A project considering it for automated checks would need to decide how to handle files left without a verdict before relying on that timing.

*Cover illustration by Jurvix.*

## Sources

- [Doppio research report and measurements](https://leanprover.github.io/doppio/)
- [Reference checker](https://github.com/leanprover/con-leche)
- [Mathlib library](https://github.com/leanprover-community/mathlib4)
- [Lean project](https://lean-lang.org/)
