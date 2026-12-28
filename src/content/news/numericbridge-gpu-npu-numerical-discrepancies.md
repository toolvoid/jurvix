---
title: "NumericBridge tracks AI errors between GPUs and NPUs"
date: 2026-12-28T22:05:04+05:30
summary: "NumericBridge helps engineers compare AI runs across hardware and software, finding errors that can change predictions even with identical model files."
category: research
tags: ["AI infrastructure", "AI evaluation", "Local AI", "Developer tools"]
draft: false
image: /images/numericbridge-gpu-npu-numerical-discrepancies-cover-v2.webp
imageAlt: "Two processor dies exchange data across a glowing numerical bridge with one error highlighted in red."
---

Imagine running the same AI model twice using the same prompt and model files. On one machine it chooses one word; on another, it chooses something else. The problem might not be the training data or the question. It might be the way a library loads a model or carries out its calculations. A December 24 [research preprint](https://arxiv.org/abs/2612.41334) introduces NumericBridge, an open-source framework for investigating these differences and testing repairs across AI hardware and software.

The system is particularly relevant for teams moving large models between graphics processing units (GPUs) and neural processing units (NPUs). Both can accelerate AI computations, but their software libraries and numerical operations are not necessarily identical.

## How the same model can produce different answers

<figure class="section-figure">
  <img src="/images/numericbridge-gpu-npu-numerical-discrepancies-section-01.svg" alt="Illustrative candidate scores differ by just 0.002: word 1 leads 5.001 to 5.000 in run A, but in run B word 1 falls to 4.999 and word 2 wins." width="960" height="560" loading="lazy" decoding="async">
  <figcaption>Hypothetical example, not measured NumericBridge results. - Jurvix illustration.</figcaption>
</figure>

An AI model stores its learned numbers, called weights, in files. When a language model receives a question, it calculates a score for each possible next token, or small piece of text. A small change in two close scores can alter the selected token. Once that happens, subsequent calculations start from different text and the answers can diverge further.

This is not automatically a software bug. Computers represent most decimal numbers approximately. The [PyTorch numerical accuracy notes](https://docs.pytorch.org/docs/stable/notes/numerical_accuracy.html) explain why operations on floating-point numbers can produce different results depending on the platform or calculation order.

For a simple illustration, imagine a model choosing between two possible words with scores of 5.001 and 5.000. If a computation changes the first score to 4.999, the second wins instead. These are hypothetical values, not measured NumericBridge results. They illustrate why similar internal numbers can lead to different text.

But there is a second, more serious possibility: a library might be reading the wrong weights. That requires a fix, not just a larger tolerance in the numerical comparison.

## A real error hidden inside model loading

<figure class="section-figure">
  <img src="/images/numericbridge-gpu-npu-numerical-discrepancies-section-02.svg" alt="A hypothetical numbered four-by-four matrix highlights rows one and three in the correct shard, and rows one and two in the faulty shard, both of shape two-by-four." width="960" height="560" loading="lazy" decoding="async">
  <figcaption>Illustrative numeric values; row selection and equal output shapes reproduce the mechanism described in the merged loader fix. - Jurvix illustration.</figcaption>
</figure>

In one example, the researchers found a problem in a Transformers checkpoint loader used with PyTorch 2.9. A checkpoint is a saved set of model parameters. Large models can distribute those parameters across several accelerator devices in sections called shards.

The [merged Transformers fix](https://github.com/huggingface/transformers/pull/51042) demonstrates the issue using a tiny four-by-four tensor. One section should receive the first and third rows, but the faulty loader selects the first and second instead. The output still has the expected shape, so merely checking its dimensions would not expose the problem.

After fixing the loading code in a Qwen3.8-Flash-Next comparison between an NVIDIA H200 GPU and Ascend 910C NPU setup, the paper reports that agreement on the top predicted token at 32 fixed positions rose from 2 out of 32 to 31 out of 32. That is a strong result for this particular test. It is not a universal measure of model accuracy, and the devices still differed at one of the measured positions.

Hugging Face included the loader correction in [Transformers 5.24.1](https://github.com/huggingface/transformers/releases/tag/v5.24.1). Engineers should check whether that specific library version and bug are relevant to their own environment rather than applying every available patch indiscriminately.

## How NumericBridge investigates a difference

<figure class="section-figure">
  <img src="/images/numericbridge-gpu-npu-numerical-discrepancies-section-03.svg" alt="GPU and NPU runs feed into matching tensor positions, one divergent entry is examined, and a repair is tested against the unchanged workload." width="960" height="560" loading="lazy" decoding="async">
  <figcaption>The diagnostic workflow isolates mismatches and verifies repairs under fixed test conditions. - Jurvix illustration.</figcaption>
</figure>

The method compares two runs against agreed test conditions. It can align corresponding numbers even when the two machines distribute a model differently across their devices. It then traces calculations to narrow down the cause and can evaluate selected operations against a higher-precision reference.

An automated coding agent can assist with experiments, repairs, verification reports and draft pull requests. The [research paper](https://arxiv.org/html/2612.41334v1) documents 1,109 investigation cases, 677 issues and 279 validated repairs as of December 16. It also records 45 contributions proposed across 21 software projects, of which three had been merged at that cutoff. A proposed fix, a validated local repair and a change accepted into an upstream library are three different milestones.

## A useful checklist before switching AI hardware

<figure class="section-figure">
  <img src="/images/numericbridge-gpu-npu-numerical-discrepancies-section-04.svg" alt="Four checklist rows show frozen model and prompts, recorded runtime and number formats, repeated token-score comparisons, and agreed verification criteria on separate inputs." width="960" height="560" loading="lazy" decoding="async">
  <figcaption>A practical test plan for migrating a model to a different accelerator. - Jurvix illustration.</figcaption>
</figure>

If you are moving a model onto a different accelerator, start with a fixed set of small, representative inputs. Record the exact model revision, library versions, number format and sampling settings. Test the original machine repeatedly, too: it may already show variation. For generation, hold the input text fixed and compare the next-token scores before comparing entire responses. Where practical, keep a separate set of inputs for checking any proposed fix.

Results should be judged with acceptance requirements chosen before the experiment, not after seeing the numbers. A sentiment classifier might care about correct labels; a text generator may need closer probability agreement. Bit-for-bit equality is not always realistic, and matching a handful of examples does not establish production reliability.

NumericBridge is a useful effort to make such investigations repeatable. Its technical report is a preprint, not proof that every GPU and NPU combination will behave identically. The community database at [NumericBridge](https://numericbridge.com/) allows engineers to look for comparable cases and fixes, but their own configuration still needs verification.

*Cover: AI-generated editorial illustration by Jurvix.*

For another example of measuring runtime behavior, see [zLLM's local inference benchmarks](/news/zllm-local-inference-kernel-benchmarks/).

## Sources

- [NumericBridge research preprint](https://arxiv.org/abs/2612.41334)
- [Full technical report and evaluated repairs](https://arxiv.org/html/2612.41334v1)
- [NumericBridge community](https://numericbridge.com/)
- [Transformers 5.24.1 release](https://github.com/huggingface/transformers/releases/tag/v5.24.1)
- [Merged checkpoint-loading correction](https://github.com/huggingface/transformers/pull/51042)
- [PyTorch numerical accuracy documentation](https://docs.pytorch.org/docs/stable/notes/numerical_accuracy.html)
