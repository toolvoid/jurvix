---
title: "Japan’s LLM-jp 4.2 improves scores at the same 8B size"
date: 2026-12-26T22:00:00+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Japan’s National Institute of Informatics reports a higher score for its 8B thinking model. Here’s how to read the comparison with larger rivals."
category: models
image: /images/llm-jp-4-2-8b-thinking-japan-cover-v2.webp
imageAlt: "Two equally sized model cubes are shown on a comparison platform."
draft: false
---

Japan’s National Institute of Informatics [released LLM-jp 4.2 8B Thinking](https://llmc.nii.ac.jp/topics/llm-jp-4-2-8b/) on December 25, 2026. Its researchers report a jump of nearly 12 points over their previous model in the same size class.

*Cover: AI-generated editorial illustration by Jurvix.*

That makes the release relevant to people working with Japanese documents who have a fixed amount of computing power. The first comparison to look at is what the researchers changed after the model learned the basics.

## What changed in LLM-jp 4.2?

The [model card](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking) lists roughly 8.6 billion parameters, the numbers a model learns during training. This is a dense model. It uses the full network for each step, unlike systems that choose only a few specialist sections at a time.

The team revisited post-training. This is the stage where developers teach a model that has already learned language patterns how to follow requests and work through problems. The earlier 4.1 model provides a useful point of comparison because it belongs to the same 8B size class.

## What did the researchers measure?

In the [team’s evaluation](https://llmc.nii.ac.jp/llm-jp/blog/llm-jp-4-2-8b/), the new model earned an overall score of **67.14**, up from **55.45** for the earlier 8B thinking model. Subtracting the two gives an improvement of 11.69 points.

![Team’s combined test score. Earlier 4.1 8B: 55.45. New 4.2 8B: 67.14. Difference: 11.69 points](/images/llm-jp-4-2-8b-thinking-japan-guide.svg)

*Diagram by Jurvix. NII release notice in Japanese.*

The team also reports 67.02 for Qwen3.5 9B. Only 0.12 points separate the new 8B entry from Qwen on that table. It would be hard to choose between them for a particular job on that difference alone.

## A notice with two deadlines

<figure class="section-figure">
  <img src="/images/llm-jp-4-2-8b-thinking-japan-explainer-v2.svg" alt="A fictional notice maps Date A to current students and Date B to new applicants. A correct table preserves the pairings while a swapped table keeps the dates but assigns them incorrectly." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Use symbolic dates to test the article’s proposed Japanese-document evaluation without inventing a release result. - Jurvix illustration.</figcaption>
</figure>

Try giving each model a short notice with two deadlines. One might apply to current students and one to new applicants. Ask it to produce a table in English while preserving the Japanese wording that identifies each group.

A reviewer who reads Japanese can then check whether the dates stayed with the correct groups. That’s an example of a local check you could run. Jurvix hasn’t run it.

## Where are the files?

The institute provides [downloadable weights](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking/tree/main) under Apache 2.0. Before downloading, check the exact file format supported by your software and allow memory for the input as well as the model.

For the two-deadline example, score four fields separately. Check both dates and both groups. A fluent answer that swaps the two groups can preserve every numeral while giving both applicants the wrong instructions.

## The model family and its tokenizer

The model card lists a 65,536-token context, 32 layers and 8,590,200,832 learned parameters for the dense 8B design. The commonly used 16-bit representation alone would require about 17.2 GB for its parameters, before the conversation and runtime overhead. A compressed edition could change that budget, but the figure is not proof that a particular quantised download exists.

There is another compatibility detail: NII describes a chat format designed to work with the OpenAI Harmony response format, but the vocabulary is different from the one assumed by the openai-harmony library. The model card directs users to its own tokenizer. A tokenizer converts text into the numerical units the model expects.

For a Japanese document application, using the wrong tokenizer or conversation format could invalidate a comparison before the model has even tried answering. Start with the supplied model files and template, then evaluate a real Japanese request instead of applying the combined leaderboard score to every language.

## Sources

- [NII release notice in Japanese](https://llmc.nii.ac.jp/topics/llm-jp-4-2-8b/)
- [Official model card and licence](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking)
- [Research team’s evaluation tables](https://llmc.nii.ac.jp/llm-jp/blog/llm-jp-4-2-8b/)
- [Files in the official model repository](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking/tree/main)
