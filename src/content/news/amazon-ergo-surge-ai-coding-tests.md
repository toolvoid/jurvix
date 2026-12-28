---
title: "Amazon Ergo wins on DeepSWE but ranks 26th in Surge test"
date: 2026-12-27T14:33:14.421Z
updated: 2026-12-28T12:29:46+05:30
summary: "Surge AI found a different result when it changed the coding task. Here’s how to compare a fix that passes tests with one a team would keep."
category: models
image: /images/amazon-ergo-surge-ai-coding-tests-cover-v2.webp
imageAlt: "Two abstract code-review workspaces illustrate automated tests and practical review."
draft: false
---

Amazon Ergo scored 74.2% on DeepSWE, ahead of Claude Opus 5.5 at 71.3%. On [Surge AI’s own coding test](https://surgehq.ai/blog/amazon-ergo-coding-benchmarks), Ergo finished 26th out of 27.

*Original cover illustration by Jurvix.*

A software team picking an assistant faces two questions. Can the system solve the issue? And would a maintainer accept the way it went about solving it?

## A fix that passes and still costs work

Imagine a calendar app that shows the wrong date on the last day of a month. One assistant fixes the calculation in the shared calendar library. Another adds an exception for the failing example inside one screen.

Both might pass a test that checks only that screen. The person responsible for exporting the calendar would want to see whether the date in the downloaded file changed too. This hypothetical example shows why the scoring rule matters.

Surge designed [sudo L7](https://surgehq.ai/blog/sudo-l7) to evaluate how a coding agent handles engineering decisions. On that test the evaluator reports 9.7% for Ergo against 14.1% for Inkling. Opus 5.5 finished ahead of Ergo on all 13 tests in Surge’s suite.

![Two ways to score code. DeepSWE: Ergo 74.2%. DeepSWE: Opus 71.3%. sudo L7: Ergo 26th of 27](/images/amazon-ergo-surge-ai-coding-tests-guide.svg)

*Jurvix diagram based on Surge AI comparison.*

## When did Ergo come out?

[Amazon’s model card](https://huggingface.co/Amazon-FMR/Ergo) dates the release to December 1, 2026. The Surge page displays both December 20 and December 27. Jurvix checked it on December 27. The comparison revisits an existing model.

Amazon lists 1.1 trillion parameters in all, with 55 billion active at a time. That works out to roughly one in twenty learned values active at each step. The [Amazon Ergo Open-Weights License](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md) allows commercial use subject to conditions including the acceptable use policy.

## What would you pay per accepted patch?

<figure class="section-figure">
  <img src="/images/amazon-ergo-surge-ai-coding-tests-explainer-v2.svg" alt="Historic closed issues are tested by an assistant, then evaluated for passing tests and whether the reviewer’s prior concern was avoided. Cost is total spend divided by accepted patches." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The proposed evaluation measures the cost of usable work, not simply task-completion rate. - Jurvix illustration.</figcaption>
</figure>

Start with three closed issues where a reviewer asked for a second attempt. Give each assistant the original issue and code from before the fix. Hold the reviewer’s comments back.

Count the working fixes first. Then check which ones also avoided the problem the reviewer spotted. Divide total spend by the number that passed both checks. You now have a cost for work the team could accept. Jurvix hasn’t run this comparison.

## A model ranking is also a choice of scoring rule

The [Surge comparison](https://surgehq.ai/blog/amazon-ergo-coding-benchmarks) reports a second reversal: Amazon gives Ergo 74.2% and Inkling 2 Small 67.3% on DeepSWE, whereas Surge reports 9.7% and 14.1% respectively on sudo L7. The difference on one score is 6.9 percentage points in Ergo's favour; on the other it is 4.4 points in Inkling's favour.

Do not average the two percentages. They describe results under distinct evaluations and have different task definitions. A 9.7% score does not mean Ergo fails 90.3% of every software task, just as 74.2% does not imply three quarters of production changes will be ready to merge.

There is an infrastructure consideration in Amazon's numbers as well. Active parameters are only one part of a mixture-of-experts model's deployment budget; the weights of experts not selected for a particular token still need to be available to the serving system. A low active-parameter count can reduce per-token computation without making the whole model small enough to run on an ordinary laptop.

For a team choosing a coding assistant, the useful question is not which model wins the largest number of leaderboards. It is which combination of correctness, review effort, latency and price applies to the team's own work.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Surge AI comparison](https://surgehq.ai/blog/amazon-ergo-coding-benchmarks)
- [Amazon model card](https://huggingface.co/Amazon-FMR/Ergo)
- [How Surge built sudo L7](https://surgehq.ai/blog/sudo-l7)
- [Amazon licence](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md)
