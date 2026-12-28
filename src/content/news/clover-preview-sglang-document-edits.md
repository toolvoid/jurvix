---
title: "Clover speeds up document edits in Diffuspace tests"
date: 2026-12-26T22:00:00+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Diffuspace reports faster document edits with Clover on one H100. Its December update explains why free-form writing saw little change."
category: tools
image: /images/clover-preview-sglang-document-edits-cover-v2.webp
imageAlt: "A stack of documents with selected lines lit for editing while an abstract GPU board processes the changes."
draft: false
---

Updating one paragraph in a contract could be a better use of [Clover](https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview) than writing the first draft. In its [December 25, 2026 deployment report](https://huggingface.co/blog/Diffuspace/clover-local-deployment-update), Diffuspace says document edits ran 3.2 to 4.3 times as fast in one setup. The team reported little change for free writing or summaries.

*Cover: AI-generated editorial illustration by Jurvix.*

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

## Choosing a deployment: first decide whether output parity matters

<figure class="section-figure">
  <img src="/images/clover-preview-sglang-document-edits-explainer-v2.svg" alt="Side-by-side rows identify SGLang as merged but without guaranteed identical tokens, Basalt as proposed with matched tokens in the reported comparison, and Strata as a separate fork." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conditions reflect the December report; output parity and deployment maturity are different selection criteria. - Jurvix illustration.</figcaption>
</figure>

Diffuspace's Basalt result is especially useful for a small workstation. Its December report gives 175.3 tokens per second on structured output and 114.1 on mixed prompts on DGX Spark with its proposed runtime change. The team says the generated tokens matched its ordinary decoding path in that comparison. The SGLang path has a different caveat: its exact setting does not yet guarantee identical output tokens.

This matters for a document pipeline that compares a new answer with a reference. A speed-only test might favour an implementation that introduces small changes to text. A pipeline relying on exact output should record those differences as well.

The choice is also affected by project maturity. SGLang support had been merged, while the Basalt change was still proposed and the Strata integration was in a separate fork at the time of the report. The fastest example in the article may require more maintenance than the easiest supported installation.

## Sources

- [December 25 deployment report](https://huggingface.co/blog/Diffuspace/clover-local-deployment-update)
- [Clover Preview model card](https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview)
- [Official weights and configuration](https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview/tree/main)
