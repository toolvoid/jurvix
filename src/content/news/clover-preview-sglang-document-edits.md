---
title: "Clover speeds up document edits in Diffuspace tests"
date: 2026-12-26T22:00:00+05:30
summary: "Diffuspace reports faster document edits with Clover on one H100. Its December update explains why free-form writing saw little change."
category: tools
image: /images/clover-preview-sglang-document-edits-cover.png
imageAlt: "Two sheets of text with a single highlighted edit."
draft: false
---

Updating one paragraph in a contract could be a better use of [Clover](https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview) than writing the first draft. In its [December 25, 2026 deployment report](https://huggingface.co/blog/Diffuspace/clover-local-deployment-update), Diffuspace says document edits ran 3.2 to 4.3 times as fast in one setup. The team reported little change for free writing or summaries.

*Cover illustration by Jurvix.*

The update covers several ways to run the existing Preview model. Jurvix hasn’t independently repeated the team’s measurements.

## Why do the results differ?

Suppose you have a long travel plan and the meeting place changes. Most of what the assistant needs to send back already appears in the original itinerary. Writing a fresh plan for a different city gives it much less to reuse.

Clover can propose several pieces of an answer together and check how many it can keep. Developers call this speculative decoding. If a passage follows a predictable pattern, the system may accept a long stretch in one go. Frequent surprises force it to try again sooner.

![Reported speed on one H100. Document edits: 3.2 to 4.3x. Text to JSON: 2.3x. Free writing: little gain](/images/clover-preview-sglang-document-edits-guide.svg)

*Diagram by Jurvix. December 25 deployment report.*

## Which software can run it?

Diffuspace says SGLang, software for serving models, merged support into its main project. On one H100 with 80 GB of memory, the team reports a peak of 387 tokens per second with a block size of 16. A token is a small piece of output such as part of a word.

The overall gain reached 1.5 times. The larger document figures apply to individual workloads. Diffuspace also cautions that the SGLang path can produce differences even in its exact mode.

For Basalt the team published a compressed package of 19.77 GiB and described a proposed change still under review. The DGX Spark test reached 175.3 tokens per second on structured output. The Strata option uses a separate copy of the software maintained by the project.

## Which test should you run?

Take a document where only two fields should change. Compare completion times and check every other line for unintended changes. A quick answer loses much of its appeal if you need to proofread every line afterwards.

The project lists Apache 2.0 on its model card. Check the [available files](https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview/tree/main) against your hardware before choosing a build.

## Sources

- [December 25 deployment report](https://huggingface.co/blog/Diffuspace/clover-local-deployment-update)
- [Clover Preview model card](https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview)
- [Official weights and configuration](https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview/tree/main)
