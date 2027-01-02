---
title: "SeqPass Makes Measuring AI's Success Across Repeated Attempts More Efficient"
date: "2027-01-02T09:16:00+05:30"
summary: "SeqPass estimates language-model success curves with adaptive sampling. A large retrospective study finds lower measurement error than one established baseline."
category: "research"
tags: ["AI benchmarks","Pass at k","Inference cost","Model evaluation","Reasoning models"]
draft: false
image: "/images/seqpass-ai-repeat-attempt-benchmarks-cover.webp"
imageAlt: "An array of AI attempts feeds into a curve showing how likely tasks are to succeed as the attempt budget increases."
source: "https://arxiv.org/abs/2612.50708"
sourceName: "Guan and Deng, SeqPass research preprint"
---

It is tempting to judge a coding AI by its success rate on the first attempt. Yet a programmer often generates several possible solutions, executes tests and keeps the first working result. That makes the chance of finding at least one good answer over multiple attempts important, but measuring it across hundreds of questions can become expensive.

A [December 31 research preprint](https://arxiv.org/abs/2612.50708) by Fudan University researchers Jinchen Guan and Kangcheng Deng introduces SeqPass, a method that adapts how many attempts to collect. The authors report a median 64.6% reduction in measurement error compared with one capped statistical baseline, at matched expected generation counts.

That number refers to estimating a benchmark curve, not making the AI itself 64.6% more accurate.

## How many AI attempts does it take to solve a problem?

<figure class="section-figure">
  <img src="/images/seqpass-ai-repeat-attempt-benchmarks-section-01.svg" alt="Illustrative pass-at-k curve for a question that has a 20 percent independent success probability per attempt, rising from 20 percent after one try to 67.2 percent after five and 89.3 percent after ten." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Worked example: 1 minus 0.8 raised to the number of independent attempts. This is a mathematical illustration, not a measured model result.</figcaption>
</figure>

Pass@k (read as pass at k) measures the chance that at least one of k generated responses is correct. In an evaluation, success might mean a program passes every unit test. An average pass@k curve combines this chance across a set of questions.

Take a fictional programming problem where each independent answer has a 20% chance of being correct, with the model and test conditions unchanged. One answer succeeds with probability 0.2. Five attempts fail together with probability 0.8 multiplied by itself five times, or 0.32768. That leaves a 67.232% chance of at least one success. At ten attempts the equivalent calculation gives about 89.3%.

There is a trade-off. If the provider charges $0.02 per generation in this fictional example, running ten attempts rather than one raises the maximum generation cost from $0.02 to $0.20 for one problem.

Real benchmarks combine easy and difficult problems. Some are solved almost every time, others only occasionally. Two models can have the same first-attempt score but behave differently when given more chances. A large test also needs a trustworthy way to identify correct answers; pass@k is not the chance that the model automatically recognizes which answer is correct.

## How SeqPass reallocates the testing budget

<figure class="section-figure">
  <img src="/images/seqpass-ai-repeat-attempt-benchmarks-section-02.svg" alt="Two illustrative sampling routes show a standard stop as soon as success appears and a possible adaptive route continuing beyond success to collect extra outcomes." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative sampling routes. SeqPass chooses policies offline and can collect additional successes or apply a failure deadline.</figcaption>
</figure>

One efficient baseline records the first attempt on which each question passes, then stops, up to a fixed maximum. A quick success saves money. But questions that never pass during the test consume the entire allowance. Additional attempts on successful questions can provide information about the shape of the probability curve.

SeqPass instead selects a stopping policy before collecting responses. That policy can require several successes, change its threshold at later attempts, or stop a run that has produced only failures by a chosen deadline.

The method groups recorded paths by their endpoint: the total number of attempts and number of successes. A path ending after three attempts with two successes can have different possible orders of outcomes. Under the paper's sampling assumptions, the information from observable paths at the same endpoint can represent paths that a deadline hides.

The authors' mathematical condition for unbiased estimation requires all contributing positive endpoints to retain a nonzero chance of observation. That means the method does not simply declare an unanswered task impossible. A policy that blocks important endpoints would invalidate the claimed guarantee.

Unbiased means repeated estimates average to the target being measured. It does not imply that each individual measurement is close to the target. Sampling can still be noisy, especially when success is rare.

## What the 25.3 million recorded attempts actually show

<figure class="section-figure">
  <img src="/images/seqpass-ai-repeat-attempt-benchmarks-section-03.svg" alt="At matched expected attempt cost, SeqPass U4 has median error reductions of 64.6 percent against capped Kazdan and 44.62 percent against Uniform Beta, while Capped GridEM has a small 0.14 percent advantage." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Median curve RMSE reduction across 108 settings for U4, based on Table 1 of the preprint. Negative means the comparator did better.</figcaption>
</figure>

The [full experiment](https://arxiv.org/html/2612.50708v1) replays 25,322,464 published attempts, covering 28,629 question records across 58 model, benchmark and configuration pools. The benchmarks include mathematics, science reasoning and code generation. No new model responses were generated for the study.

The primary U4 policy is compared at the same expected attempt budgets. The reported 64.6% median gain is a reduction in root mean squared error (RMSE), a measure of how far a curve estimate is from its reference. It beats the capped dynamic beta-binomial baseline in 101 of 108 settings.

A more flexible model-fitting comparator, Capped GridEM, is much more competitive. U4 has a slightly negative median gain of 0.14% against it, and wins 51 of those 108 settings. That makes the result an improvement over a particular alternative, not a universal benchmark victory.

The replay comparison with matched expected output-token costs shows a 69.71% median improvement over capped Kazdan. Neither measure directly compares total bills, elapsed time or compute use in live production.

## What an AI testing team should measure next

<figure class="section-figure">
  <img src="/images/seqpass-ai-repeat-attempt-benchmarks-section-04.svg" alt="A testing workflow keeps model, prompt and grader fixed, allocates attempts, estimates a pass-at-k curve and reports error, actual cost and uncertainty." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>An evaluation checklist derived from the research. It separates accuracy estimation from the cost of actually running an AI service.</figcaption>
</figure>

The paper's theoretical interpretation requires independent generations from a fixed model, prompt, decoding setup and grader. An AI agent that learns from the previous answer, edits its prompt or repairs a failing program is not generating independent attempts in this sense. Its performance deserves a different experiment.

The replay procedure estimates a reference curve for the available finite collection of answers; the true probability of success for future answers remains unknown. The researchers also acknowledge using historical results to inform design decisions and not independently checking published grading labels. That makes retrospective validation distinct from testing the method on newly collected data.

For a developer comparing two code models, a useful report would therefore show the first-attempt result alongside the estimated multiple-attempt curve, the budget and actual generation expense, the uncertainty in both estimates, and how answers were verified. Comparing estimators against a flexible alternative is especially important given the study's mixed relative results.

The attraction of SeqPass is the possibility of spending a finite evaluation budget on more informative observations. It offers a new tool for benchmark designers, not a technique for generating better AI answers.

## Sources

- [SeqPass research preprint](https://arxiv.org/abs/2612.50708)
- [Full paper, experimental comparison and limitations](https://arxiv.org/html/2612.50708v1)
- [Earlier work on efficient pass@k curve prediction](https://arxiv.org/abs/2510.05197v2)
