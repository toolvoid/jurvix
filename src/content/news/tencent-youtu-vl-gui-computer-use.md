---
title: "Tencent's Youtu-VL-GUI Operates PCs Through Screenshots, Mouse Clicks and Keystrokes"
date: "2027-01-01T13:37:48+05:30"
summary: "Tencent's research agent works across Windows, macOS and Ubuntu without shell access in its GUI-only tests, achieving competitive scores with 35B total and 3B active parameters."
category: "research"
tags: ["Tencent","Computer-use agents","GUI automation","Multimodal AI","Desktop AI"]
draft: false
image: "/images/tencent-youtu-vl-gui-computer-use-cover.webp"
imageAlt: "Three graphical computer desktops, a keyboard and a luminous pointer surround an abstract AI agent."
source: "https://arxiv.org/abs/2612.48633"
sourceName: "Youtu-VL-GUI research paper"
---

Imagine asking an AI assistant to edit a document, move a shape in a presentation or change a setting in a desktop application. Rather than asking you to copy information repeatedly or relying on a special integration for that program, the assistant observes the interface and operates it through the same controls you normally use.

Tencent's Youtu-VL-GUI research team is investigating that approach. Its [paper, initially submitted December 30 and updated December 31](https://arxiv.org/abs/2612.48633), describes a vision-language agent that uses screenshots and mouse-and-keyboard actions to operate Windows, macOS and Ubuntu. Its reported results suggest that a relatively compact model can perform a substantial portion of desktop benchmark tasks without command-line access. The research does not mean a finished personal-computer assistant is available to download yet.

## The AI sees your screen instead of calling an app's API

<figure class="section-figure">
  <img src="/images/tencent-youtu-vl-gui-computer-use-section-01.svg" alt="A desktop instruction reaches a vision-language model, which observes a screenshot and issues a pointer or keyboard action. The resulting screen is observed again." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix illustration of the screenshot-based control loop. This is a conceptual example, not the project's interface.</figcaption>
</figure>

An agent that works through a command line can take advantage of scripts, structured files and program outputs. A graphical-interface agent takes a different route: it reads the visible screen, decides which action to take, then observes how the interface changes. The research harness sends those actions to the desktop and maintains the interaction history.

That distinction matters for programs built around menus, buttons and visual controls rather than developer interfaces. A specialized document editor or design package might not expose an API for every operation a person needs. Mouse and keyboard controls could provide a shared way for an agent to interact across different applications.

The [official repository](https://github.com/TencentCloudADP/youtu-vl) describes the research model working with a separate execution component named Freedive. A spreadsheet edit may require selecting a cell, typing and confirming the new value. When the interface changes unexpectedly, the agent can request another screenshot to determine what is currently selected. The graphical approach can also make actions observable on a shared screen, though observation alone does not guarantee that the user can prevent mistakes before they happen.

## How a 35-billion-parameter agent learns desktop workflows

<figure class="section-figure">
  <img src="/images/tencent-youtu-vl-gui-computer-use-section-02.svg" alt="Training cycle shows verified desktop tasks, demonstrations with corrected steps retained as context, supervised learning and reinforcement learning with individual subgoal credit." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual schematic based on the training pipeline in the full Youtu-VL-GUI paper.</figcaption>
</figure>

The model has 35 billion parameters in total, with 3 billion active for each output token, according to the [December 31 full paper](https://arxiv.org/pdf/2612.48633v2). The active count describes the fraction involved in a token's computation, not the amount of memory required to store the model. It cannot be interpreted as a conventional three-billion-parameter model suitable for any laptop.

The training method emphasizes examples whose outcomes can be checked. The team creates reproducible starting states and evaluates whether the resulting application state satisfies the instruction. During supervised learning, selected successful or corrective actions contribute to training; an earlier mistake may remain in the input history so the model can learn how to recover from it.

Reinforcement learning then uses real desktop environments and individually scored requirements within longer tasks. For training purposes, checking the outcome programmatically does not contradict GUI-only operation at evaluation time: the environment can inspect the result while the acting policy itself uses screenshots and input controls. Partial progress is particularly useful on complex workflows where an agent may complete several independent requirements before failing another.

## The four headline results and what they actually measure

<figure class="section-figure">
  <img src="/images/tencent-youtu-vl-gui-computer-use-section-03.svg" alt="Youtu-VL-GUI scores: 75.0 percent MacAgentBench, 89.6 percent MacArena, 67.5 percent Windows Agent Arena, and 56.1 partial-credit points OSWorld 2.1." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Author-reported GUI-only results in the December 31 paper; OSWorld 2.1 uses partial credit, unlike the three displayed pass rates.</figcaption>
</figure>

Tencent reports 75.0% on MacAgentBench, comprising 676 instances of 169 distinct task IDs, and 89.6% on the 48 native MacArena tasks. Those are the highest scores among the open-source models in its comparisons for those two macOS benchmarks.

The same policy reaches 67.5% on 154 Windows Agent Arena tasks, under the paper's criterion that a score rounded to two decimals must reach 0.90 for success. On Ubuntu, its 56.1 score on OSWorld 2.1 represents average partial credit across 108 longer workflows, not completion of 56.1% of whole tasks. In the GUI-only open-model comparison, this is the highest reported OSWorld 2.1 score; it reaches at least half credit on 65 workflows.

These results require context. The repository says training included trajectories from MacAgentBench, OSWorld-Verified and OSWorld 2.1. The extent to which performance generalizes to unseen applications and tasks needs further testing. Baseline results also come from a mix of author measurements, developer reports and other evaluations; prompt settings and step budgets can differ. Jurvix has not independently reproduced the tests. The research points to competitive capability under a particular protocol, not superiority across every task or model.

## Can you install it on your own PC yet?

<figure class="section-figure">
  <img src="/images/tencent-youtu-vl-gui-computer-use-section-04.svg" alt="A three-step release timeline shows the paper and project demonstrations available, the GUI model scheduled for future release, and Freedive code planned in stages." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Release status as stated on Tencent's official repository at the time of writing; no date is promised.</figcaption>
</figure>

The public repository describes the new research and demonstrations, but its release section says the team plans to publish Youtu-VL-GUI's model first and Freedive's code in stages afterward. Older downloadable Youtu-VL vision-language variants in the same repository are not the new 35B desktop agent.

There are practical challenges even when those artifacts arrive. Long workflows are expensive in interaction time: the authors report a median 148.5 attempted turns on OSWorld 2.1. A wrong click, unexpected dialog or changing interface can delay a task or damage work if appropriate boundaries and recovery mechanisms are missing.

The prospect of assistants that can use existing software without a custom integration for every feature is exciting. For personal or business applications, though, independent evaluation, sensible permissions, opportunities to interrupt the agent and backups for consequential edits will be essential. The research is a step toward that capability, rather than a promise that a compact AI can already handle every job on someone's desktop.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Youtu-VL-GUI: submission history and abstract](https://arxiv.org/abs/2612.48633)
- [Full revised research paper and evaluation protocol](https://arxiv.org/pdf/2612.48633v2)
- [Official project repository, benchmarks and release plans](https://github.com/TencentCloudADP/youtu-vl)
- [Official project page](https://tencentcloudadp.github.io/youtu-vl/)
