---
title: "StopHarm Can Cut AI Reasoning Tokens by Up to 38% in Tests"
date: "2027-01-02T09:16:00+05:30"
summary: "Researchers train a small predictor to stop AI reasoning early, saving 25–38% of generated tokens across three models with small average accuracy losses."
category: "research"
tags: ["AI reasoning", "Inference efficiency", "Early stopping", "Qwen3", "DeepSeek", "StopHarm"]
draft: false
image: "/images/stopharm-ai-reasoning-early-stopping-cover.webp"
imageAlt: "A detailed conceptual illustration of a reasoning signal dividing into a continuing route and an early-stop route."
source: "https://arxiv.org/abs/2612.50663"
sourceName: "Wang et al. (research preprint)"
---

An AI model may continue solving a problem long after it has enough information to answer it. Those extra tokens cost time and computing power. But stopping after a fixed number of words can also make it miss a solution that was almost within reach.

A [December 31 research preprint](https://arxiv.org/html/2612.50663v1) from researchers at Tsinghua University and New York University introduces StopHarm, a different approach to early stopping. In their tests on three open-weight reasoning models, the method saved an average of 25.4% to 38.3% of generated tokens compared with full reasoning, with average accuracy losses under one percentage point. The interesting part is what the method learns to predict, rather than its raw speed.

## When does stopping actually cause a worse answer?

<figure class="section-figure">
  <img src="/images/stopharm-ai-reasoning-early-stopping-section-01.svg" alt="A four-cell comparison of early answer correctness and full answer correctness identifies the wrong-then-correct combination as stop harm." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Only stopping a run that would otherwise reach a correct result removes a correct answer from the reference outcome. - Jurvix illustration.</figcaption>
</figure>

Imagine an AI doing a maths question. After several lines of work, the system could stop and produce a final answer. It could also continue reasoning until it finishes or reaches its normal output limit.

An early answer that is wrong is not automatically evidence that more computation would help. The longer attempt might also produce a wrong answer. Continuing a run that cannot solve the question wastes time without protecting accuracy.

There are four possible outcome pairs. The early answer and the full answer can both be correct, both wrong, or only one of them correct. StopHarm focuses specifically on errors where stopping changes a correct reference result into an incorrect one. The researchers call this event stop harm.

That definition makes the choice of reference important: full reasoning here means completing a fixed decoding procedure, not finding an absolutely perfect answer. An early stop can occasionally outperform that reference when extra reasoning leads the model astray.

## How StopHarm learns when to end a reasoning run

<figure class="section-figure">
  <img src="/images/stopharm-ai-reasoning-early-stopping-section-02.svg" alt="A training diagram compares an early answer and a full answer, grades the pair, trains a predictor and checks a threshold at runtime." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The method uses paired outcomes in preparation, not competing full answers for every live request. - Jurvix illustration.</figcaption>
</figure>

Training begins by generating complete reasoning trajectories. At intermediate points, the researchers collect the answer the model would give if asked to stop. They grade this answer against the corresponding full result. The pairs become examples for a lightweight predictor.

At runtime, this predictor reads the model's internal numerical representations, often called hidden states. It estimates the risk that ending reasoning at that point will throw away a correct outcome. Once the score stays below a selected threshold, the system switches to its final-answer procedure. Otherwise, it lets the original generation continue.

The underlying language model remains frozen; this is an additional decision layer rather than a replacement model. And because the paired answers were obtained during training, live prediction does not require generating a full second answer simply to decide whether to stop.

The study uses 1,400 training problems and 700 independent calibration problems from the MATH training split. Calibration helps choose an operating threshold by examining the actual behaviour of the complete stopping policy, rather than trusting each individual prediction score.

## What changed in the reasoning tests?

<figure class="section-figure">
  <img src="/images/stopharm-ai-reasoning-early-stopping-section-03.svg" alt="Bars show average reported generated-token savings of 25.38% for Qwen3-4B, 38.33% for DeepSeek-R1 Distill Qwen 7B, and 26.71% for Qwen3-14B." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Average over five equally weighted benchmarks versus the matched full generation. The percentages are token savings, not accuracy improvements. - Jurvix illustration.</figcaption>
</figure>

The authors compared Qwen3-4B, DeepSeek-R1-Distill-Qwen-7B and Qwen3-14B using five maths and science benchmarks. These included MATH500, GSM8K, AIME 2024, AIME 2025 and GPQA Diamond. Each comparison uses the same grader and reference generation within a model.

| Model | Average generated-token saving | Full reasoning accuracy | StopHarm accuracy |
| --- | ---: | ---: | ---: |
| Qwen3-4B | 25.38% | 71.2% | 70.9% |
| DeepSeek-R1-Distill-Qwen-7B | 38.33% | 62.5% | 62.2% |
| Qwen3-14B | 26.71% | 75.7% | 74.9% |

The paper's unrounded average accuracy changes range from losses of 0.27 to 0.73 percentage points. These overall averages hide meaningful differences across tasks. For example, the Qwen3-14B GSM8K test preserves 95.5% accuracy with 47.33% fewer tokens, compared with 26.93% saved by the LearnStop baseline at that accuracy. On competition maths questions, the savings can be considerably smaller.

Suppose a comparable workload normally generates 100 million output tokens, and a stopping policy reproduces the DeepSeek benchmark's 38.33% reduction. It would generate about 61.7 million output tokens instead, a saving of 38.3 million. That is a hypothetical workload calculation, not a measured financial saving; input tokens, hardware costs and the mix of prompts would change the economics.

In selected single-request latency experiments the researchers report 1.71–1.77 times speedups. The latency test uses trajectory replay under single-request execution rather than a typical mixed production workload.

## Why the accuracy guarantee is not a promise for every AI task

<figure class="section-figure">
  <img src="/images/stopharm-ai-reasoning-early-stopping-section-04.svg" alt="A calibration group leads to a risk threshold, then matched requests receive a statistical guarantee; a changed workload leads to recertification." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The guarantee depends on independent samples from the same distribution and the fixed reference protocol. - Jurvix illustration.</figcaption>
</figure>

The paper uses statistical certification to bound the chance of losing a correct answer. In its default setup the risk budget is 5%, with a 95% confidence level. If the threshold meets the certification test, the result limits average additional error relative to the reference under the assumed sampling conditions. It does not promise a correct answer on each request.

The formal same-distribution guarantee applies directly to MATH500 in the experiments; the remaining four benchmarks test transfer of the policy without new calibration data. A system deployed on a different workload or with different decoding settings may need separate calibration and evaluation. The researchers also note that preparing the predictor requires access to intermediate model states and paired generations, which complicates using it with a closed API.

The practical takeaway for AI serving is that a shorter reasoning trace should be evaluated by what it loses, not just by how many words it cuts. StopHarm is a promising preprint, not a verified speed setting for all models or computers. Its small accuracy losses, paired with the output savings, justify broader tests on realistic prompt mixes before treating it as a general production optimization.

## Sources

- [StopHarm research paper, December 31, 2026](https://arxiv.org/abs/2612.50663)
- [Full paper and experimental tables](https://arxiv.org/html/2612.50663v1)
