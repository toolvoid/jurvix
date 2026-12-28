---
title: "Tencent Hy4.1 Flash: Open Weights, Big Hardware Needs"
date: 2026-12-25T12:41:41+05:30
summary: "Tencent's latest Hy4.1 Flash model offers image input, a million-token context and downloadable weights. Here is what the specs really mean."
category: models
image: /images/tencent-hy4-1-flash-open-weights-cover-v2.webp
imageAlt: "Selected active paths glow within a larger multimodal model network."
source: https://huggingface.co/tencent/Hy4.1-flash
sourceName: "Tencent model card"
draft: false
---

Tencent has made its Hy4.1 Flash AI model available as downloadable weights. It is designed for office work, front-end coding and computer tasks. The model has about 220 billion total parameters but uses only around 12 billion of them per token, according to Tencent.

This is an interesting option for teams exploring AI they can host themselves. That does not mean it is a small model you can run on a normal laptop for free.

## What is Tencent Hy4.1 Flash?

Tencent's [official model card](https://huggingface.co/tencent/Hy4.1-flash), checked on December 25, lists the regular model and a [four-bit version](https://huggingface.co/tencent/Hy4.1-flash-INT4) as open weights. Its [official code repository](https://github.com/Tencent-Hunyuan/Hy4.1-flash) lists the same releases. The model improves on Hy4 Flash while keeping its predecessor's API pricing, according to Tencent.

| Specification | Tencent's published figures |
|---|---|
| Total parameters | About 220 billion |
| Active parameters per token | About 12 billion |
| Supported input | Text and images |
| Output | Text |
| Maximum context | 1,048,576 tokens (about one million) |
| Model type | Mixture of experts |
| Downloadable versions | Hy4.1 Flash and INT4 |

A parameter is a number inside an AI model that helps determine how it responds. A token is a small piece of language or other information processed by the AI. A context window is the amount of information a model can take into account in a single request. A long window can help with large files or conversations, but does not guarantee perfect memory or understanding.

## Why 220 billion parameters but only 12 billion active?

> **Mixture of experts:** Instead of using every part of the model for every piece of language, a system selects a smaller set of specialist parts for each token.

Think of a large office with many specialists. Only a few are needed for one task, but the others must be available when called.

![Model weights, selected experts per token and text output](/images/tencent-hy4-1-flash-open-weights-experts.svg)

The total also includes a component called Engram, which Tencent describes as learned lookup tables for short word sequences. These account for around 64 billion parameters.

The active count is a measure of computation, not the total files you must store. You cannot assume a model that activates 12 billion parameters will run on the same memory as a regular 12-billion-parameter model.

## What might it be useful for?

Tencent describes improvements in knowledge work, visual front-end development and running tasks on a computer. Front-end development means the part of an app or website that a person sees and uses.

Tencent reports a 74.9% task success rate on [OSWorld](https://osworld-v2.xlang.ai/) 2.1, up 6.8 percentage points from Hy4 Flash. OSWorld tests whether models complete specific tasks in a computer environment.

That is Tencent's measurement, not a test conducted by Jurvix. It does not prove the model will complete the same percentage of your real tasks.

An independent [Agent Arena ranking](https://arena.ai/leaderboard/agent/models/hy4.1-flash-high-pi5c), updated on December 23, places Hy4.1 Flash (High) at 39th out of 82 models, with an index score of 1,106. This is a different evaluation of the hosted model, not an independent rerun of Tencent's OSWorld test or a score for the downloaded files. The results cannot be directly compared.

## Is this really a free, open-source model?

The weights are available for download. But open weights are not the same as an unrestricted open-source project.

First, the model uses the [Tencent Hy License](https://huggingface.co/tencent/Hy4.1-flash/blob/main/LICENSE). It is derived from Apache 2.0 but is not Apache 2.0, and certain large businesses that provide model access as a service may face additional commercial terms. Check the full licence before using it in a product.

Second, running the model takes hardware, electricity and storage. Tencent's deployment examples use multi-GPU systems. The INT4 version stores model values using fewer bits to reduce memory use, but this does not turn the model into something small enough for an ordinary laptop.

## How much room would the weights need?

<figure class="section-figure">
  <img src="/images/tencent-hy4-1-flash-open-weights-explainer-v2.svg" alt="An arithmetic comparison shows 220 billion weights requiring 440 GB at two bytes or 110 GB at four bits alone. Two 48 GB cards fall 14 GB short of 110 GB, while two 80 GB cards leave nominal 50 GB." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>These are idealised decimal estimates from the article, not measured file sizes or evidence of supported deployment. - Jurvix illustration.</figcaption>
</figure>

For a first estimate, multiply 220 billion parameters by the bytes used to store each one. Two bytes per weight gives **440 GB**. At four bits, two weights fit in a byte, so the same count gives **110 GB**. These are decimal estimates for the numbers alone.

A pair of 48 GB graphics cards offers 96 GB combined. Even the simple four-bit estimate exceeds that by 14 GB. Two 80 GB cards leave a theoretical 50 GB before the software sets aside memory for calculations, saved conversation data and details needed to unpack the weights.

The 12 billion active figure describes a step of computation. The next token can use different parts of the network. Keeping only the active portion in memory would require another way to bring in those other parts.

For a short trial, compare a hosted endpoint with the cost of reserving the full machine. For a steady workload, measure requests completed per hour at your usual input length before deciding. Jurvix has not benchmarked either configuration.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Tencent: Hy4.1 Flash model card](https://huggingface.co/tencent/Hy4.1-flash)
- [Tencent: Official Hy4.1 Flash GitHub repository](https://github.com/Tencent-Hunyuan/Hy4.1-flash)
- [Tencent: INT4 model weights](https://huggingface.co/tencent/Hy4.1-flash-INT4)
- [Tencent: Hy License](https://huggingface.co/tencent/Hy4.1-flash/blob/main/LICENSE)
- [Agent Arena: Hy4.1 Flash (High), December 23 ranking](https://arena.ai/leaderboard/agent/models/hy4.1-flash-high-pi5c)
