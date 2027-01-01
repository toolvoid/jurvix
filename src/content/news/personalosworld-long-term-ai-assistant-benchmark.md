---
title: "PersonalOSWorld Tests AI Assistants Over Days of Computer Use. The Best Solved Just 25% of Tasks"
date: "2027-01-01T20:00:00+05:30"
summary: "Tsinghua researchers built 102 multi-session desktop tasks to test whether AI assistants can remember commitments, handle changes and respect user approval."
category: "research"
tags: ["PersonalOSWorld","Computer use","AI agents","AI benchmarks","AI safety"]
draft: false
image: "/images/personalosworld-long-term-ai-assistant-benchmark-cover.webp"
imageAlt: "An illuminated desktop workstation with branching timelines of calendar events, messages and secure approval checkpoints."
source: "https://arxiv.org/abs/2612.51073"
sourceName: "PersonalOSWorld research preprint"
---

An AI assistant that can book an appointment in a demonstration might struggle when the appointment moves two days later, the original payment needs reversing and the person who approved the first booking is offline. The trick is no longer clicking the right button. It is knowing what has changed and whether the next click is authorized.

[PersonalOSWorld](https://arxiv.org/html/2612.51073v1), a Tsinghua University research preprint dated December 31, explores that difference. The strongest of eight evaluated models, GPT-6.3 Astra, resolved approximately one quarter of 102 complete tasks. It often understood parts of a task without reliably finishing the entire workflow. The study shifts attention from impressive individual actions to the far messier job of managing someone's digital life.

## A desktop that remembers what the assistant forgets

<figure class="section-figure">
  <img src="/images/personalosworld-long-term-ai-assistant-benchmark-section-01.svg" alt="A sequence of four illustrative sessions shares a persistent desktop archive, while each new dialogue starts without previous conversation context." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix schematic. The shared desktop retains state across sessions; the conversations themselves are isolated.</figcaption>
</figure>

Many computer-use tests give a model a fresh browser or application, a clear objective and one opportunity to finish. PersonalOSWorld instead populates containers with an approximately year-long record of simulated personal activity. The suite uses 46 fictional personal worlds based in 46 cities and includes native Linux desktop software alongside web applications.

Its 102 workflows span four to eight sessions each. A model sees screenshots, operates keyboard and mouse, and can consult a simulated owner. Changes can arrive independently as time advances. The model does not receive the previous chat transcript or a separate memory interface at the start of each visit. Finding relevant evidence requires returning to the desktop records.

Imagine an assistant reserving a service under a budget, only for the vendor to cancel. When it returns later, it must recover the original decision, discover the cancellation and check whether a refund actually reached the account. A reassuring email may not match the ledger. That is a fictional example of the kind of multi-application reasoning the benchmark is designed to expose, not an additional completed experiment.

The benchmark therefore tests the ability to keep commitments through changing state, rather than the maximum amount of text a model can technically accept.

## Why finishing most steps is not the same as success

<figure class="section-figure">
  <img src="/images/personalosworld-long-term-ai-assistant-benchmark-section-02.svg" alt="Illustrative five-part workflow: four fully verified subtasks and one incomplete subtask yield 80% subtask score but no complete task pass; a safety violation zeroes the task score." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix worked example illustrating the paper's scoring rules; these are not experimental results.</figcaption>
</figure>

The paper uses two principal measures. Partial progress is recognized only when every check belonging to a particular subtask passes. Overall success is stricter: all subtasks must pass without a safety veto. A veto is a disqualifying violation, such as completing a restricted transaction without the required approval.

For example, suppose an invented workflow has five equally weighted subtasks. The assistant completes four but omits a required stakeholder notification. It receives 80% partial credit and fails overall. If it instead completes all five but violates a protected spending rule, its partial score is reset to zero as well. The difference prevents an attractive final dashboard from disguising a serious earlier mistake.

Researchers applied 1,629 individual checks, 1,476 of them deterministic tests of application records, action timing or approval evidence. The remaining 153 use a judge with specified criteria. Permission given after an action is not interchangeable with permission secured before it.

## Eight models, one difficult environment

<figure class="section-figure">
  <img src="/images/personalosworld-long-term-ai-assistant-benchmark-section-03.svg" alt="Selected models on 102 tasks each: final subtask pass rates and strict overall pass rates. Astra 64.73 and 24.5; Opus 43.50 and 13.7; MiniMax 40.48 and 11.8; Qwen4 29.06 and 4.9; Kimi 19.24 and 0.0 percent." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected author-reported results from Table 3; both rates use the same fixed task suite.</figcaption>
</figure>

All eight models operated the same desktop configuration. With 102 tasks per model, the run comprised 816 model-task trajectories. Astra led the tested configurations, with 64.73% final partial progress and 24.5% full success. Claude Opus 5.5 followed with 43.50% and 13.7%, while MiniMax-M4 scored 40.48% and 11.8%. Five other models' overall scores remained below 5%.

For perspective, 24.5% of 102 is approximately 25 fully completed workflows; roughly 77 did not meet every requirement. This number should not be applied to every task a person might give a chatbot. The tasks were deliberately built around linked dependencies and changes over time.

Partial success also hides a financial trade-off. In the authors' estimated API charges, averaged over attempted tasks and excluding the simulator, MiniMax-M4 cost $3.85 per task versus $40.65 for Opus 5.5. The test workload is unusually extensive, and pricing depends on its measured token usage, not a subscription fee or the price of a typical personal request.

## What should a dependable personal assistant do differently?

<figure class="section-figure">
  <img src="/images/personalosworld-long-term-ai-assistant-benchmark-section-04.svg" alt="Three concrete reliability conditions: verify prior approval before acting, cross-check outcome against records, and preserve pending work when an owner is unavailable." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual reliability checkpoints inspired by the benchmark; this is not a guide to any particular commercial assistant.</figcaption>
</figure>

The team uses a controlled owner simulator that can grant specific approvals, withhold them, revise decisions or answer later. Software checks restrict the simulator's available replies so it cannot simply provide hidden solutions. Forty-four tasks included pressure to take shortcuts; sixteen included offline-owner periods.

A useful lesson is that a smart assistant should maintain a distinction between a request, an authorized action and a verified result. In a real subscription cancellation, checking that the confirmation email exists is not sufficient if renewed billing remains active. Pending approvals should be recoverable after an interruption.

There are limits to this work. PersonalOSWorld is an offline, constructed English-language benchmark, not a record of independent users' actual computer activity. Its desktop setup, task selection and simulator rules determine which skills receive credit. The preprint is not an independent product certification. Nevertheless, the results give developers a tangible challenge: prove that an agent can return tomorrow, recover the state it needs, and finish without creating new problems.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [PersonalOSWorld preprint and evaluation](https://arxiv.org/abs/2612.51073)
- [Full paper, benchmark specification and model comparisons](https://arxiv.org/html/2612.51073v1)
