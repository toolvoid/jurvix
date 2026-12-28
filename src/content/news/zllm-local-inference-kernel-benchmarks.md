---
title: "What zLLM\u2019s 3.55x kernel result means for local AI"
date: 2026-12-28T08:19:07+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "The developer of zLLM reports a shorter calculation inside a local inference engine. How much time could that save on a complete request?"
category: tools
draft: false
image: /images/zllm-local-inference-kernel-benchmarks-cover-v2.webp
imageAlt: "A glowing processor and shortened data path visualize faster inference operations."
---

[zLLM](https://github.com/MuhammadSadiyev/zllm), a local inference project written in C, combines model execution with a way to reuse document information stored on an SSD. The developer created the repository on December 26 and [updated its CUDA implementation](https://github.com/MuhammadSadiyev/zllm/commit/c055709a8d88a20b29ab4bc9bcd4a33dce2245fa) on December 27. One number in its performance tables is especially easy to take out of context.

The developer reports a 3.55-fold speedup for one operation. For a person waiting for an answer about a document, the useful number is how many milliseconds that change removes from the whole job.

## What the developer timed

In the [benchmark table](https://github.com/MuhammadSadiyev/zllm/blob/main/docs/BENCHMARKS.md) for verification on a three-billion-parameter model, the developer sets the batch size to five and disables graph execution. One row measures the down projection, a calculation that narrows an intermediate representation back to the width used by the next part of the network.

The earlier implementation took 12.172 milliseconds per step. The Tensor Core version took 3.430 milliseconds. Divide the first time by the second and the result rounds to 3.55. Subtract instead and the saving is **8.742 milliseconds per measured step**.

![One measured operation. Before: 12.172 ms. After: 3.430 ms. Saved: 8.742 ms per step](/images/zllm-local-inference-kernel-benchmarks-guide.svg)

*One measured operation · Jurvix illustration*

## The rest of a request still takes time

<figure class="section-figure">
  <img src="/images/zllm-local-inference-kernel-benchmarks-explainer-v2.svg" alt="Stacked comparison: before 12.172 milliseconds of measured work plus assumed 20 milliseconds equals 32.172; after 3.430 plus 20 equals 23.430, around 27 percent less total time." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Example of why a 3.55-fold component speedup does not imply a 3.55-fold whole-request speedup. - Jurvix illustration.</figcaption>
</figure>

Suppose the rest of a step takes another 20 milliseconds, unchanged in both runs. On that illustrative budget, total time falls from 32.172 to 23.430 milliseconds. That is about 27% less waiting time. The 20 milliseconds are an assumption for this example. The project did not report those totals.

There is a second reason to keep the numbers separate. A reader asking ten questions about one long manual can reuse work from the first question. Someone opening ten different manuals may pay the cost of preparing a document ten times.

For a local comparison, time the first answer after opening a new file and the next answer about the same file separately. Keep the model, question length and amount of generated text comparable. Alongside the timings, check whether each answer points to the correct passage. A quick repeat answer has limited value if the relevant paragraph never made it into the response.

## Three performance numbers answer different questions

A local inference engine performs several kinds of work. It first processes input, then generates output and may load information from storage. A kernel benchmark isolates one calculation inside that process. It is valuable to an engineer optimising a bottleneck, but cannot directly tell us how responsive the entire application feels.

For example, imagine that a document question takes 12 seconds the first time it is asked and four seconds after a cache is prepared. A collection of ten unrelated documents would still require 120 seconds at the first rate. Ten queries about the same one would take 12 + 9 × 4 = 48 seconds, assuming the cache remains available. These are example timings only, not zLLM measurements.

The two workloads would lead to very different purchasing decisions for an SSD-based inference system. Keep separate records for cold-start time, first-token delay and sustained generation rate. The developer's [benchmark table](https://github.com/MuhammadSadiyev/zllm/blob/main/docs/BENCHMARKS.md) is evidence of measured component performance in its stated configuration, not evidence of a universal speedup on laptops or other GPU generations.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [zLLM project and README](https://github.com/MuhammadSadiyev/zllm)
- [Developer benchmark tables](https://github.com/MuhammadSadiyev/zllm/blob/main/docs/BENCHMARKS.md)
- [December 27 CUDA optimisation](https://github.com/MuhammadSadiyev/zllm/commit/c055709a8d88a20b29ab4bc9bcd4a33dce2245fa)
