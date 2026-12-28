---
title: "Sage NCP Preview 9B puts a long-context claim to the test"
date: 2026-12-27T14:33:10.425Z
updated: 2026-12-28T12:29:46+05:30
summary: "InternLM reports a 2.60x decoding gain for its Base model under one heavy load. What should you expect from the chat version on a smaller machine?"
category: models
image: /images/sage-ncp-preview-9b-base-memory-test-cover-v2.webp
imageAlt: "A compact processor and stacked cached memory tiles beneath a long curving sequence of context tiles."
draft: false
---

InternLM’s Sage NCP Preview models can learn to anticipate a group of four tokens while predicting the next one. The researchers report a speed advantage of up to 2.60 times over another nine-billion-parameter model. Their biggest gain came when 16 requests each carried an unusually long document.

*Original cover illustration by Jurvix.*

The [Instruct upload history](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct/commits/main) records the weights on December 23, 2026 UTC, followed by a configuration update on December 24. The [collection](https://huggingface.co/collections/internlm/sage-ncp-preview-9b) has four distinct versions. Picking the wrong file could give you a much shorter reading limit than expected.

## What does predicting a concept mean?

A token is a piece of text. A model usually learns to predict which piece will follow what it has already read. The team adds a second exercise. It asks the model to anticipate a numerical summary of the next four tokens.

The [technical report](https://arxiv.org/abs/2609.10715) explains how the model learns this extra signal. Four tokens could span part of a long word or several short words. They needn’t form a complete idea in the way a reader would use that term.

![Three different limits. Base: 8,192 tokens. Instruct: 262,144 tokens. Stress test: 192K per input](/images/sage-ncp-preview-9b-base-memory-test-guide.svg)

*Jurvix diagram based on Instruct model card and memory tests.*

## Which model did the researchers time?

<figure class="section-figure">
  <img src="/images/sage-ncp-preview-9b-base-memory-test-explainer-v2.svg" alt="A peak-memory bar comparison of 42.8 GiB for Sage NCP Base versus 135.6 GiB for Qwen3.5-9B Base, using 16 simultaneous requests each carrying 192K input tokens on an H200." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The reported stress test used Base and lifted normal runtime limits; the result does not establish ordinary-chat performance. - Jurvix illustration.</figcaption>
</figure>

The team compared [Base](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Base) with Qwen3.5-9B-Base on an H200 graphics processor. Across 61 workloads that fit both systems, it reports decoding speeds from 1.23 to 2.60 times the comparison model’s rate. Decoding covers the stage where the model writes its reply.

At the largest gain, the team used 16 simultaneous requests with 192K input tokens each. Its peak memory reading was 42.8 GiB versus 135.6 GiB for the comparison model (92.8 GiB less). The engineers lifted the normal runtime limits for both models to do this.

## How much memory should you budget?

The [model card](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct) lists about 8.9 billion parameters in BF16, a format using two bytes per value. That gives about 17.8 GB, or 16.6 GiB, for the raw weights. The software needs additional memory to track each active conversation.

Base normally supports 8,192 tokens. Instruct, Agent and Blender list 262,144 each. Choose Instruct for ordinary chat and measure it on your actual prompts before budgeting for a server. The Base test cannot establish how quickly your Instruct session will finish.

## Four checkpoints do not do the same job

The [Instruct model card](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct) describes distinct use cases for the family. Base is intended for text completion and further training. Instruct targets ordinary assistant tasks, Agent defaults to reasoning for multi-step tool use and Blender is designed for Python scripts in Blender 5.0.

For a visualisation developer, the Blender release is therefore a specialised starting point rather than a reason to expect all four checkpoints to perform identically on 3D work. Generated scripts still need review and testing in a copy of the project.

The architecture also explains part of the memory result: the 16 concept-predicting layers process one pooled position per four tokens, so a 4,096-token input gives them 1,024 positions. The encoder and decoder still process every token. That saves work in one portion of the network, not three quarters of all memory and computation. The published stress-test measurements remain specific to Base and its stated hardware.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Instruct model card and memory tests](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct)
- [December upload history](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct/commits/main)
- [Base model limits](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Base)
- [Official collection](https://huggingface.co/collections/internlm/sage-ncp-preview-9b)
- [Underlying architecture paper](https://arxiv.org/abs/2609.10715)
