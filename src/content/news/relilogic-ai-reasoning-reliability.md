---
title: "ReliLogic Tests Whether AI's Correct Answers Survive Changes in Wording and Logic"
date: "2027-01-01T20:00:00+05:30"
summary: "ReliLogic compares equivalent logical problems and controlled edits across 74 AI configurations, exposing reliability gaps that aggregate accuracy can hide."
category: "research"
tags: ["AI benchmarks","Logical reasoning","Reliability","Model evaluation","Large language models"]
draft: false
image: "/images/relilogic-ai-reasoning-reliability-cover.webp"
imageAlt: "Four branching logical paths converge toward an answer while a contrasting path reaches a different conclusion."
source: "https://arxiv.org/abs/2612.50908"
sourceName: "Li et al.: More Than Meets the Eye (ReliLogic arXiv preprint)"
---

A model that scores 91% on a reasoning benchmark can still change its answer when the same problem is expressed differently. That is the problem a new evaluation called ReliLogic attempts to measure.

The [December 31 preprint](https://arxiv.org/abs/2612.50908) compares 74 language-model configurations using questions with verifiable logical answers. Rather than treating a correct prediction as the whole story, the authors look at whether those predictions survive equivalent rewrites, react appropriately to changed evidence, and stay consistent across repeated runs.

These behaviors are useful in evaluating AI tools that review requirements, interpret business rules or check whether a conclusion follows from a set of facts.

## Four ways to express the same problem

<figure class="section-figure">
  <img src="/images/relilogic-ai-reasoning-reliability-section-01.svg" alt="A fictional rule and fact are depicted as natural language, abstract symbols, executable code and code-like data. Four versions must return the same logically correct judgment." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix illustrative example of the four formats. The test’s code format uses a solver-based representation, unlike the simplified notation shown.</figcaption>
</figure>

Imagine a rule that says whenever a sensor detects heat, an alarm sounds. The sensor detects heat. The conclusion that the alarm sounds is entailed, meaning it necessarily follows from the stated premises. No outside information is needed.

ReliLogic uses formal propositional logic, where statements can take true or false values and a conclusion follows from explicit rules. Its Representation Set renders each problem in four forms: an ordinary-language description, a symbolic version that removes identifying words, an executable solver-style representation, and a Python-like representation that keeps the formulas but omits the solving wrapper.

The dataset contains 4,200 underlying problems and four versions of each, giving 16,800 evaluation cases. Half of the underlying problems have entailed conclusions. The other half do not, split into 1,050 changed-literal and 1,050 missing-premise variants. This balance helps expose a model that simply prefers answering yes.

The authors compute overall accuracy, ALL-4 (the fraction of problems answered correctly in every form), and representation disagreement (the fraction whose predicted labels differ among forms). The difference matters: a model can agree with itself yet be wrong every time.

## How 91% can conceal inconsistent judgments

<figure class="section-figure">
  <img src="/images/relilogic-ai-reasoning-reliability-section-02.svg" alt="Selected model scores compare overall accuracy and ALL-4: Qwen3-30B-A3B Thinking 91.01 and 68.69 percent, Llama 3.1 8B Instruct 58.36 and 14.21 percent, Gemma 4 31B IT 57.45 and 49.88 percent." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix chart from the paper’s Table 2; overall accuracy scores individual cases, whereas ALL-4 scores complete four-format groups.</figcaption>
</figure>

In the study, Qwen3-30B-A3B Thinking reached 91.01% overall accuracy but only 68.69% ALL-4. That is a gap of 22.32 percentage points between the two measures. It produced different predictions across formats for 31.31% of underlying problems.

A contrasting pair shows why two similar overall scores can imply very different reliability. Llama-3.1-8B-Instruct achieved 58.36% overall and 14.21% ALL-4; Gemma-4-31B-IT achieved 57.45% overall and 49.88% ALL-4. Gemma's disagreement rate was much lower, but that alone does not establish better reasoning. Its behavior in the intervention experiment shows a tendency to keep predicting entailment even after critical evidence changes.

Some tested systems did perform extremely well here. The GPT-5 and Qwen3.5-397B-A17B configurations reached 99.97% and 99.98% overall respectively, with both above 99.8% ALL-4. The finding is not that all models fail, but that aggregate accuracy hides differences that deserve examination.

## When an answer should change, and when it should not

<figure class="section-figure">
  <img src="/images/relilogic-ai-reasoning-reliability-section-03.svg" alt="Two fictional interventions: reordering unchanged facts should preserve the verdict; removing the necessary heat premise should change it. Gemma 4 31B IT has 97.35 percent specificity but 8.61 percent sensitivity." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix explanatory scenario and reported conditional intervention metrics from Table 2. Scores only include variants whose base problem was solved correctly.</figcaption>
</figure>

Return to the alarm example. Renaming the sensor or shuffling the premises should not alter the answer. But removing the fact that heat was detected leaves the alarm conclusion unsupported. A reliable reasoning model needs to distinguish between those two kinds of change.

The separate Intervention Set contains 400 base problems, 765 changes that alter the correct label and 1,200 modifications that retain it. The authors verify the new labels and evaluate the variants only when the corresponding base problem was originally answered correctly.

Sensitivity is the share of eligible logic-changing instances answered correctly, while specificity measures correct answers on eligible changes that preserve the conclusion. DeepSeek-R1-0528 achieved 53.49% sensitivity and 91.57% specificity. Gemma-4-31B-IT achieved 8.61% sensitivity despite 97.35% specificity. A model may seem unusually stable because it defaults to the same answer rather than because it understands which details matter.

## A stable leaderboard score is not the same as a stable answer

<figure class="section-figure">
  <img src="/images/relilogic-ai-reasoning-reliability-section-04.svg" alt="Fictional two-run comparison: both score 8 of 10, but mistakes occur on different items. The study reports item disagreement ranging from 0.93 to 22.89 percent across eight configurations over three runs." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative ten-item calculation, not experiment data. Reported score stability and item disagreement appear in Section 4.4 of the preprint.</figcaption>
</figure>

The authors repeated the evaluation three times for eight configurations. Aggregate scores varied little, with standard deviation at most 0.34 percentage points. Yet the fraction of individual problems receiving different predictions between runs ranged from 0.93% to 22.89%.

Consider a fictional ten-question test. On day one, a system misses questions 2 and 7. The next day, it misses 4 and 9. Both results have 80% accuracy, but four of ten answers differ. The example illustrates why a stable overall score does not tell you whether an individual result is dependable.

For developers evaluating a rule-checking assistant, a useful additional test is to hold the meaning fixed while changing notation or order, then deliberately remove necessary evidence. Keep a record of which individual predictions change. ReliLogic provides a controlled way to investigate that distinction, but its preprint evaluates formal entailment with a deterministic answer parser, not the full range of real-world decisions. Unparseable outputs count as incorrect; the tests assess observable answers rather than directly establishing how a model reasoned.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Li et al.: More Than Meets the Eye (ReliLogic arXiv preprint)](https://arxiv.org/abs/2612.50908)
- [Complete preprint including methodology, results and appendix](https://arxiv.org/html/2612.50908v1)

