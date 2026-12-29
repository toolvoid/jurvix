---
title: "Sand AI releases MAGI-2 video and audio model weights"
date: "2026-12-29T11:30:17+05:30"
summary: "MAGI-2 offers synchronized video and stereo audio from text or reference media, but its huge model and noncommercial terms restrict who can run it."
category: "models"
tags: ["Video generation", "Open-weight models"]
draft: false
image: "/images/sand-ai-magi-2-open-weights-cover-v3.webp"
imageAlt: "Cinematic film frames showing a city, a breaking wave and an eagle, with synchronized multicolored audio waves."
source: "https://huggingface.co/sand-ai/MAGI-2"
sourceName: "Sand AI model card"
---

Sand AI published the full MAGI-2 model weights on December 28. The system creates moving images and accompanying sound together. That approach could simplify some parts of video production, but the downloadable model is not a practical installation for most personal computers.

The [official model card](https://huggingface.co/sand-ai/MAGI-2) gives the details a creator should check before downloading anything: memory requirements, output formats and the licence.

## Why generate video and sound together?

A conventional workflow can make a clip first and then add Foley, dialogue or background ambience on a separate editing timeline. MAGI-2 instead models visual and audio information together. It can start from words, an opening image, or a combination of reference media.

The team lists 540p and 720p output with stereo sound sampled at 44.1 kHz. For example, a scene of rain falling onto a rooftop could benefit from audio that follows the motion in the clip. That is an illustrative use, not a test by Jurvix. Synchronization does not guarantee that the sound or movement will be convincing in every clip.

<figure class="section-figure">
  <img src="/images/sand-ai-magi-2-open-weights-section-01.svg" alt="A shared generation process produces visual and sound outputs together." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A shared generation process produces visual and sound outputs together. - Jurvix illustration.</figcaption>
</figure>

## Can creators run the full model locally?

The model has 482 billion parameters, of which approximately 27 billion participate for a given token. This is a mixture-of-experts design: different parts of the network activate for different inputs. Having fewer active parameters does not mean the inactive weights disappear from storage.

The published transformer alone occupies roughly 965 GB at the supplied precision. Sand AI specifies eight GPUs with approximately 240 GB of memory each for the original inference setup. Adding those advertised capacities gives 1,920 GB of GPU memory across the machines. That is an illustration of the scale, not a minimum for every possible future optimized implementation.

There is another important restriction. The model card permits free noncommercial work but requires separate permission for commercial uses, including internal evaluation by for-profit companies. Creators should read those terms before relying on MAGI-2 in paid projects.

<figure class="section-figure">
  <img src="/images/sand-ai-magi-2-open-weights-section-02.svg" alt="Published storage, GPU configuration and licence constraints." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Published storage, GPU configuration and licence constraints. - Jurvix illustration.</figcaption>
</figure>

*Cover: AI-generated editorial illustration by Jurvix; not a documentary image.*

## Sources

- [Sand AI model card](https://huggingface.co/sand-ai/MAGI-2)
- [Weight release history](https://huggingface.co/sand-ai/MAGI-2/commits/main)
- [Earlier video model research](/news/worldflow-video-motion-before-detail/)
