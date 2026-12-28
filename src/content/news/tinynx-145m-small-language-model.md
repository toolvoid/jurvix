---
title: "TinyNX 145M is a small AI model built on 59B tokens"
date: 2026-12-27T09:38:13+05:30
summary: "TinyNX Labs released a 145-million-parameter base model on December 24. Its model card reveals how it was trained and what local users need to know."
category: models
image: /images/tinynx-145m-small-language-model-cover-v2.webp
imageAlt: "A miniature neural-network core sits inside a compact computing device."
draft: false
---

TinyNX Labs has released TinyNX 1.0 145M, a small language model with around 145 million parameters. Its [Hugging Face repository history](https://huggingface.co/TinyNX/TinyNX-1.0-145M/commits/main) shows an initial commit on December 24, 2026 at 18:30 UTC (the repository itself was created the day before), matching the developer's previously announced Christmas Eve launch plan.

The developer says that the model consumed **59 billion tokens** during four days of training on one NVIDIA RTX PRO 6000 graphics card with 96 GB of memory. The point for local AI developers is not that large models have become obsolete. It is that a very small model is available to experiment with for narrow tasks.

*Cover: AI-generated editorial illustration by Jurvix.*

## What does 145 million parameters mean?

Parameters are the numerical values a model learns during training. Tokens are units of text the model processes, such as parts of words. A large training token count does not mean the finished model has that many parameters.

TinyNX has 144,721,277 parameters according to its [model card](https://huggingface.co/TinyNX/TinyNX-1.0-145M), and a context window of 4,096 tokens. The context window is how much text the model is designed to handle at once.

Its [repository files](https://huggingface.co/TinyNX/TinyNX-1.0-145M/tree/main) include a 580 MB Safetensors weight file. Actual memory use in an application will be higher than the size of that file, depending on the software and the amount of text you process.

## How was TinyNX trained?

The model card divides the training into three stages: 30 billion tokens of initial pretraining, 4 billion tokens of cleaned self-generated training data, and 25 billion tokens of additional training.

![A proportional chart illustrates TinyNX's reported stages of 30B, 4B and 25B tokens.](/images/tinynx-145m-small-language-model-guide.svg)

*Diagram by Jurvix, based on the developer's published model card.*

The developer has published the model weights and implementation code under Apache 2.0. The self-training pipeline used during development is not fully public, however. This is an open-weight release, not a complete reproduction kit for the entire training process.

## How good is it on tests?

The developer reports a mean score of 48.48 across five tests, including HellaSwag, ARC-Easy and PIQA. Each test assesses a different aspect of language reasoning or general knowledge. That mean is specific to the developer's evaluation setup, not a measure of the percentage of real user questions it will answer correctly.

The [release post](https://huggingface.co/posts/Enderchef/730316182330183) compares TinyNX with several other compact models, but those comparisons are developer-reported. Jurvix has not independently benchmarked the model.

## Local use and code permissions

<figure class="section-figure">
  <img src="/images/tinynx-145m-small-language-model-explainer-v2.svg" alt="Two five-test hypothetical score charts show model A scoring 50 on every test and model B scoring 90, 10, 50, 50 and 50. Both have a mean of 50." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>This example illustrates why a benchmark mean can conceal weaknesses important to a narrow application. - Jurvix illustration.</figcaption>
</figure>

TinyNX is a **base model**, trained to predict the next piece of text. It is not an instruction-tuned chatbot trained to follow requests reliably. It may make up facts, repeat text and lose track of its context.

The developer suggests starting with autocomplete or adapting the model to a narrow task with additional examples. Its relatively small weight file is attractive for experimentation, but there is no verified guarantee that it will run well on every older PC.

The model requires custom architecture code in its standard loading example. You should review that code before executing it on your own machine, and test unknown models in an isolated environment. A Safetensors file does not make accompanying Python code automatically safe.

A score averaged across five tests can hide a weak area. Two hypothetical models could both average 50. One scores 50 on every test. Another scores 90 on one, 10 on another and 50 on the other three. For a reading app, check the individual reading results before using the average to choose between them.

## Sources

- [TinyNX model card](https://huggingface.co/TinyNX/TinyNX-1.0-145M)
- [Original repository history](https://huggingface.co/TinyNX/TinyNX-1.0-145M/commits/main)
- [Weight and code files](https://huggingface.co/TinyNX/TinyNX-1.0-145M/tree/main)
- [Developer announcement](https://huggingface.co/posts/Enderchef/730316182330183)
