---
title: "LLaDA3.0-Live: Open Voice AI That Can Listen, Speak and Delegate Tasks at Once"
date: "2026-12-30T21:09:39+05:30"
summary: "Ant Group's Inclusion AI team releases a full-duplex Chinese and English speech model with asynchronous task delegation, 7.9B Thinker parameters and public deployment resources."
category: "models"
tags: ["Speech AI","LLaDA","Voice Agents","Open weights","AI agents"]
draft: false
image: "/images/llada-3-live-full-duplex-speech-cover.webp"
imageAlt: "Two people wearing headsets are connected by interleaved blue and coral sound waves in a conceptual voice AI illustration."
source: "https://github.com/inclusionAI/LLaDA3.0-Live"
sourceName: "Inclusion AI"
---

Most voice assistants seem responsive until they are interrupted. A brief sound of agreement may abruptly end their reply; a correction may be ignored while an external lookup runs. A practical conversational agent needs to distinguish those situations. Ant Group's Inclusion AI team, AntAfu and Venus Team are exploring that distinction with **LLaDA3.0-Live**, an open full-duplex speech-to-speech model for Chinese and English.

The [public code repository](https://github.com/inclusionAI/LLaDA3.0-Live), [model card](https://huggingface.co/inclusionAI/LLaDA3.0-Live) and [technical preprint](https://arxiv.org/abs/2612.44721v1) appeared in the final days of December. This is not a claim that desktop voice automation is solved. Rather, the release offers a model and a runtime that explicitly coordinate overlapping listening, spoken output and background work.

## One conversation, more than one timeline

A conventional voice interface may wait for a speaker to finish, turn the speech into text, ask a reasoning model what to do, and synthesize the response. LLaDA3.0-Live uses a streaming audio encoder, a language backbone called Thinker and a streaming speech decoder called Talker. Its runtime manages the overlapping activities.

The Thinker takes five embeddings from each 400-millisecond chunk of 16 kHz mono input and decides how to respond. The model's 7.9-billion-parameter mixture-of-experts Thinker activates about 1.3 billion parameters per token. The Talker produces 24 kHz audio in 80-millisecond frames. When a real interruption occurs, the runtime can cancel the current synthesis and discard obsolete buffered frames.

<figure class="section-figure">
  <img src="/images/llada-3-live-full-duplex-speech-section-01.svg" alt="Diagram showing continuously arriving audio, Thinker interaction, a Talker response interrupted by a correction, and an independently running delegated task." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Continuous listening, a speech stream and background execution can overlap. The timeline illustrates the design, not measured runtime timing. - Jurvix illustration.</figcaption>
</figure>

Consider a user asking a desktop agent to find a presentation from last week. While a file-search backend works, the user adds that only a PDF version is needed. A good voice interface should keep listening and recognize the changed requirement instead of repeating the old request. The practical integration challenge is to ensure that any running search can be redirected and that stale results or speech fragments never override the latest instruction.

Unlike the broader camera-and-audio emphasis of [MiniCPM-o 5.5](/news/minicpm-o-5-5-open-weights/), this release centers on streaming speech, vocal dynamics and task delegation. A voice layer can hand work to an agent such as Agent-Venus, which supplies external computer-use capability. The voice model and the agent performing that work are distinct components.

## What the benchmark numbers mean

The project reports 94.3 out of 100 on the Artificial Analysis conversational dynamics evaluation. In the paper's comparison, Gemini 3.8 Live and GPT-Live score 96.1 and 97.3 respectively; LLaDA's score is therefore competitive, not the highest overall. On version 1.5 of Full-Duplex-Bench, its reported average interruption-stop latency is 600 milliseconds after an interruption starts and its response latency is 990 milliseconds after the interruption ends.

<figure class="section-figure">
  <img src="/images/llada-3-live-full-duplex-speech-section-02.svg" alt="Conversational dynamics scores of 94.3 for LLaDA3.0-Live, 96.1 for Gemini 3.8 Live and 97.3 for GPT-Live, alongside separate 600 ms and 990 ms latency metrics." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported comparison and interruption metrics from the project's technical paper and model card. These evaluate conversation behavior, not complete desktop task correctness. - Jurvix illustration.</figcaption>
</figure>

The preprint also describes a faster generation technique. Thinker can draft several tokens using a diffusion objective and verify candidates sequentially with the same underlying model, rather than depending on an unrelated draft model. In a separate spoken-question-answering test, enabling CUDA Graph increased throughput from 129.34 to 426.33 text tokens per second, while the 95th-percentile first-text-token time rose from 54.97 to 57.52 milliseconds. That is a particular server-side benchmark, not the delay a listener experiences over a network.

Task execution remains a separate problem. The model card reports 53.0% Pass@1 on Full-Duplex-Bench v3 with each of three backends. A natural voice interaction can still be followed by a failed task. A deployment should separately measure whether a correction changes the tool arguments and whether the final action actually satisfies the user.

## Can developers deploy the model locally?

The project supplies Apache 2.0 code and model resources. Its quick starts specify Linux, Python 3.12, Transformers 5.2 and a BF16-capable NVIDIA CUDA GPU for the Thinker. A single GPU can be shared by both models in the demonstration; the SGLang concurrent-serving setup uses two GPUs, with a separate model on each. The standalone Talker can also run on a CPU.

<figure class="section-figure">
  <img src="/images/llada-3-live-full-duplex-speech-section-03.svg" alt="Three documented setup paths: standalone Talker on CPU or one GPU, spoken demonstration using a single shared GPU, and concurrent serving using two GPUs." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Deployment paths described in the model card. Active parameters do not represent the full memory footprint of the weights and audio runtime. - Jurvix illustration.</figcaption>
</figure>

The sparse Thinker does not imply that a basic laptop can store only 1.3 billion weights or deliver the published latency. Available memory, audio components and runtime overhead all matter. The release also primarily targets Chinese and English; reliable handling of Hindi or Punjabi instructions has not been established here.

The useful design lesson extends beyond speech speed: let the conversation persist while work happens in the background, and ensure a correction or cancellation is respected before any consequential action takes place.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [public code repository](https://github.com/inclusionAI/LLaDA3.0-Live)
- [model card](https://huggingface.co/inclusionAI/LLaDA3.0-Live)
- [technical preprint](https://arxiv.org/abs/2612.44721v1)
- [technical paper](https://arxiv.org/html/2612.44721v1)
