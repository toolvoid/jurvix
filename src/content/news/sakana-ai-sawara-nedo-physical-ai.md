---
title: "Japan selects Sakana AI for physical AI research project"
date: 2026-12-26T22:00:00+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Sakana AI plans to study how agents predict what happens after an action. Japan’s NEDO selection outlines the work and what the team aims to evaluate."
category: industry
image: /images/sakana-ai-sawara-nedo-physical-ai-cover-v2.webp
imageAlt: "A robot arm observes an object and several projected future positions."
draft: false
---

[Sakana AI](https://sakana.ai/nedo-sawara/) announced on December 25, 2026 that Japan had selected its proposal to study physical AI. The researchers want to investigate how a machine can predict the consequences of an action before it moves.

*Cover: AI-generated editorial illustration by Jurvix.*

The [selection notice](https://www.nedo.go.jp/koubo/CD3_100447.html) comes from NEDO, Japan’s public technology development agency. The announcement describes research plans. It gives developers no new robot model to download.

## What does a machine need to predict?

Imagine a robot pushing a box towards the edge of a table. A language model might explain the instruction perfectly. To pick a movement the robot also needs an estimate of where the box will end up.

A world model learns to predict how a situation might change. A small push might leave the box in place. A larger one might move it beyond the edge. If the robot could compare those possibilities first, it could choose which action to try.

That example illustrates the research question. Change the weight of the box or the surface of the table and the prediction gets harder.

![Predicting a movement. Observe the current scene. Consider a possible action. Estimate the next scene](/images/sakana-ai-sawara-nedo-physical-ai-guide.svg)

*Diagram by Jurvix. Sakana AI announcement in Japanese.*

## How does Sawara fit in?

Sakana plans to connect this work with its Sawara model family. The proposal brings together language and records of how an agent behaves. A record pairing an action with its result can reveal something a picture of the final scene leaves out.

Take a photograph of a closed drawer and another of an open drawer. The pictures tell you what changed. A record of the movement can also tell you which handle someone pulled and in which direction.

The group plans to train two kinds of models from the beginning. One will use language to work as an agent. The other will learn how physical objects behave from real-world data. Sakana also wants AI agents to help researchers choose and run experiments.

## A test on an unfamiliar surface

<figure class="section-figure">
  <img src="/images/sakana-ai-sawara-nedo-physical-ai-explainer-v2.svg" alt="Two conceptual tabletop scenes keep the same box and push arrow, while switching the surface. The test would compare predicted and observed motion on the changed surface." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>No motion result is shown; this illustrates the controlled evaluation proposed in the article. - Jurvix illustration.</figcaption>
</figure>

The [research plan](https://www.nedo.go.jp/content/800078712.pdf) describes a staged approach. The team expects to evaluate small and medium-sized systems before increasing the scale. It also plans to communicate results through papers and benchmark tests.

The experiment to watch is a change in one condition at a time. If a model predicts how far a box slides on wood, keep the box and force fixed and change the surface. That isolates one source of error. Changing the camera, box and table together makes it hard to explain why the prediction failed.

## Why Sakana plans to start small

The [company announcement](https://sakana.ai/nedo-sawara/) links the programme to its October 2026 Sawara development plans. Sakana intends to establish training and evaluation methods on smaller systems before transferring the lessons to larger ones. It also plans to pair the resulting models with its orchestration technology and agent products.

This is a different milestone from releasing a checkpoint to developers. The initial deliverables described publicly include evaluation methods and research results, while the larger-model performance and deployment options depend on subsequent work.

The cost of this approach includes failed experiments as well as the final training run. A small experiment can resolve a question about data or evaluation before the team commits resources to a larger run. Whether that strategy saves time or compute is itself a result to measure. The December selection announcement establishes the planned research direction; it does not give independently verified evidence of a completed physical AI system.

## Sources

- [Sakana AI announcement in Japanese](https://sakana.ai/nedo-sawara/)
- [NEDO selection notice](https://www.nedo.go.jp/koubo/CD3_100447.html)
- [Official project plan in Japanese, PDF](https://www.nedo.go.jp/content/800078712.pdf)
