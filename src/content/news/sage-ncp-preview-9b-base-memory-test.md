---
title: "Sage NCP Preview 9B puts a long-context claim to the test"
date: 2026-12-27T14:33:10.425Z
summary: "InternLM reports a 2.60x decoding gain for its Base model under one heavy load. What should you expect from the chat version on a smaller machine?"
category: models
image: /images/sage-ncp-preview-9b-base-memory-test-cover.png
imageAlt: "Four small letter tiles feed into a larger concept tile."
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

The team compared [Base](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Base) with Qwen3.5-9B-Base on an H200 graphics processor. Across 61 workloads that fit both systems, it reports decoding speeds from 1.23 to 2.60 times the comparison model’s rate. Decoding covers the stage where the model writes its reply.

At the largest gain, the team used 16 simultaneous requests with 192K input tokens each. Its peak memory reading was 42.8 GiB versus 135.6 GiB for the comparison model (92.8 GiB less). The engineers lifted the normal runtime limits for both models to do this.

## How much memory should you budget?

The [model card](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct) lists about 8.9 billion parameters in BF16, a format using two bytes per value. That gives about 17.8 GB, or 16.6 GiB, for the raw weights. The software needs additional memory to track each active conversation.

Base normally supports 8,192 tokens. Instruct, Agent and Blender list 262,144 each. Choose Instruct for ordinary chat and measure it on your actual prompts before budgeting for a server. The Base test cannot establish how quickly your Instruct session will finish.

## Sources

- [Instruct model card and memory tests](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct)
- [December upload history](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct/commits/main)
- [Base model limits](https://huggingface.co/internlm/Sage-NCP-Preview-9B-Base)
- [Official collection](https://huggingface.co/collections/internlm/sage-ncp-preview-9b)
- [Underlying architecture paper](https://arxiv.org/abs/2609.10715)
