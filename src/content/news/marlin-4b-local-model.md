---
title: "Marlin-4B Packs Fast AI Into a 2.6GB Download"
date: "2026-12-29T22:21:54+05:30"
summary: "A compact model built on Qwen3.5-4B reports 115 tokens per second on an M4 Max, but its benchmark trade-offs matter more than the headline speed."
category: "models"
tags: ["Local AI","Open-weight models","LLM benchmarks"]
draft: false
image: "/images/marlin-4b-local-model-cover.webp"
imageAlt: "A compact neural processor inside a laptop, with a stream of illuminated tokens."
source: "https://github.com/SimeronAI/marlin"
sourceName: "Simeron Technologies repository"
---

A new compact AI model called Marlin-4B targets a familiar frustration: waiting for a local chatbot to finish thinking. Its developers, Simeron Technologies, report that the four-bit edition occupies 2.6 GB and generates about 115 tokens per second on Apple's M4 Max chip. The model is based on Qwen3.5-4B and its weights are released under Apache 2.0.

The [project repository](https://github.com/SimeronAI/marlin) includes benchmark logs and describes a family of models rather than a single release. That gives local AI enthusiasts more information to work with than a speed figure alone.

## A smaller file is only part of the story

Quantization represents model weights using fewer bits to reduce their storage and memory cost. The Q4_K_M download for Marlin-4B is 2.6 GB. The comparison in the developer's repository lists its stock Qwen3.5-9B counterpart at 5.3 GB and Gemma 3 12B at 7.5 GB, using four-bit editions.

The comparison matters on modest hardware. Reducing the weight file from 5.3 GB to 2.6 GB saves approximately 2.7 GB, or 51% of the original file size. These are file sizes, not measurements of total memory consumption. Longer prompts, the running program and temporary working memory all require additional space.

Marlin's research also explores recurrent memory for models that work through reasoning in loops. The [research paper](https://arxiv.org/abs/2612.39723) describes transferring intermediate model states into a small set of memory positions, letting later reasoning stages draw on earlier work. Those mechanisms and the downloadable variants should not be treated as one universal performance claim.

<figure class="section-figure">
  <img src="/images/marlin-4b-local-model-section-01.svg" alt="Four-bit model files compared: Marlin 2.6 GB, stock Qwen3.5-9B 5.3 GB, Gemma 3 12B 7.5 GB." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Marlin's file is roughly half the size of the larger Qwen example. Source: developer benchmarks. - Jurvix illustration.</figcaption>
</figure>

## Where does the smaller model actually win?

On six benchmarks, the authors report a mean score of 66.0% for Marlin-4B. That's higher than Gemma 3 12B's 63.9% in the same published table, but below stock Qwen3.5-9B's 68.8%.

The interesting detail is the individual tasks. Marlin's GPQA Diamond score is 54.0% compared with the larger Qwen's 49.5%. But the larger model leads on MATH-500, HumanEval and LiveCodeBench v6. If your work is programming, that difference may matter far more than a composite score.

<figure class="section-figure">
  <img src="/images/marlin-4b-local-model-section-02.svg" alt="Grouped bars compare Marlin and larger Qwen: GPQA 54 versus 49.5, math 71.8 versus 78.4, HumanEval 86.6 versus 88.4, mean 66 versus 68.8." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The smaller model leads on GPQA in this table, but not the other selected comparisons. - Jurvix illustration.</figcaption>
</figure>

The developers used fixed decoding settings with distinct reasoning limits for Marlin and the baselines. The reported results are not independent tests; timing on one Apple machine cannot predict performance on Windows laptops or a phone.

For anyone experimenting with personal AI, the [repository's instructions](https://github.com/SimeronAI/marlin#quick-start) are a starting point. Begin with a few representative prompts, measure completion time and check the correctness of the results. A faster answer only helps if it is useful. See our earlier look at [the gap between frontier and laptop-size AI](/news/epoch-ai-laptop-models-performance-gap/).

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [Marlin project documentation and benchmark tables](https://github.com/SimeronAI/marlin)
- [Marlin research paper](https://arxiv.org/abs/2612.39723)
