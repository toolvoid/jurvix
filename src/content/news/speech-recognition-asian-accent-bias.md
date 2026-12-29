---
title: "Why voice AI still misses some Asian English accents"
date: "2026-12-29T22:21:45+05:30"
summary: "Four speech systems tested on the same passage revealed uneven accuracy across South and Southeast Asia, even when users switched engines."
category: research
tags: ["Speech recognition", "AI evaluation", "Multilingual AI"]
draft: false
image: "/images/speech-recognition-asian-accent-bias-cover.webp"
imageAlt: "An editorial illustration of varied speakers, sound waves and speech-to-text recognition."
source: "https://arxiv.org/abs/2612.41478"
sourceName: "Research preprint on arXiv"
---

A voice assistant that hears 98% of one person's words might misunderstand a substantial part of another person's speech, even when both are speaking English. That difference can translate into extra editing, repeated commands or inaccurate captions.

A [research paper submitted December 24](https://arxiv.org/abs/2612.41478) and listed on December 29 compared four automatic speech recognition systems using recordings from 326 people. The results show why a single score for non-native English speakers can obscure substantial variation between individuals and countries.

## How did the researchers compare accents?

Every participant read the same 69-word passage. The recordings came from George Mason University's Speech Accent Archive and included 236 non-native speakers across Bangladesh, Cambodia, India, Nepal, Pakistan, Sri Lanka and Thailand. The other 90 participants were native English speakers from the United States, the United Kingdom and Australia.

The four systems were Apple's built-in dictation, the offline Vosk recognizer, Meta's Omnilingual ASR, and Wispr Flow. The latter combines recognition with AI-based text processing. Using the same passage helps separate differences in pronunciation and recording from vocabulary and grammar, although recording conditions and speaker characteristics still vary.

<figure class="section-figure">
  <img src="/images/speech-recognition-asian-accent-bias-section-01.svg" alt="A sample of 326 people reading the same 69-word passage contains 90 native and 236 non-native speakers across seven Asian countries." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Sample design for the accent study, not a census of English speakers - Jurvix illustration.</figcaption>
</figure>

The researchers measured word recognition accuracy from substitutions, missing words and extra words. The mean scores for native speakers were higher than for the non-native group on all four systems.

## Why changing apps does not always help

The [paper's country-level table](https://arxiv.org/html/2612.41478v1) reports mean Vosk accuracy of 78.2% for the Pakistani sample, 75.8% for India and 57.3% for Thailand. For Wispr, the corresponding scores were 98.7%, 98.1% and 93.7%. Those vendor and country differences are substantial, but they do not tell you whether every individual has a reliable experience.

In fact, the researchers calculated that even choosing the best of the four systems separately for each participant left 26% to 38% of the Bangladeshi, Thai and Cambodian speakers below 90% accuracy.

<figure class="section-figure">
  <img src="/images/speech-recognition-asian-accent-bias-section-02.svg" alt="Mean word accuracy for India, Pakistan and Thailand comparing Vosk and Wispr; Wispr scored higher in all three samples." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Author-reported mean word accuracy for three selected country groups; different sample sizes limit generalization - Jurvix illustration.</figcaption>
</figure>

The study associates many errors with near-sounding consonants and substitutions in meaningful words. Consider an illustrative dictation where "three boxes" becomes "free boxes." The result is still fluent English, but the meaning has changed. This example illustrates the problem; it is not a transcript from the study.

The findings cannot rank the best speech tools for every Indian user or accent. There are only eight speakers from Cambodia and twelve from Sri Lanka, and the experiment used a read passage instead of spontaneous conversations. It also did not evaluate every available recognizer.

For developers, the question is not just overall accuracy but who must repeatedly correct the output and whether the errors change meaning. This is related to, but distinct from, [recognizing the languages within mixed Indian messages](/news/indic-chat-wordlid-hinglish-language-tags/).

*Cover: AI-generated editorial illustration by Jurvix; not a documentary image.*

## Sources

- [Research paper and submission history](https://arxiv.org/abs/2612.41478)
- [Full research paper, including methods and results](https://arxiv.org/html/2612.41478v1)
