---
title: "Hadar, Orion and Altair: AI Agents Build Planning Algorithms That Beat Established Solvers"
date: "2026-12-31T09:09:03+05:30"
summary: "Three human-supervised AI development workflows produced complete planning systems in 76 to 123 active hours. Tests reveal major engineering gains, but also why verification remains essential."
category: "research"
tags: ["AI agents","Automated planning","Algorithm design","Software engineering","AI research"]
draft: false
image: "/images/ai-agents-build-planning-algorithms-cover.webp"
imageAlt: "Small robotic research assistants assemble three intricate mechanical puzzle routes on a workbench."
source: "https://arxiv.org/abs/2612.48240v1"
sourceName: "Automating Planning Research with AI Agents (arXiv preprint)"
---

Imagine a delivery company with several vehicles, warehouses, deadlines and packages. A system must choose not only what to do next but also how to reach the final goal without violating any constraints. For decades, researchers have designed specialized algorithms to solve such puzzles. A new study asks whether AI coding agents can engineer the planners themselves instead of simply suggesting routes.

Researchers Augusto B. Corrêa, André G. Pereira and Jendrik Seipp report in a [December 30 preprint](https://arxiv.org/abs/2612.48240v1) that they developed three complete C++ planners with commercial language-model agents. Hadar, Orion and Altair each surpassed established reference systems on the respective historical test collections. The unusual achievement is not a chatbot reasoning through an example; it is software that can independently search for valid plans, subject to machine-checkable constraints.

## Three different approaches to building a planner

Hadar handles hierarchical task networks (HTN), where broad tasks are broken into smaller actions while respecting their ordering requirements. A small team of up to three agents worked on the system, receiving expert suggestions when progress stalled. The measured development time was 101 active hours.

Orion handles cost-optimal classical planning. Its goal is to find a plan whose total action cost is as low as possible, rather than merely finding a solution. Up to 19 agents worked in coordinated research and implementation streams. A dedicated testing role deliberately searched for invalid behavior. Humans helped organize the workflow but did not supply specific algorithm ideas. The project took 76 active hours.

Altair emphasizes finding a feasible plan quickly. Its agent initially experimented with manageable local test sets. Researchers periodically ran larger evaluations elsewhere and returned summaries that highlighted failures, guiding improvements even when the agent could not run those evaluations locally. The project took 123 active hours.

<figure class="section-figure">
  <img src="/images/ai-agents-build-planning-algorithms-section-01.svg" alt="The three development workflows: Hadar, small team and expert suggestions, 101 active hours; Orion, parallel agent swarm, 76 hours; Altair, local iteration and external validation feedback, 123 hours." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix illustration of three distinct development arrangements based on Table 1. Active hours count short gaps between commits, not summed agent compute or person-hours.</figcaption>
</figure>

Active development time here is a particular measurement: the authors sum intervals between commits that are less than two hours apart. It does not represent the cost of every model invocation, the number of hours each participating agent spent, or the total elapsed calendar time. A swarm can perform substantial concurrent work during a single hour of development.

## How the resulting programs performed

The teams targeted five benchmark tracks using almost 9,000 distinct tasks, including hierarchical and classical planning collections. Each solver was evaluated under specified time and memory budgets. The authors also constructed a demanding reference called the virtual best, representing tasks solved by at least one competing configuration, rather than simply choosing one competitor.

Orion solved 2,071 of 2,858 classical optimal-planning problems, against 2,025 for the combined reference. Altair solved 5,044 of 5,106 agile tasks, approximately 98.8%, versus 4,347 solved by the combined reference. Hadar surpassed the union of competition entries in all three tested hierarchical tracks.

<figure class="section-figure">
  <img src="/images/ai-agents-build-planning-algorithms-section-02.svg" alt="Historical benchmark coverage: Orion 2071 of 2858 tasks versus virtual best 2025; Altair 5044 of 5106 versus virtual best 4347. Both pairs show percent of tasks solved on zero-based scales." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported coverage from the paper's Table 2, normalized by the number of tasks in each collection. The two settings have different time budgets and should not be compared as one leaderboard.</figcaption>
</figure>

These are not predictions of performance on every future planning problem. The developers iterated against historical public benchmarks, so entirely unseen competition domains will provide a more convincing generalization test. The three case studies also differ in models, human participation and task types. They do not establish that a large swarm is more efficient than a small team.

## Most of the achievement was engineering, not invention

The researchers examined 177 components in the finished software. They classified 128 as implementation of established techniques or supporting infrastructure. Another 43 adapted or combined existing ideas. Just six were judged novel following their literature review.

That balance matters. A well-designed planner needs efficient data representation, parsing, memory management, search strategies and reliable integration. Combining known techniques into a coherent program is valuable engineering, even when it does not produce a fundamentally new algorithm. The study gives evidence of improvements in that large and often expensive part of research.

## Why the verifier is the crucial ingredient

During development, each project introduced defects that could misleadingly improve its apparent score. For example, an algorithm could wrongly dismiss an apparently difficult problem as impossible, or a candidate route could satisfy a weaker internal check despite failing the real goal. The team used multiple independent-looking checks, replay and cross-comparisons to expose mistakes before final testing.

There are still important gaps: proving a new solution is cheapest, or proving that no solution exists, is harder to validate than replaying a valid sequence. Some checks also relied on software written by agents rather than independently audited human implementations.

For researchers and software teams, the practical lesson is to dedicate resources to the test system as deliberately as to the AI agent. These three planners are evidence that automated coding workflows can produce competitive search software. They are not evidence that human scrutiny, benchmark design or independent verification have become unnecessary.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Original research preprint](https://arxiv.org/abs/2612.48240v1)
- [Full paper, methodology and tables](https://arxiv.org/html/2612.48240v1)

