---
title: "LoFaR Extends Llama to 4 Million Tokens in Retrieval Tests"
date: "2027-01-02T09:16:00+05:30"
summary: "LoFaR changes how existing AI models encode distant text, extending their context without retraining and cutting attention costs in lab tests."
category: "research"
tags: ["LoFaR","Long-context AI","Llama","RoPE","Inference efficiency"]
draft: false
image: "/images/lofar-rope-four-million-token-context-cover.webp"
imageAlt: "A luminous ribbon of text passes from a detailed near-field spiral into a distant low-frequency signal."
source: "https://arxiv.org/abs/2612.50938"
sourceName: "Yintao Tai and colleagues (arXiv preprint)"
---

An AI assistant may quickly answer a question about the first page of a document when the document is short. Give it a long enough archive, however, and it may miss the same fact even when everything fits into its input. A December 31 [research preprint from the University of Edinburgh](https://arxiv.org/html/2612.50938v1) proposes a different way to handle distant text: Low-Frequency Far-field RoPE, or LoFaR.

The headline result is remarkable but narrow. The team used the technique to make Llama-3-8B retrieve a hidden passkey from a four-million-token input without further weight training. That is 512 times its original training window. Reading and accurately reasoning across an entire four-million-token archive is a harder challenge, and the researchers' own results help explain why.

## Why position matters when an AI reads far beyond its training window

<figure class="section-figure">
  <img src="/images/lofar-rope-four-million-token-context-section-01.svg" alt="Three document distances and stylised rotating position feature waves, with distant text represented by slower changes." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual illustration of how fast and slow positional features vary as token distance increases. - Jurvix illustration.</figcaption>
</figure>

A token is a unit of text processed by the model, often part of a word. A context window determines how many tokens a model can consider together. But why should a long document become difficult just because it has more tokens, rather than more complicated ideas?

Attention is the operation that allows a model to compare the information it is currently processing against earlier information. To make these comparisons sensitive to word order, many models use rotary position embeddings (RoPE). This changes the angle of paired numerical features depending on the token's position. A fast-rotating feature changes greatly over a short distance; a slower one is stable across a longer span.

A model trained mostly on short inputs has learned to interpret these patterns over a particular range of distances. Much longer sequences can create unfamiliar combinations.

By altering individual bands, the authors find that fast and middle-frequency components appear less useful for distant tokens than for recent ones.

## LoFaR uses detail nearby and a simpler representation farther away

<figure class="section-figure">
  <img src="/images/lofar-rope-four-million-token-context-section-02.svg" alt="Near-field full-frequency features and far-field retained low-frequency features feed a calibrated attention comparison." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>LoFaR changes attention representations, not the source document itself. The drawing illustrates the method, not actual learned feature magnitudes. - Jurvix illustration.</figcaption>
</figure>

Rather than change every position in the same way, the method divides attention into a **near field** and a **far field**. The near portion retains the usual positional information. For earlier tokens beyond that boundary, it discards the higher and middle-frequency portions used in attention comparisons, retaining low-frequency components and using a fixed relative distance.

This is not the same as deleting the earlier words. Their content can continue to influence later answers through attention. The model does, however, use less detailed positional information for them, which may matter for questions that require exact chronology or close distinctions between widely separated passages.

The method also adjusts the scores for distant material with reference to attention sinks. These are early positions in the input that tend to receive unusually strong attention. Using them as a reference helps the model separate stronger evidence from background information instead of simply magnifying all distant signals.

The team evaluates six existing models with different architectures, including OLMo-2-7B, Llama-3-8B, Qwen3-8B and two hybrid architectures. It tunes method-specific settings on separate validation prompts, not the final test benchmarks, and compares seven alternative training-free extension techniques in a common inference engine. No additional long-context weight training is required.

## What the four-million-token result really proves

<figure class="section-figure">
  <img src="/images/lofar-rope-four-million-token-context-section-03.svg" alt="Llama-3-8B passkey success at 4M tokens, 90% four-needle success at 256k and 85% at 512k." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported passkey and four-needle tests measure different challenges. Source: LoFaR preprint, Fig. 2–3 and section 5.2. - Jurvix illustration.</figcaption>
</figure>

The simplest test places a specific passkey at a hidden location and asks the model to return it. LoFaR answers every passkey sample up to four million tokens for each of the six tested models. ReRoPE also reaches that length on five models, but not Llama-3-8B in the authors' comparisons.

When the problem includes four hidden facts among essays instead of one passkey in repeated filler, the difference is clearer. On Llama-3-8B, LoFaR obtains 90% success at 256k tokens and 85% at 512k, while the comparison methods fall to zero from 256k. Qwen3-8B reaches 25% on the unhinted four-needle test at one million tokens, compared with 5% for ReRoPE. Providing a clearer description of the target fact format raises LoFaR's score to 80%.

Across the seven evaluated long-context measures, LoFaR has the best average ranking for five models, including one tie. Most of those measures use 128k-token inputs rather than four million tokens; the remaining language-model prediction measure uses longer book streams. LoFaR is not first on every individual test. Jet-Nemotron-4B, for example, ranks better with ReRoPE on the combined measures.

## Does more usable context mean less expensive AI?

<figure class="section-figure">
  <img src="/images/lofar-rope-four-million-token-context-section-04.svg" alt="128k-token H200 comparison shows 22–24% lower cache storage, 10–12% faster prompt processing and 11–20% faster generation." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Relative efficiency against the unmodified model in the authors' common engine; not the total VRAM reduction or a consumer-laptop speed benchmark. - Jurvix illustration.</figcaption>
</figure>

The team measures efficiency with a single H200 GPU using the same custom engine for all compared methods. At a 128k-token prompt and batch size of one, the authors report 22–24% less key-value storage, 10–12% faster initial prompt processing and 11–20% faster output generation than the unmodified model.

A key-value cache stores intermediate attention information to avoid having to recompute everything for each new token. Reducing it helps, but does not shrink the model's weights by the same percentage. As an illustrative calculation, a 10 GiB cache reduced by 22% would occupy 7.8 GiB, saving 2.2 GiB. Total GPU memory depends on the model and other working buffers, so this does not mean a four-million-token context can suddenly fit on a laptop.

The [research implementation](https://github.com/TYTTYTTYT/LoFaR) is available for examination. This is an experimental method, not a guaranteed upgrade to production inference libraries or a claim that existing APIs support the new length. Before adopting it for a database, codebase or document archive, a developer would need to compare their own retrieval, multi-step reasoning, inference time and memory at the actual target length.

## Sources

- [LoFaR research preprint and complete experimental results](https://arxiv.org/html/2612.50938v1)
- [LoFaR research code](https://github.com/TYTTYTTYT/LoFaR)
- [Original rotary position embedding research](https://arxiv.org/abs/2104.09864)
