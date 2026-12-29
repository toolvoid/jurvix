---
title: "Meta's Stem Fission separates music into four tracks"
date: "2026-12-29T11:30:17+05:30"
summary: "Stem Fission splits recorded music into vocals, drums, bass and other sounds, with two models that trade audio quality against storage and speed."
category: "models"
tags: ["Audio AI", "Open-weight models"]
draft: false
image: "/images/meta-stem-fission-music-separation-cover-v3.webp"
imageAlt: "A recording studio mixing desk with four differently colored sound waves and instruments."
source: "https://github.com/facebookresearch/stem-fission"
sourceName: "Meta research repository"
---

Meta researchers have made Stem Fission available with downloadable weights and inference code. The project, which appeared in today's AI news feed, separates a mixed recording into four components. Its research paper was first posted on December 17, so this is a look at the available release, not a claim that the paper was published today.

A stem is a separate audio track containing one part of a finished recording. When a musician has the original studio session, those tracks may already exist. A separation model tries to estimate them from a mixed audio file instead.

## How does Stem Fission work in practice?

The [project repository](https://github.com/facebookresearch/stem-fission) describes output tracks for singing, drums, bass and the remaining instruments. Its research uses musical features learned from large collections of mixed audio, alongside data with isolated parts.

For a musician working on their own multitrack recording, this could be useful if only the exported stereo mix remains. The estimate is not equivalent to recovering the exact original recordings. Listen for pieces of drums or instruments leaking into the vocal track, especially in dense arrangements. The code and model weights use the MIT licence, but that licence does not grant copyright permission to remix someone else's music.

<figure class="section-figure">
  <img src="/images/meta-stem-fission-music-separation-section-01.svg" alt="One recording is split into estimated instrument and vocal tracks." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>One recording is split into estimated instrument and vocal tracks. - Jurvix illustration.</figcaption>
</figure>

## Which model is the practical choice?

Meta lists a smaller 444-million-parameter model and a larger model with roughly 1.03 billion parameters. The smaller version needs around 1.8 GB of storage and 4 GB of GPU memory in the project's stated setup; the larger needs 4.1 GB of storage and 7 GB of GPU memory. The repository strongly recommends a GPU.

The authors report a mean score of 14.97 dB on the MUSDB18-HQ four-track benchmark, a measure of separation performance. The score describes a test collection, not a guarantee about any individual recording. If your device meets the requirements, try the smaller system with a recording you own before committing to larger downloads. Jurvix has not tested either model on consumer hardware.

<figure class="section-figure">
  <img src="/images/meta-stem-fission-music-separation-section-02.svg" alt="GPU memory listed by the project for the two main versions." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>GPU memory listed by the project for the two main versions. - Jurvix illustration.</figcaption>
</figure>

*Cover: AI-generated editorial illustration by Jurvix; not a documentary image.*

## Sources

- [Meta research repository](https://github.com/facebookresearch/stem-fission)
- [Research paper](https://arxiv.org/abs/2612.27694)
- [Weights repository](https://huggingface.co/facebook/stem-fission)
