---
title: "LastKV-Qwen4 Cuts Global KV Cache by 90%, Making Million-Token AI Serving More Practical"
date: "2027-01-01T13:37:47+05:30"
summary: "The adapted Qwen4 checkpoint replaces ten global attention caches with one shared history. Its updated model card reports single-H100 million-token serving, with important limits on GPU memory savings and benchmark quality."
category: "models"
tags: ["Qwen4","KV cache","Long context","AI inference","Open weights"]
draft: false
image: "/images/lastkv-qwen4-shared-cache-memory-cover.webp"
imageAlt: "Ten layered memory paths converge into one shared cache through a crystal routing prism."
source: "https://huggingface.co/ZefanCai/LastKV-Qwen4-Preview"
sourceName: "LastKV-Qwen4-Preview model card (Zefan Cai)"
---

A language model's advertised context window is only part of the story. A server may be able to accept a million tokens, yet lack enough GPU memory to keep several such conversations active at once. Even when model weights fit, the memory needed to carry a long session's attention history can push it beyond the available capacity.

[LastKV-Qwen4-Preview](https://huggingface.co/ZefanCai/LastKV-Qwen4-Preview), an adapted checkpoint based on Qwen4-35B-A3B, tackles that bottleneck by shrinking global key-value (KV) cache storage across attention layers. Its Hugging Face release history records an initial publication on December 30, 2026, followed by a January 1 model-card update clarifying capacity, licensing and vLLM compatibility. The headline technical claim is a reduction from 20 to 2 KiB of BF16 global KV per token. That is a 90% saving on that cache, not on the entire model or GPU memory budget.

## Why one attention cache can replace ten

<figure class="section-figure">
  <img src="/images/lastkv-qwen4-shared-cache-memory-section-01.svg" alt="Full-KV stores separate global keys and values for 10 QSA layers. LastKV retains one donor cache at layer 27, serving nine consumer layers with bounded local scratchpads while 30 GDN recurrent states remain unchanged." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix schematic based on the model card. The shared donor is layer 27, indexed from zero; the other attention layers still perform computations.</figcaption>
</figure>

When an autoregressive model generates text, it can retain key and value representations of earlier tokens so that later tokens need not recompute their entire history. The memory grows as more tokens are processed. In the Qwen4 backbone, ten global-attention layers store this expanding KV history; there are also thirty GatedDeltaNet layers with fixed-size recurrent states.

LastKV's approach retains the global history from a single donor, layer 27 in zero-based numbering, rather than maintaining ten separate global histories. Nine other attention layers use that shared cache. Those consumer layers still need local information for current and nearby chunks, so they retain bounded temporary buffers. The thirty recurrent layers' states remain unchanged.

The [release explanation](https://zefancai.com/en/blog/lastkv/) describes processing context in chunks, combining recent layer-local KV with shared older history. Instead of discarding old document sentences or asking a summarization model to rewrite them, the technique changes where the attention representation is stored. The attention layers still do work, and the architecture does not eliminate the quadratic cost of dense attention across long sequences.

## What the memory saving means on a real GPU

<figure class="section-figure">
  <img src="/images/lastkv-qwen4-shared-cache-memory-section-02.svg" alt="At 1,048,576 tokens, global BF16 KV alone is 20 GiB at 20 KiB/token and 2 GiB at 2 KiB/token. GPU-resident BF16 weights are roughly 70 GB and CPU-staged embedding weights roughly 41 GB, separately from cache." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix calculation from model-card per-token values. The two global cache values are binary units; the weight estimates are reported in decimal GB.</figcaption>
</figure>

At the stated maximum context length of 1,048,576 tokens, multiplying the baseline's 20 KiB per token by the sequence length gives 20 GiB of global BF16 KV storage. LastKV's equivalent is 2 GiB. That 18 GiB difference can decide whether two or more jobs fit into the available memory pool.

The rest of a serving system still exists. The model card describes about 70 GB of BF16 GPU-resident weights, and approximately 41 GB of CPU-staged n-gram embedding data. This explains why the published BF16 repository is about 114 GB on disk even though a single 80 GB accelerator appears in the serving tests. Host RAM, temporary execution buffers, recurrent states and other overhead must also fit. The bounded consumer scratchpad persists at a fixed size with context length rather than vanishing completely.

LastKV is not a small model simply because its historical cache is smaller. Someone running AI on a typical laptop would still need suitable hardware, system memory, compatible software and perhaps a smaller model. A 90% global cache reduction should not be advertised as a 90% reduction in total memory requirements.

## Serving more concurrent sessions, not a universal speedup

<figure class="section-figure">
  <img src="/images/lastkv-qwen4-shared-cache-memory-section-03.svg" alt="Author model-card results on a single H100 80GB: 1M BF16 single-stream LastKV serving rate 117.37 tokens/s while full KV exceeds memory beyond 254K; at 128K matched p99 latency threshold of 60ms, one baseline stream versus six LastKV streams." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Author-reported serving comparisons from the updated model card; the million-token rate is not a full-request or prefill latency measurement.</figcaption>
</figure>

The updated model card reports one million-token BF16 single-stream serving on an NVIDIA H100 80 GB, at 117.37 tokens per second. Its full-KV reference ran out of memory above approximately 254K tokens under that configuration. The serving rate is not a claim that the full million-token prompt can be processed in less than a second; prompt processing and subsequent generation are different stages.

A more revealing comparison concerns concurrent sessions. At 128K context with a matched 99th-percentile service latency target of 60 milliseconds or less, the authors report six streams for LastKV versus one for the full-KV reference. This is six times the stream concurrency under that stated target, not six times faster answers for each user. The benefit depends on remaining capacity, scheduling and the characteristics of each workload.

The project's [GitHub repository](https://github.com/Zefan-Cai/LastKV) includes an opt-in serving integration for vLLM V1; the card documents version 0.35 and 0.36 compatibility and multi-GPU options. The authors estimate that the retrofit required less than 0.1% of pretraining compute to train its adapters; it is not a zero-shot shortcut for arbitrary existing weights. The core library is MIT-licensed, the adapted checkpoint uses Apache-2.0, and overlay files retain upstream Apache-2.0 headers.

## Check accuracy before switching a long-context service

<figure class="section-figure">
  <img src="/images/lastkv-qwen4-shared-cache-memory-section-04.svg" alt="Selected model-card comparisons: RULER All-6 at 32K–128K 95.1% full versus 94.3% LastKV; 512K Core-5 100.0% versus 98.75%; SWE-bench-Pro 51 tasks 64.71% versus 62.75%." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected author-reported accuracy checks; different retrieval scopes and separate coding tasks cannot be averaged into a universal accuracy score.</figcaption>
</figure>

The reduction has consequences beyond throughput. The developers report RULER All-6 at 32K–128K of 94.3% versus 95.1% for full KV, and 512K Core-5 of 98.75% versus 100%. At roughly 956K tokens in the 1M test, All-6 scored 94.79% against 91.15%, while Core-5 scored 98.75% against 99.38%. On 51 SWE-bench-Pro tasks, the adapted model reached 62.75% compared with 64.71% for full KV. These evaluations use different task sets and should not be treated as an identical intelligence test at each context length.

Before migrating a document or coding assistant, developers should test retrieval of details throughout long prompts alongside actual latency, peak memory and simultaneous requests. LastKV's results are developer-reported rather than an independent reproduction. Its appealing contribution is narrowing the memory cost of storing history while preserving much of the tested behavior, but the real value depends on a service's documents, hardware and tolerance for mistakes.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [LastKV-Qwen4-Preview model card](https://huggingface.co/ZefanCai/LastKV-Qwen4-Preview)
- [Hugging Face model release history](https://huggingface.co/ZefanCai/LastKV-Qwen4-Preview/commits/main)
- [Author's release explanation and experiments](https://zefancai.com/en/blog/lastkv/)
- [LastKV training and inference library](https://github.com/Zefan-Cai/LastKV)

