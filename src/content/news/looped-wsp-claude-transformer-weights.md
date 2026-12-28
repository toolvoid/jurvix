---
title: "Claude writes transformer weights to solve hard mazes"
date: 2026-12-28T22:05:03+05:30
summary: "A new preprint shows how a small transformer written by Claude solves complex maze tests by repeating one algorithmic step rather than learning it."
category: research
tags: ["AI evaluation", "Model architecture"]
draft: false
image: /images/looped-wsp-claude-transformer-weights-cover-v2.webp
imageAlt: "A luminous golden route winds through a dark-walled maze toward an illustrated neural chip."
---

Imagine asking a chatbot to find its way out of a maze. It gets lost. Then you ask it to build a calculator that can solve the maze instead, and the calculator succeeds.

That is roughly what happened in a [December 24 research preprint](https://arxiv.org/abs/2612.41432) from five researchers at Mohamed bin Zayed University of Artificial Intelligence (MBZUAI). Their method, called looped weight-space programming, uses an existing large language model to construct the numerical settings of a much smaller neural network. The researchers had discussed the approach in a November research blog; the December paper adds detailed experiments and limitations.

Rather than asking Claude Opus 5.5 to work through every turn in a difficult maze as text, the team asked it to construct a specialist solver. The results offer an interesting distinction between knowing a procedure and executing it accurately.

## What does writing model weights mean?

<figure class="section-figure">
  <img src="/images/looped-wsp-claude-transformer-weights-section-01.svg" alt="Left: examples adjust unknown weights during training; right: a known rule supplies illustrative numerical settings directly." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Learning and directly constructing weights are different approaches. Numbers are illustrative — Jurvix diagram. - Jurvix illustration.</figcaption>
</figure>

Weights are numbers that control how information moves through a neural network. They are not individual words or facts. A network normally adjusts those numbers during training, based on how far its predictions differ from the intended answer.

Think about a simple automatic door. You could teach a program when to open using many examples of people approaching, or write a direct rule that opens the door when an appropriate sensor detects someone. The second approach does not require the program to discover the rule through trial and error.

This research asks whether an AI can do something analogous inside a transformer, the type of neural-network architecture behind many chatbots. Claude creates matrices of numbers designed to perform a particular computation. It is building another network, not making itself smarter or rewriting its own existing parameters.

## How repeatedly using one block solves a maze

<figure class="section-figure">
  <img src="/images/looped-wsp-claude-transformer-weights-section-02.svg" alt="Two example mazes: numbered shortest distances propagate from G and a gold route leads from S to G." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>A small worked maze demonstrates why repeating a known computation can recover a route — Jurvix diagram. - Jurvix illustration.</figcaption>
</figure>

A conventional neural network can apply a succession of different layers. Here the same block is reused. Each application takes a maze's current state and advances the search. Starting at the destination, distance information moves to reachable neighbouring cells. A route can be recovered once the search reaches the starting cell.

You can picture this as placing numbered markers in a corridor. The exit gets zero, an adjacent reachable square gets one, and the next reachable square gets two. Once a starting square has a marker, moving through lower numbers can lead you back to the exit. A blocked square never has to be crossed.

That explanation is simplified, but you can see the actual intermediate states in the researchers' [interactive maze demo](https://mbzuai-oryx.github.io/LoopedWSP/demo/maze.html). The changing state matters as much as the fixed network settings: the network does not need a different collection of weights for every position in the route.

## How well did the written transformer perform?

<figure class="section-figure">
  <img src="/images/looped-wsp-claude-transformer-weights-section-03.svg" alt="Comparison bars show 26% for Claude text, 100% for its specialized transformer, and 0% for training its architecture from random weights; reported 19,936 weights, 39 minutes and about $19 in tokens." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Reported Maze-Hard outcomes; the build time and cost do not cover all possible inference workloads — Jurvix chart, source: Looped WSP preprint. - Jurvix illustration.</figcaption>
</figure>

The authors report that Claude's direct textual answers solved 26% of the difficult mazes examined. Its specialist network, containing 19,936 weights, correctly solved all 1,000 Maze-Hard test examples. The authors recorded about 39 minutes and $19 in model-token charges to construct it. They obtained no correct test paths when using ordinary gradient-based training on the same initially random architecture in their reported experiment. These are specific experiment results, not a universal comparison between Claude and every trained model.

The full paper also reports success on separately constructed networks for eight other algorithmic benchmarks, including Sudoku and the Tower of Hanoi.

There is an important caveat behind the impressive larger-maze demonstration. The [paper's Appendix D](https://arxiv.org/html/2612.41432v1) describes a single 100,000-by-100,000 maze tested using extended position information, higher numerical precision and efficient computation that avoids updating every cell unnecessarily. It took 82 minutes, with 23.5 GiB of peak memory. This is a demonstration of generalisation under those conditions, not evidence that an ordinary laptop could solve ten billion maze cells instantly.

## What can developers and students take from it?

<figure class="section-figure">
  <img src="/images/looped-wsp-claude-transformer-weights-section-04.svg" alt="A maze is sent to classical graph search and a specialist looped network; compare the solutions and passes." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Students can compare a written network with conventional search on the same inputs — Jurvix study illustration. - Jurvix illustration.</figcaption>
</figure>

For a student learning AI, the published [repository](https://github.com/mbzuai-oryx/LoopedWSP) is unusually useful because it includes both the instructions supplied to the builder and the resulting networks. You can compare a route from a small maze against the answer from a familiar classical search program, then try a larger maze and compare how many passes are required.

One practical question is whether a known computation really needs a learned neural network at all. If the problem is simply finding the shortest route, ordinary graph-search software is often the natural starting point. A different question is whether a learned system could use a reliable specialist component for part of a larger task. That possibility deserves testing, not a promise of guaranteed reasoning.

The approach relies on a procedure being known in advance, and its implementations have input and precision limits. The authors themselves note that it is not a solution to general language modelling. They used one already-trained language model as their builder, and combining many specialist modules into one model remains unresolved. The December paper is a preprint, not confirmation by independent peer review.

The most interesting outcome is not the maze score by itself. It gives researchers a concrete network whose internal computation is specified in advance, allowing them to compare it with networks that had to discover a solution through training.

*Cover: AI-generated editorial illustration by Jurvix.*

Another reason precision matters in AI computation is explored in [NumericBridge's work on numerical differences](/news/numericbridge-gpu-npu-numerical-discrepancies/).

## Sources

- [Looped Weight-Space Programming preprint](https://arxiv.org/abs/2612.41432)
- [Full paper, including experimental conditions](https://arxiv.org/html/2612.41432v1)
- [Published code, weights and prompts](https://github.com/mbzuai-oryx/LoopedWSP)
- [Interactive maze demonstration](https://mbzuai-oryx.github.io/LoopedWSP/demo/maze.html)
