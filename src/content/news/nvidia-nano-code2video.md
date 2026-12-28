---
title: "NVIDIA Nano Code2Video builds films from editable code"
date: 2026-12-27T09:38:13+05:30
summary: "NVIDIA Research has shared a system that uses AI coding agents to build and render 3D films, including a 40-second rally demo with a real cost breakdown."
category: tools
image: /images/nvidia-nano-code2video-cover-v2.webp
imageAlt: "A miniature rally scene emerges from editable wireframe geometry."
draft: false
---

What if an AI-generated film came with the code used to build every scene? NVIDIA Research has released the Nano Code2Video harness, a workflow that lets AI coding agents create 3D scenes and render a video from a written brief. It also publishes the resource costs behind its example films.

The project was added to the public nanolize repository on December 24, 2026, in UTC. A documentation update on December 26 explains the harness and identifies GPT-6.3 Astra in the Rally in the Rain demonstration.

*Cover: AI-generated editorial illustration by Jurvix.*

## How does NVIDIA Nano Code2Video work?

The key difference from a typical AI video generator is that the system produces executable scene code, rather than only returning video frames.

A written brief becomes a set of shots. Coding agents write the scene, camera moves and animation. Other agents compare the candidate shots, and the rendering system converts the selected scene into frames.

> **What is procedural animation?** It is animation described through code. Change a camera position, object size or movement in the scene, then render it again.

The [harness documentation](https://github.com/NVlabs/nanolize/blob/main/nano-code2video/harness/README.md) describes a workflow based on Blender and its Cycles renderer, using a Slurm cluster to coordinate work across machines. A harness is the software that manages an AI agent's tools and tasks. Slurm schedules compute jobs so that multiple machines can work on different parts of a production.

![A written video brief leads to scene code, a shot review and a rendered video.](/images/nvidia-nano-code2video-guide.svg)

*Diagram by Jurvix, based on the NVIDIA Research workflow.*

## Why did a 40-second rally cost $4,518.60?

<figure class="section-figure">
  <img src="/images/nvidia-nano-code2video-explainer-v2.svg" alt="Four figures for the 40-second rally production: 515 recorded AI sessions, 6.281 billion model tokens, 731.30 allocated GPU hours, and 4,518.60 dollars estimated model usage charges." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported production accounting is specific to this example. The estimate does not include GPU charges. - Jurvix illustration.</figcaption>
</figure>

The [project's production table](https://github.com/NVlabs/nanolize#-nano-code2video) lists its Rally in the Rain example as a 40-second film, with 515 recorded AI sessions, about 6.281 billion model tokens and 731.30 allocated GPU hours.

A token is a small piece of text or code processed by a model. The team estimates the model usage at $4,518.60 using historical rates. This is not a subscription price or the total cost of making the film: it excludes GPU charges. The allocated GPU hours also include gaps between renders rather than only time spent producing frames.

The researchers' published production notes explain that runs can involve manual corrections and external assets. This example is therefore not evidence that an unattended agent can make an entire professional film on a basic home computer.

## Which parts of the production can you reuse?

You can study the code and use the separate Nano Code2Video skill in a coding assistant. The [quick-start guide](https://github.com/NVlabs/nanolize/blob/main/nano-code2video/harness/docs/QUICKSTART.md) describes the full research harness, which needs suitable compute and configuration. Its smallest full example uses four CUDA GPUs and paid model sessions; it offers a separate CPU test of the pipeline without paid model calls.

For an animation creator, the most practical starting point is a short scene with a single camera move and a few objects. Editable scene code could make revisions easier than regenerating a full clip. Whether it saves time or money depends on the animation, hardware and model used.

The repository is Apache 2.0 licensed, but third-party assets and any model services have their own terms. Jurvix has not run the harness or reproduced its cost estimates.

Divide the reported $4,518.60 by the 40 seconds of finished footage and you get about **$112.97 per finished second**. That ratio describes one production. It includes the team’s chosen process, so multiplying it by the length of your own film would give a misleading quote.

## Sources

- [Nano Code2Video release commit, December 24 UTC](https://github.com/NVlabs/nanolize/commit/9c29eaff81403f455403a0e87db878cf99be35d2)
- [December 26 documentation update](https://github.com/NVlabs/nanolize/commit/940679f08ea7666a84a7cdf4b09557a5a0502dd7)
- [NVIDIA Research nanolize repository](https://github.com/NVlabs/nanolize)
- [Production results and interventions](https://github.com/NVlabs/nanolize/blob/9c29eaff81403f455403a0e87db878cf99be35d2/nano-code2video/harness/docs/RESULTS.md)
