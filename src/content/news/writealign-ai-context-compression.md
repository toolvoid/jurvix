---
title: "WriteAlign Helps AI Read Long Documents Faster by Selecting Relevant Sentences Before Answering"
date: "2027-01-01T11:32:13+05:30"
summary: "A training-free context compressor uses a frozen model's prediction direction to rank sentence contributions. On one measured GPU setup, its 4B configuration shortened average time to first token by 15%."
category: "research"
tags: ["Long context","Context compression","Language models","AI inference","AI research"]
draft: false
image: "/images/writealign-ai-context-compression-cover.webp"
imageAlt: "A folded document stream passes through a prism retaining colored evidence strips."
source: "https://arxiv.org/abs/2612.48986v1"
sourceName: "WriteAlign context-compression preprint"
---

Imagine uploading a 40-page contract and then asking a single question about its cancellation period. An AI assistant could process the entire document, but many of the paragraphs may not matter to that question. A smaller, well-selected set of evidence could be quicker to read. Selecting it is the difficult part: dropping the one paragraph that changes the answer can be worse than retaining the entire document.

A [December 30 preprint](https://arxiv.org/abs/2612.48986v1) from researchers at Ping An Technology and the University of Pittsburgh investigates a method called WriteAlign. Instead of training a separate relevance classifier, it uses the internal activity and predicted next token of a frozen language model to decide which original sentences are worth retaining. A downstream reader receives those sentences and the original query. The goal is to reduce reading cost without discarding too much task-relevant information.

## Why attention alone does not tell the entire story

<figure class="section-figure">
  <img src="/images/writealign-ai-context-compression-section-01.svg" alt="Illustrative vectors from two sentences contribute to a model state, with one pointing toward and one away from the leading next-token direction. WriteAlign considers magnitude of both projections." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual Jurvix illustration, not measured internal activations: two different directions can supply useful evidence.</figcaption>
</figure>

Attention is one mechanism through which a language model can transfer information from a document into its evolving internal representation. However, a high attention weight is not necessarily equivalent to a strong contribution to the output. The information carried by the attended token matters, too.

WriteAlign examines the sentence-level vectors written into the model's residual representation by attention heads. It estimates a direction associated with the probability of the most likely next token at the end of the prompt. A sentence's score considers how its writes align with this direction, adding their absolute projections across attention heads and layers. Absolute values matter because information pointing in the opposite direction may support alternative interpretations; signed contributions may otherwise cancel each other out.

For example, two contract clauses might contain “30 days” and “90 days,” with the latter applying only to a special case. Both may be relevant even though each pulls the answer toward a different number. Choosing evidence based solely on support for the leading prediction could throw away an important exception.

The method calculates its direction from output probabilities and language-model-head weights without propagating gradients through the entire Transformer. It ranks original sentences, greedily selects those fitting a token budget, restores their order and passes them to the reader. The default scoring procedure uses one prefill per window without backpropagation or autoregressive decoding. This is extractive context compression, not a new reasoning model or smaller model-weight file.

## What a 1,500-token reading budget delivered

<figure class="section-figure">
  <img src="/images/writealign-ai-context-compression-section-02.svg" alt="At a 1500-token budget, the Qwen2.5-7B reader's LongBench macro scores are 36.61 full context, 37.23 WriteAlign 4B and 37.64 Sentinel 8B. WriteAlign 4B ranks first among tested compressors for two of three readers." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected Table 1 results from the preprint. Macro scores span 12 tasks; these values are not percentage accuracy for a single task.</figcaption>
</figure>

In the paper's [LongBench evaluation](https://arxiv.org/html/2612.48986v1), the authors tested twelve document-understanding tasks with three downstream readers, using a 1,500-token document allowance. The WriteAlign 4B compressor ranked highest among reported compressors for DeepSeek-V4.1-Flash-1214 and Qwen3.5-9B, and second with Qwen2.5-7B-Instruct. With the latter reader its macro score was 37.23, compared with 36.61 when fed full context and 37.64 for Sentinel-8B.

That is a measured benchmark trade-off, not evidence that removal always makes the reader smarter. The effects varied across tasks. Some multi-document questions benefited from tighter budgets, possibly because the irrelevant material competed with useful evidence, while questions relying on a single document could lose important information.

For production use, it is helpful to separate the compression budget from the original prompt length: a 1,500-token budget here is for the selected document material. The original instructions and question remain part of the downstream request. Neither the number nor the benchmark score is a universal limit on long-context systems.

## The latency gain depends on how long the input is

<figure class="section-figure">
  <img src="/images/writealign-ai-context-compression-section-03.svg" alt="Measured time to first token (milliseconds) on RTX 5090 with Qwen2.5-7B reader: full context 490.5, 998.1, 1753.8 versus WriteAlign 4B 504.9, 873.7, 1374.8 across 4–8K, 8–16K and 16–32K input bins." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Table 14: end-to-end first-token latency including compression, 100 inputs per length bin; one GPU and reader configuration.</figcaption>
</figure>

The authors measured first-token latency using a single NVIDIA RTX 5090 with Qwen2.5-7B-Instruct, including the compressor's own forward computation. Across 300 inputs from 4K to 32K tokens, mean time to first token fell from 1,080.8 milliseconds with full context to 917.8 milliseconds with WriteAlign-4B, roughly 15%.

Short inputs show why the extra processing cannot be ignored. On 4K–8K inputs the 4B compressor slightly increased first-token time, whereas on 16K–32K inputs it reduced it by 21.6%. The average is not a guaranteed improvement for each request and does not measure total generation time. Different hardware, serving engines, memory budgets and batching configurations may change the result.

WriteAlign also approximates later-layer transformations and derives its prediction direction at one position per window. It may therefore miss material needed later in a long answer. Separate windows produce separate directions, and the paper explores an additional shared rescoring stage that costs another prefill.

A useful deployment trial would compare compressed and original inputs on the same documents, checking whether every cited fact survives compression and whether end-to-end latency and answer quality actually improve. The [published implementation](https://github.com/yzhangchuck/WriteAlign) gives builders an opportunity to investigate those trade-offs. WriteAlign's important idea is that what an AI is about to predict can help it choose what to read, even before it writes an answer.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Research preprint abstract](https://arxiv.org/abs/2612.48986v1)
- [Full study and evaluation tables](https://arxiv.org/html/2612.48986v1)
- [WriteAlign source code](https://github.com/yzhangchuck/WriteAlign)

