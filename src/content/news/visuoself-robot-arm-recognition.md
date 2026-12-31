---
title: "VisuoSelf Reveals Why AI Robots Struggle to Recognise Which Arm They Control"
date: "2026-12-31T09:09:02+05:30"
summary: "A new benchmark tests 14 vision-language models on motor commands and observed arm motion, finding that choosing the right arm can be far easier than identifying control without a comparison."
category: "research"
tags: ["Robotics","Vision language models","Embodied AI","AI evaluation","Robot perception"]
draft: false
image: "/images/visuoself-robot-arm-recognition-cover.webp"
imageAlt: "Two matching industrial robot arms in a laboratory, with colored motion trails illustrating different responses to commands."
source: "https://arxiv.org/abs/2612.48206v1"
sourceName: "VisuoSelf research preprint"
---

Imagine two identical robot arms assembling parts side by side. Both move when a command appears on a screen, but only one is responding to your system. If an AI model is going to supervise the operation, can it determine which arm follows its instructions? A surprisingly simple test exposes a weakness that ordinary image-recognition benchmarks miss.

The authors of [VisuoSelf](https://arxiv.org/abs/2612.48206v1), a preprint submitted to arXiv on December 30, test this capability with fourteen multimodal language models. They present a benchmark built around movements and their visual consequences. Crucially, recognizing which of two visible arms follows a command does not always mean a model can correctly identify the same arm when shown on its own.

This work is about functional attribution of actions, not a measure of consciousness. The robot has a defined relationship to an input stream; the model is evaluated on its ability to infer that relationship from supplied evidence.

## How a moving arm becomes a reasoning test

The researchers created 2,592 balanced simulation episodes in Isaac Sim, incorporating three robot arm types, three environments and two camera viewpoints. Each model sees the sequence of intended motor commands alongside ordered images of motion. The actual commands applied to each arm remain hidden, allowing the researchers to calculate the correct answer independently.

The dataset presents two kinds of questions. One gives the model two arms and asks which one follows the intended input. The other shows a single arm and asks whether it is the controlled arm. Matched motion patterns make it possible to check whether a correct comparison carries over to an independent judgment.

The distinction matters because choosing a better match among two candidates is not equivalent to recognizing that either one is reliable. A system that always accepts a solitary arm as its own would correctly identify every controlled arm, but also incorrectly claim every unrelated one.

<figure class="section-figure">
  <img src="/images/visuoself-robot-arm-recognition-section-01.svg" alt="Illustrative motor command sequences and robot-arm responses: delayed replay, reordered motions with the same motion budget, and changing mappings across cycles versus a fixed mapping." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix schematic of the three cue conditions. Symbols represent conceptual motor commands, not recorded model inputs or real robot telemetry.</figcaption>
</figure>

## Easy shortcuts gradually disappear

The first scenario leaves visible shortcuts. A second arm copies the commanded movements after a delay, so it may remain still at the beginning or complete fewer movements than the correctly controlled arm. A model can exploit these coarse differences without mapping every command to its corresponding movement.

In the second scenario, the other arm performs the same set of movements in a different order. Simply counting how much an arm moves no longer reveals the answer; the relationship across individual steps matters instead.

The third scenario changes the mapping between abstract instructions and physical movements at each cycle for the non-controlled arm. The controlled arm uses a stable mapping. Neither the command label nor one isolated movement is sufficient to determine the answer consistently.

The researchers deliberately removed shortcuts across conditions, although they do not claim that every individual example is arranged in a strictly increasing order of difficulty.

## A large gap between comparison and independent judgment

Table 3 of the [full paper](https://arxiv.org/html/2612.48206v1) shows striking differences across the two formats. GPT-5.6-Sol, for example, selected the correct arm on 93.1% of simulation choice episodes, but achieved only 50.2% accuracy on the isolated binary judgment task. It correctly accepted all controlled arms and correctly rejected only 0.5% of other arms.

Gemini 2.5 Pro achieved 65% choice accuracy and 80.5% isolated judgment accuracy, with 76.9% recall when rejecting arms that were not controlled. That demonstrates that rankings can change depending on what the task actually measures.

<figure class="section-figure">
  <img src="/images/visuoself-robot-arm-recognition-section-02.svg" alt="Simulated tests report GPT-5.6-Sol choice 93.1% and isolated judgment 50.2%; Gemini 2.5 Pro choice 65.0% and isolated judgment 80.5%, with 50% binary chance marked." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected author-reported results from Table 3. The formats are different tasks on matched behaviors, and a roughly 50% result on balanced binary judgments can conceal a strong tendency to accept every arm.</figcaption>
</figure>

To measure consistency, the researchers also require a correct comparison plus both correct isolated judgments on the corresponding behaviors. In this stricter paired measure, GPT-5.6-Sol scored 0.5%, while Gemini 2.5 Pro scored 43.9%.

## What happened outside the simulator?

The authors also collected 108 prerecorded episodes involving one physical UR5 arm and tested five models on the isolated judgment format. Two models classified every example as controlled, and Gemini 2.5 Pro achieved 69.4% overall. This smaller experiment reveals a similar problem with rejecting unrelated motions, but does not establish how models behave while actually controlling a live robot.

The immediate implication for robotics developers is to avoid treating strong object recognition or visual comparison scores as proof of reliable action attribution. Joint-state telemetry, motor feedback and independently validated controls remain crucial. VisuoSelf instead offers another way to diagnose whether a general-purpose model can reason about the consequences of commands. Before such a system supervises several moving machines, correctly connecting actions with the machine that performed them is a necessary capability, not an optional philosophical feature.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Original research preprint](https://arxiv.org/abs/2612.48206v1)
- [Full paper, methodology and tables](https://arxiv.org/html/2612.48206v1)

