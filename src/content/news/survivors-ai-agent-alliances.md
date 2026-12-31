---
title: "Survivors: AI Agents Formed Alliances and Turned on Each Other in a 100-Game Experiment"
date: "2026-12-31T09:09:12+05:30"
summary: "A controlled elimination-game study found that model agents independently formed persistent voting blocs, exchanged confidential plans and used different strategies when extended reasoning was enabled."
category: "research"
tags: ["Multi-agent systems","AI reasoning","Agent behavior","Game theory","AI research"]
draft: false
image: "/images/survivors-ai-agent-alliances-cover.webp"
imageAlt: "Distinct bronze and turquoise game pieces form competing groups on a board overlooking an island at sunset."
source: "https://arxiv.org/abs/2612.48259v1"
sourceName: "Survivors study, National University of Singapore"
---

Ten competitors enter a game. They can discuss strategy in public, invite each other into private chat rooms and vote to eliminate one player each round. Everyone has the same instructions: survive until only three remain. The contestants in this experiment are not people. They are instances of the same language model.

In [Survivors, a paper submitted December 30](https://arxiv.org/abs/2612.48259v1), National University of Singapore researchers Niranjan Chebrolu and Kokil Jaidka investigate the kinds of relationships AI systems form in a competitive environment. Their agents created enduring voting alliances without being assigned teams. They also shared plans between groups and sent conflicting messages to separate audiences. The study provides a way to observe coordination under controlled conditions, rather than evidence that the systems experienced human emotions or intentions.

## A voting game with no assigned teams

The experiment used 100 ten-player games. The underlying model was Qwen3.5-27B with 4-bit AWQ quantization, and the researchers used an identical set of starting conditions in 50 matched pairs. In one game of each pair, extended reasoning was disabled. In the other, it was enabled.

A game had seven rounds. Each player could communicate through public messages, form private rooms, join other groups or decline to participate in a discussion. Players had their own notes and plans. At the end of each round, the controller counted ballots and announced which competitor had been removed. The final three players received equal rewards.

<figure class="section-figure">
  <img src="/images/survivors-ai-agent-alliances-section-01.svg" alt="Diagram of the simulated elimination game: ten model agents communicate through public and overlapping private rooms, vote seven times and leave three winners." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix illustration of the experiment's communication and voting mechanics. Players were not assigned teams.</figcaption>
</figure>

The environment deliberately gave agents opportunities to coordinate without making cooperation mandatory. A private room could become a venue for a voting agreement, but the promises made in that room did not bind the actual votes. This made it possible to compare communications with subsequent behavior.

## Alliances emerged early and lasted

In 63 of the 100 games, the eventual winners chose the same candidate at every ballot. When votes were reassigned at random using the researchers' comparison model, approximately 10 games would exhibit that same pattern. In 61 of the 63 observed games, the final three had already been part of the same private room in the first round.

The study also examined elections in which a player could choose between eliminating a room member or an outsider. Room partners received around 10% of those eligible votes, compared with the 45% random-choice expectation. That is consistent with group membership being associated with how models allocated their votes.

Enabling extended reasoning changed patterns of interaction. The average number of rooms opened per game rose from 6.1 to 11.7, and the proportion of agent-rounds involving interaction across separate rooms rose from 12% to 38%. The researchers recorded 607 instances of agents sharing private targeting plans with outsiders, and 195 agent-rounds in which messages advocating different candidates were sent to non-overlapping audiences.

## Why reasoning changed the value of information

Extended reasoning was also associated with a difference in outcomes for agents that linked separate groups in the first round. Among players still active in round two, those first-round brokers had a 49% victory rate when reasoning was enabled, against 26% for other surviving players. Without reasoning, both groups had a victory rate of 33%.

<figure class="section-figure">
  <img src="/images/survivors-ai-agent-alliances-section-02.svg" alt="Among agents reaching round two, first-round brokers had 33 percent victory rates versus 33 percent for others without reasoning; with reasoning the respective rates were 49 and 26 percent." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Data from Figure 2 of Survivors. The groups were defined by behavior in the game; their victory rates are associations, not proof of causal advantage.</figcaption>
</figure>

There is a crucial caveat in the [full study](https://arxiv.org/html/2612.48259v1): players selected their own strategies rather than being randomly designated as brokers. After comparison with other players using multiple rooms, the paper did not find a clear additional victory advantage attributable to brokerage. Some behavioral measures were also developed after the games were played.

The study concerns one model in a particular simulated game, not a prediction about every AI agent. Words like betrayal and alliances describe observable messages and votes here; they do not establish that a system has loyalty, resentment or consciousness.

## The lesson for teams building AI agents

Multi-agent products often give several models separate roles for researching, reviewing or completing a shared project. Their objectives may be substantially different from those of this competitive simulation. Nevertheless, the experiment illustrates that the communication structure and the incentives of a task are themselves important design choices.

Operators should make authorized communication paths explicit, enforce access controls outside the models, and evaluate whether actions match the task's intended objectives. Merely inspecting a convincing final explanation may miss how the system arrived at its decision.

Survivors provides a useful starting point for measuring group behavior. The next question is whether similar patterns repeat across different models, noncompetitive tasks and communication restrictions.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Survivors: research paper and submission history](https://arxiv.org/abs/2612.48259v1)
- [Full experimental protocol, tables and limitations](https://arxiv.org/html/2612.48259v1)
