---
title: "Duo 1.2 adds four-step FP8 weights for AI video calls"
date: 2026-12-28T22:05:00+05:30
summary: "Duo 1.2 adds compact FP8 and four-step generation weights for interactive audio and video, with important hardware and deployment caveats."
category: models
tags: ["Multimodal AI", "Open-weight AI", "Model optimization", "Model architecture", "AI infrastructure"]
draft: false
image: /images/duo-1-2-four-step-fp8-world-model-cover-v2.webp
imageAlt: "A virtual character interacts with camera, audio waves and video frames in a continuous stream."
---

Imagine interrupting an AI video character halfway through a sentence. Instead of finishing its prepared answer, the character listens, changes its response and continues moving naturally. That is the kind of interaction the Duo team is working toward. InclusionAI's December 28 [Duo 1.2 FP8 release](https://huggingface.co/inclusionAI/Duo-1.2-distill-quant) makes a faster-generation weight format available alongside the updated foundation model and an unquantized distilled version.

The important word here is interaction. Duo is designed as a system that receives and generates media continuously, not simply a tool that turns a sentence into a finished video clip.

## How Duo works differently from an ordinary video generator

<figure class="section-figure">
  <img src="/images/duo-1-2-four-step-fp8-world-model-section-01.svg" alt="A person sends audiovisual input through the Intent and Realization modules to a virtual AI character. A return arrow shows continuous feedback during a two-way conversation." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Duo’s continuous interaction loop differs from a one-shot video generator. - Jurvix illustration.</figcaption>
</figure>

A normal video generator typically receives a prompt, produces the video and gives it back to you as a file. If you change your mind in the middle of the clip, the original sequence does not automatically adapt.

Duo is a reciprocal world model, a system in which the AI's ongoing decisions and audiovisual behaviour depend on one another. Its [November research paper](https://arxiv.org/abs/2611.15131) separates these responsibilities into two modules. Intent decides what should happen in the conversation, while Realization turns those decisions into coordinated video and sound.

The model processes short segments of a continuously changing input. Both components share a timeline: the system can react to a sound or image that has already arrived, rather than relying on information from future portions of a recording.

Full duplex means communication can happen in both directions at once, as it does during a telephone conversation. You can start speaking before the other person finishes. It is hard for AI because the system must distinguish an interruption from background noise, decide when to speak, and keep the generated character consistent while doing all of that.

## What four steps and FP8 mean

<figure class="section-figure">
  <img src="/images/duo-1-2-four-step-fp8-world-model-section-02.svg" alt="Fifty blue squares represent base sampling steps and four green squares represent distilled or FP8 sampling steps, a 92 percent reduction in step count but not measured total time." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Each square is one sampling step. A shorter sampler does not eliminate other media processing. - Jurvix illustration.</figcaption>
</figure>

Generating a video segment can involve repeated numerical updates, gradually turning an internal noisy representation into a clearer output. Distillation is a training technique that teaches a model to achieve a similar task with less work.

