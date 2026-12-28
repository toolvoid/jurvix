---
title: "Ramulus: Can AI Agents Solve Long Research Problems?"
date: 2026-12-25T12:41:41+05:30
summary: "A new Ramulus preprint describes a team of AI agents reaching an exact geometry result and shows why persistent research memory and verification matter."
category: research
draft: false
image: /images/ramulus-ai-research-agents-cover-v2.webp
imageAlt: "Several abstract researcher nodes explore and verify a geometric problem."
---

A research team has published a preprint about an AI system called Ramulus. Instead of asking one AI chatbot to solve a hard problem from start to finish, Ramulus lets different agents work on parts of the same research question over time.

The authors report that the system produced two proofs of a mathematical result that researchers had struggled with for nearly forty years. However, another researcher independently posted a proof of the same result while this work was underway.

## What is Ramulus?

The [paper](https://arxiv.org/abs/2612.41435) by Guanlin Mo, Kangke Cheng and Hu Ding was submitted on December 24 at 18:57 UTC, which was just after midnight on December 25 in India.

A preprint is a research paper made available before the normal publication review process is finished. It can report an important result, but it is not the same as settled consensus or independent validation.

Ramulus is not a new foundation model you need to train. It is a way to organise several AI agents that use existing language models. An agent is an AI system that can work on a task and report the result.

Rather than leaving everything inside a single long conversation, the system keeps track of research progress in a tree of claims. A program outside the language model maintains that tree.

## How does its research memory work?

Think of a group project. If one person has worked on it for several days, a newcomer needs more than a copy of every discussion. They need to understand what the team knows, what has been tested and which question remains open.

Ramulus records such information in a structured research tree. Different agents propose directions, work on evidence or proofs, check findings and decide what should happen next. The external program tracks the status of claims.

If a line of reasoning fails, another agent can return to an earlier point and try a different direction. Results do not automatically become trusted. A later check is needed before a claim is treated as established.

> **Why does a claim tree help?** It lets a research system carry verified progress into a new session instead of relying on one very long conversation.

![A research question branches into routes; a checked claim advances while an unsuccessful route returns for review](/images/ramulus-ai-research-agents-claim-tree.svg)
*Diagram: Jurvix illustration of the concept, not an actual research-tree screenshot.*

## What mathematical problem did it study?

<figure class="section-figure">
  <img src="/images/ramulus-ai-research-agents-explainer-v2.svg" alt="Normalized length bars show a straight-line distance of one unit and the reported limiting worst-case Delaunay route of about 1.5935 units." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>This illustrates the numerical stretch factor reported by the authors, not a solved or reconstructed geometric instance. - Jurvix illustration.</figcaption>
</figure>

A Delaunay triangulation connects points into triangles using a particular geometric rule. Imagine a map made from points that are joined by straight edges.

The stretch factor tells us how much longer a shortest route through these edges can be compared with going straight between two points. For many years, the worst possible stretch factor for planar Delaunay triangulations had not been pinned down to an exact value.

The researchers report that Ramulus arrived at a value that rounds to **1.5934986** and produced two different proofs. Before this work, the authors say known bounds were approximately 1.5932 and 1.5949.

That means the result is around 59.35% longer than a straight-line distance in the limiting worst case, not an outcome that every random set of points reaches.

The [full preprint](https://arxiv.org/html/2612.41435v1) includes an important qualification: Yutong Ai had separately posted a proof of the same exact value while this work was in progress. Ramulus is interesting because it generated its own approaches, including a direct proof, not because it can claim sole credit for the discovery.

## Did people do any of the work?

Yes. The authors selected problem statements, accepted sources and research questions. They then checked the proofs and reported that numerical steps were verified using interval arithmetic, a way to calculate bounds while accounting for rounding errors.

In the two completed proof campaigns, the paper reports 73 agent tasks in one and 137 in the other. The authors used GPT-6.3 Astra in those campaigns with the Codex client. This is not something that happened in one short chat message.

The proof materials and verification programs are linked in the [project repository](https://github.com/MoGuanlin/Ramulus). The claims still require careful scrutiny by independent researchers.

## Does this mean AI can now do science independently?

Not yet. The authors acknowledge that one successfully closed long-standing problem cannot measure how often the system would solve other difficult research questions.

The results include posing research ideas and completing different pieces of research, but they do not demonstrate that Ramulus independently selected and solved the same entirely new problem from beginning to end without human input.

## How would a second researcher check the proof?

A decimal answer gives a reviewer a target. The harder part is showing why a shorter route cannot exist. For a proposed geometric example, a reviewer could first reconstruct the points from the project files and check which pairs the rules allow them to connect.

Next, calculate the shortest permitted route between the selected endpoints. Divide that length by the straight-line distance. A match with the reported number checks that example. Establishing an exact bound also needs an argument that covers every permitted case.

That distinction gives a practical use for the two proof campaigns. Compare which intermediate claims each uses. If both depend on the same helper program, a mistake in that program could survive both attempts. A reviewer can start by implementing that check separately.

Adding the two reported counts gives **210 agent tasks**. A task might cover a single intermediate step, so that sum tells us about the division of labour. Jurvix has not rerun the verification programs.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Ramulus arXiv submission, authors and timestamp](https://arxiv.org/abs/2612.41435)
- [Full paper, including comparison, human role and limitations](https://arxiv.org/html/2612.41435v1)
- [Source code, problem statements and verification materials](https://github.com/MoGuanlin/Ramulus)
