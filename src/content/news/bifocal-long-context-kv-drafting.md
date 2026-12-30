---
title: "Bifocal Cuts the Extra Draft Memory Needed for Long-Context AI"
date: "2026-12-30T21:09:37+05:30"
summary: "Meituan's LongCat research team compares a bounded local cache with shared distant target memory, reporting over 99.6% reductions in private draft KV at 128K tokens."
category: "research"
tags: ["AI inference","Long context","KV cache","Speculative decoding","Qwen"]
draft: false
image: "/images/bifocal-long-context-kv-drafting-cover.webp"
imageAlt: "Two optical lenses connect near and distant streams of illuminated memory tiles to a crystalline processor."
source: "https://arxiv.org/abs/2612.47059v1"
sourceName: "Bifocal research paper (Meituan LongCat Team)"
---

Giving a language model a much larger context window can make it useful for long technical documents or dozens of pages of conversation. However, the memory needed during inference can grow with the prompt. Even an optimization designed to make answers arrive faster can become a memory bottleneck when several readers use the same server.

In a [preprint submitted December 29 UTC](https://arxiv.org/abs/2612.47059v1) and announced December 30, Meituan's LongCat Team proposes Bifocal, which tackles one part of that challenge: the additional memory used by a draft model in speculative decoding. It keeps a small cache of nearby context and retrieves selected distant information from the target model's existing cache. The researchers also introduce Bifocal-Anchor, a variant for models with grouped-query attention, including the Qwen3 models evaluated in the paper.

## Why a smaller drafter can still require substantial memory

A target language model ordinarily generates text sequentially. A separate lightweight drafter can propose several tokens at once, after which the target verifies them. If predictions are accurate, several tokens may be generated with fewer costly target passes. But both systems may maintain key-value (KV) state for earlier tokens. KV is a cache of intermediate attention representations, not a second copy of the conversation text.

One way to restrain memory use is to keep only the most recent portion of the drafter's history. That creates a trade-off: a draft that cannot access the distant context may predict poorly when the answer depends on an identifier, fact or instruction near the beginning of the prompt. On the other hand, storing the complete private history can use substantial GPU memory and limit the number of requests a server handles simultaneously.

Bifocal aims to keep access to useful long-range information without maintaining another full-length cache. Its name reflects these two ranges of attention. The near ring has 16 initial slots and 512 recent slots in the reported configuration. Up to 496 distant slots are drawn from the target's existing cache, with a target-model attention layer guiding selection.

<figure class="section-figure">
  <img src="/images/bifocal-long-context-kv-drafting-section-01.svg" alt="Bifocal design: target model maintains a long context, while the draft model maintains a bounded private ring of 528 slots and selects up to 496 distant slots from shared memory." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix schematic based on Figure 2 and Section 4.1. The target cache remains present; the saving concerns the drafter's private cache.</figcaption>
</figure>

Bifocal-Anchor is designed specifically to prevent local and distant representations from being incompatible in grouped-query attention models. It learns to align the drafter's local information with the target representation. For example, retrieving a function definition from the beginning of a long codebase is not enough if the model's draft machinery cannot make effective use of that representation while predicting the next tokens.

## Quantifying what is saved

The authors calculate that a five-layer, full-history draft cache for a Qwen3-8B configuration occupies 2.50 GiB at 128K tokens in BF16. Bifocal-Anchor needs 10.31 MiB of private draft storage at that context length. Converting 2.50 GiB into 2,560 MiB and dividing by 10.31 gives approximately 248 times less private draft memory, or a 99.6% reduction.



<figure class="section-figure">
  <img src="/images/bifocal-long-context-kv-drafting-section-02.svg" alt="Qwen3-8B at 128K tokens: full-history HiDraft private KV 2560 MiB, Bifocal-Anchor 10.31 MiB; the paper reports maximum per-GPU batches of two versus three at an 80 GiB total budget." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Figures based on Table 5 of the paper. The memory saving applies to the extra draft KV, not model weights, total memory consumption or the target model's own cache.</figcaption>
</figure>

The target model's memory is much larger than the private draft ring. A person running a 4B or 8B model on a modest laptop should not interpret that 99.6% figure as an equivalent reduction in RAM requirements. The model weights, target KV, activations and system overhead still have to fit in memory.

## Why concurrent workloads benefit

On LongCat-Flash-Lite, the paper reports that Bifocal handled 96 concurrent long-context requests with the tested memory-pool fraction, while the GPU version of HiDraft was limited to 72. Host offloading allowed HiDraft to restore concurrency to 96, but required 177.4 GiB of pinned host RAM across the cluster, and Bifocal remained 10.7% faster at that matched workload.

On Qwen3-8B with an 80 GiB total memory budget per GPU and a 56 GiB KV pool, Bifocal-Anchor admitted three requests per GPU compared with two for GPU HiDraft. Both accelerated decoding relative to ordinary target-only generation, but Bifocal-Anchor admitted more requests and had higher measured throughput under that setup.

The result matters for a service that processes multiple long legal, technical or financial documents at once. The value of avoiding another large private cache is not limited to one person's response time: it may permit more sessions to remain resident simultaneously.

## A narrower achievement than a cheaper model

The experiments use specially trained draft components and optimized GPU kernels. Most use greedy decoding, and the reported decode measurements do not include the entire cost of processing a fresh long prompt. Performance depends on the attention architecture, memory budget, workloads and implementation. The system is not evidence that every local AI runtime already supports it or that a 128K context is practical on a 12 GB laptop.

What Bifocal demonstrates is the importance of designing inference optimizations around both token throughput and memory occupancy. For long-context serving, making an individual generation step faster is only one side of the problem; avoiding extra context storage may be just as consequential.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Bifocal: Decoupled Near-Private and Far-Shared KV Drafting for Long-Context Speculative Decoding](https://arxiv.org/abs/2612.47059v1)
- [Full paper, methodology and throughput tables](https://arxiv.org/pdf/2612.47059v1)
