---
title: "Can AI reasoning close the accuracy gap for Indian languages?"
date: "2026-12-29T22:21:51+05:30"
summary: "A 20-language benchmark finds extra reasoning helps factual answers in Indic languages more than English, but an accuracy gap remains."
category: "research"
tags: ["Multilingual AI","AI benchmarks","Reasoning models"]
draft: false
image: "/images/indicquest-v2-reasoning-languages-cover.webp"
imageAlt: "Colourful multilingual scripts converge toward an AI reasoning engine."
source: "https://arxiv.org/abs/2612.45210"
sourceName: "IndicQuest-v2 reasoning evaluation"
---

When an AI assistant can answer a question in English but fails when the same question is asked in Punjabi, the problem is not merely translation. It makes the service less useful to a person who prefers to speak or write in Punjabi. A new study posted to arXiv on December 28 suggests that allowing a language model extra reasoning at answer time can narrow this gap.

The [evaluation](https://arxiv.org/abs/2612.45210) by Raviraj Joshi examines 18 models on IndicQuest-v2. It is particularly relevant to teams building Indian-language services: a single impressive English benchmark score can conceal very different results across languages.

## The same question, twenty times

The dataset contains 3,471 factual questions, each represented in English and 19 Indic languages. That produces 69,420 question-language pairs, calculated as 3,471 multiplied by 20. Rather than asking entirely different collections of questions, the test holds the underlying fact constant. It requests very short answers in the language of the prompt and uses a model-based judge to determine whether the answer matches the reference.

For example, consider an invented test question: ask for the capital of Maharashtra in English, Hindi and Marathi. A correct response in English does not by itself establish that the assistant reliably accesses the fact in Marathi. That is why evaluating a multilingual system by its English score alone is misleading.

<figure class="section-figure">
  <img src="/images/indicquest-v2-reasoning-languages-section-01.svg" alt="3,471 shared questions across 20 languages produce 69,420 test instances." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The benchmark holds the question identity fixed while changing language. Jurvix illustration based on the study's evaluation design.</figcaption>
</figure>

## The gap shrinks, but does not disappear

Fourteen of the models had both reasoning-enabled and non-reasoning settings available. Comparing those paired settings, the author reports an average gain of 15.7 percentage points across the Indic languages, versus 6.4 points in English. The initial language gap of 18.7 points falls to 9.4 points.

<figure class="section-figure">
  <img src="/images/indicquest-v2-reasoning-languages-section-02.svg" alt="Mean English–Indic accuracy gap is 18.7 percentage points without reasoning and 9.4 points with it." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The reported gap fell by 9.3 percentage points, or roughly half. Jurvix chart based on the paired comparison.</figcaption>
</figure>

That reduction is encouraging, but it is not equality. In this experiment, every paired model still had a higher English score after reasoning was enabled. A developer should therefore test language-specific accuracy instead of assuming a global setting fixes all languages.

## What would it cost to make the answers better?

Reasoning at inference time means allowing extra computation while generating an answer rather than retraining the model. An app might choose to enable it for important factual questions in a language where direct answers perform poorly. That decision needs measurements of response speed, reliability and cost on its own workload.

The paper does not measure those costs. Its translated benchmark and automated grading can also introduce errors that differ by language or writing system. And the comparisons are not independent verification of a particular model's general intelligence.

A useful follow-on test would examine the same high-value questions in the scripts and phrasing customers actually use. [Language identification in mixed Indian messages](/news/indic-chat-wordlid-hinglish-language-tags/) illustrates another practical challenge: users do not always ask questions in a single language.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Original study and methodology](https://arxiv.org/abs/2612.45210)
- [Full evaluation tables and limitations](https://arxiv.org/html/2612.45210v1)
