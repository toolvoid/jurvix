---
title: "DeepSeek V4.1 Flash reaches 37 tokens/s on one GB10"
date: 2026-12-28T22:05:02+05:30
summary: "An independent developer runs DeepSeek’s 510 GB model on a 128 GB GB10 system, combining compressed experts, SSD streaming and draft decoding."
category: research
tags: ["Local AI", "Model optimization", "AI infrastructure", "Open-weight AI", "Model architecture", "Developer tools"]
draft: false
image: /images/deepseek-v4-1-flash-single-gb10-inference-cover-v2.webp
imageAlt: "Blue streams of compressed model data flow from storage into a compact AI processor."
---

An independent developer has published a way to run DeepSeek V4.1 Flash on a single computer with 128 GB of shared memory. The original model occupies approximately 510 GB, yet the modified inference engine produces an average of 37.3 tokens per second across 12 different prompts.

The [Runtime Notes engineering report](https://runtimenotes.com/blog/optimizing-deepseek-v4-1-flash-1214-inference-on-a-single-gb10/), published on December 19, describes how the developer achieved this result. It is not an official DeepSeek performance claim, and the machine is considerably more capable than an ordinary laptop.

The interesting part is how it makes a model larger than the computer's memory useful without forcing the entire model into memory at once.

## Why the whole model does not need to fit

<figure class="section-figure">
  <img src="/images/deepseek-v4-1-flash-single-gb10-inference-section-01.svg" alt="A token passes through a router that selects a few experts stored in fast memory or on SSD." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected experts can be fetched without placing the entire model in memory. Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

[DeepSeek V4.1 Flash 1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) uses a mixture-of-experts architecture. Rather than sending every token through every available expert, a routing system selects a smaller group of specialised neural networks.

Imagine a library with thousands of books. You do not need to carry every book to your desk to answer one question; you only need to retrieve the relevant ones.

The computer can retain frequently needed model components in its faster memory and retrieve other components from an SSD. This technique is called offloading.

The difficulty is that storage is slower than working memory. In the developer's setup, GPU memory access reached approximately 225 GB/s, whereas SSD reads reached roughly 12 GB/s. Waiting for the SSD can therefore become a significant part of the time spent generating a response.

> **What is a token?** A token is a small piece of text processed by a language model. It might be an entire word, part of a word, or punctuation.

## What made the model faster?

<figure class="section-figure">
  <img src="/images/deepseek-v4-1-flash-single-gb10-inference-section-02.svg" alt="Compression makes routed expert data smaller while draft decoding and overlapping work improve inference." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Three complementary changes lower the amount of data to transfer and the time spent waiting. Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

The project combines several improvements rather than depending on one breakthrough.

The developer uses two-bit compression for the routed experts. This reduces their storage footprint and makes it possible to transfer more experts with the same available bandwidth. Importantly, this does **not** mean every component of the model operates at two-bit precision.

Another improvement uses speculative decoding. A smaller draft model predicts upcoming tokens, which the main model then verifies. If several predictions are accepted, the engine can produce multiple tokens during a single verification step.

The developer also overlaps storage reads with computation. Instead of making the processor wait for every required expert to arrive, it begins processing experts that are already available.

These approaches work together: compression reduces the amount of data transferred, anticipation reduces waiting, and speculative decoding increases the amount of text generated per pass.

## What the benchmark tells us

<figure class="section-figure">
  <img src="/images/deepseek-v4-1-flash-single-gb10-inference-section-03.svg" alt="Horizontal bar chart: file editing 60, coding 56, mixed prompts 37.3 and prose 26 tokens per second." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The independent benchmark shows substantially different generation speeds by workload. Jurvix chart. - Jurvix illustration.</figcaption>
</figure>

The author's [benchmark results](https://runtimenotes.com/blog/deepseek-v4-1-flash-1214-on-one-gb10-benchmarks-and-recipe/) show substantial differences between workloads.

| Workload | Reported tokens per second |
| --- | ---: |
| Mixed set of 12 prompts | 37.3 |
| Source-file editing | 60 |
| Coding with 4,000 input tokens | 56 |
| Prose generation | 26 |

These figures are useful because a coding agent and a writing assistant do not necessarily generate text at similar speeds.

At 37.3 tokens per second, a 500-token response would theoretically take about 13.4 seconds to generate. At 26 tokens per second, the same output length would take about 19.2 seconds. Neither calculation includes the initial processing time, and reasoning tokens could add more work before a visible answer appears.

Four simultaneous requests also reached a combined throughput of 66 tokens per second. That does not mean each user receives 66 tokens per second; the throughput is divided among the requests.

## Does the compression affect answer quality?

<figure class="section-figure">
  <img src="/images/deepseek-v4-1-flash-single-gb10-inference-section-04.svg" alt="Original weights scored 70.8% versus 67.6% for 2-bit experts on hard MMLU-Pro without thinking." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A measured difference of 3.2 percentage points on one difficult evaluation. Jurvix chart. - Jurvix illustration.</figcaption>
</figure>

It can. In a comparison using thousands of tasks with thinking disabled, the author's tests included 1,000 difficult MMLU-Pro questions. The two-bit variant scored 67.6%, compared with 70.8% for the original expert weights.

The same benchmark report found no measurable deterioration in its smaller coding, mathematics and tool-use tests. That does not establish identical quality across every possible workload.

If you intend to use a compressed model for programming, evaluate it on real projects instead of relying on a single aggregate score. Include unit tests, long files and unfamiliar libraries. A faster model that introduces more debugging work might not save you time.

## Can you run it on your laptop?

<figure class="section-figure">
  <img src="/images/deepseek-v4-1-flash-single-gb10-inference-section-05.svg" alt="Conceptual GB10 workstation with 128 GB shared memory and a fast SSD with about 360 GB free." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The setup depends on specialised hardware, model files and inference software. Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

The [converted checkpoint](https://huggingface.co/runtimenoteslabs/DeepSeek-V4.1-Flash-1214-2bit-1x-DGX-Spark) requires a compatible GB10 machine, specific software and approximately 360 GB of available storage. It works with the author's custom engine, not as a standard model file that can simply be loaded into any local chatbot.

The benchmark was conducted on an MSI EdgeXpert with 128 GB of shared memory and PCIe 5 SSD storage. NVIDIA's [DGX Spark specifications](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) describe the GB10 platform and its large unified-memory configuration.

If you own a conventional laptop with 8 GB or 16 GB of RAM, a smaller model remains a much more practical starting point.

This experiment is significant for a different reason: it demonstrates that the usable size of a local model depends on its architecture, storage performance and inference software, not just the amount of memory printed on the computer's specification sheet.

*Cover: AI-generated editorial illustration by Jurvix.*

Compare this report with [a separate DeepSeek Flash experiment using two Mac Studios](/news/leo-deepseek-flash-two-mac-studios/).

## Sources

- [Runtime Notes engineering report](https://runtimenotes.com/blog/optimizing-deepseek-v4-1-flash-1214-inference-on-a-single-gb10/)
- [Runtime Notes benchmark results and recipe](https://runtimenotes.com/blog/deepseek-v4-1-flash-1214-on-one-gb10-benchmarks-and-recipe/)
- [DeepSeek V4.1 Flash 1214 official model](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)
- [Converted two-bit expert checkpoint](https://huggingface.co/runtimenoteslabs/DeepSeek-V4.1-Flash-1214-2bit-1x-DGX-Spark)
- [NVIDIA DGX Spark specifications](https://www.nvidia.com/en-us/products/workstations/dgx-spark/)