There are three model packages for Duo 1.2. The [causal base](https://huggingface.co/inclusionAI/Duo-1.2-causal-base) is the complete bundle and defaults to 50 sampling steps. The [distilled package](https://huggingface.co/inclusionAI/Duo-1.2-distill) uses four steps. The FP8 variant also uses four steps and represents the relevant weights with lower numerical precision.

FP8 is an eight-bit floating-point representation, compared with 16 bits for BF16. Using eight bits can approximately halve raw storage for a fixed number of values compared with 16 bits, before metadata and other overhead. In Duo, the release applies this representation to the Realization weights, not every component of the system.

Four instead of 50 is a 92 percent reduction in sampling-step count. It is not a measured 92 percent reduction in end-to-end response time. Camera input, speech recognition, conversation reasoning, audio and video decoding and data transfers still take time. The new packages must be tested through a complete interaction.

## Is the FP8 download enough to run Duo?

<figure class="section-figure">
  <img src="/images/duo-1-2-four-step-fp8-world-model-section-03.svg" alt="The full Duo bundle provides Intent, speech, codecs and a backbone, while the FP8 overlay supplies Realization weights. Eight illustrated GPU modules show the documented streaming reference profile." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The FP8 overlay depends on the shared bundle. The reference streaming configuration is a multi-GPU server. - Jurvix illustration.</figcaption>
</figure>

No. Both distilled packages are overlays: extra weights that replace the relevant generation component of the base. The original bundle provides shared pieces including the Intent model and adapter, codecs (software and models for representing media), and speech recognition.

The FP8 overlay uses the ModelOpt checkpoint format with individual scaling for weight channels. The [official serving documentation](https://github.com/inclusionAI/Duo) describes a Linux deployment with CUDA and eight NVIDIA GPUs in its reference configuration. That is a multi-GPU server profile, not a consumer-laptop recommendation. It is not a proven minimum requirement for every possible integration.

A compatible serving engine is also needed to obtain the benefits of reduced precision. In the project's [FP8 guide](https://github.com/inclusionAI/Duo/blob/inference/vllm-omni-duo/docs/fp8.md), attention calculations use BF16 unless a compatible FP8 attention profile is supplied. Put another way, an FP8 weight file does not make all computations inside the AI eight-bit operations.

## How to evaluate whether a virtual character feels more natural

<figure class="section-figure">
  <img src="/images/duo-1-2-four-step-fp8-world-model-section-04.svg" alt="An illustrative test timeline has three events, a question, an interruption and pointing at an exhibit, with three proposed measurements: incorrect interruptions, response delay and facial consistency." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A repeatable conversational test reveals problems a good-looking isolated video clip can hide. - Jurvix illustration.</figcaption>
</figure>

Suppose you are building a digital guide for a museum. Test whether the character can handle three short conversations: a visitor asking a question, a visitor changing the question halfway through the answer, and a visitor pointing toward an exhibit.

Use the same recordings when comparing the base and distilled variants. Count incorrect interruptions, measure how long it takes for the response to begin, and look for changes in mouth movement or facial appearance. Repeat with a noisy room recording and a longer session. This exercise measures something a generated sample clip may conceal: whether the conversation still works when a human behaves unpredictably.

The Duo team describes improved long-duration visual consistency and shows frames from a three-hour session. That is useful evidence of the developers' demonstration, not proof that another character, server or conversation will perform equally well. Jurvix has not independently benchmarked these models.

## Before using the model in an application

<figure class="section-figure">
  <img src="/images/duo-1-2-four-step-fp8-world-model-section-05.svg" alt="Three distinct panels display the Apache 2.0 code license, the MiniMax H3 community license for model weights, and a padlock for private conversation recordings." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Publicly downloadable code and weights do not remove the need to review license terms or obtain consent for recordings. - Jurvix illustration.</figcaption>
</figure>

The public code has an Apache 2.0 license. The released model weights carry the MiniMax H3 community license, which is separate. Review the actual model license and notices before building a commercial service.

A live video application potentially processes private speech and images. The official deployment notes advise limiting demonstration access to trusted users. If you evaluate the system, keep the sample recordings private and make sure the people appearing in them have agreed to that use.

The meaningful advance in Duo 1.2 is not merely smaller files. It is the attempt to make a digital character responsive while it generates coherent speech and movement, and to reduce the cost of that work. Real conversation quality, hardware requirements and operational reliability remain the tests worth watching next.

*Cover: AI-generated editorial illustration by Jurvix.*

Related reading: [WorldFlow's approach to video generation](/news/worldflow-video-motion-before-detail/).

## Sources

- [Duo 1.2 FP8 model weights](https://huggingface.co/inclusionAI/Duo-1.2-distill-quant)
- [Official Duo deployment repository](https://github.com/inclusionAI/Duo)
- [Duo original research paper](https://arxiv.org/abs/2611.15131)
- [Duo 1.2 causal base](https://huggingface.co/inclusionAI/Duo-1.2-causal-base)
- [Duo 1.2 distilled weights](https://huggingface.co/inclusionAI/Duo-1.2-distill)
- [FP8 deployment notes](https://github.com/inclusionAI/Duo/blob/inference/vllm-omni-duo/docs/fp8.md)
