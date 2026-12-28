---
title: "Claude Opus 5.6 leads two different AI tests in December"
date: 2026-12-26T22:00:00+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Artificial Analysis put Opus 5.6 first on its broad index and on a separate research test. Here’s how effort settings change the comparison."
category: models
image: /images/claude-opus-5-6-artificial-analysis-index-cover-v2.webp
imageAlt: "Two independent performance-test paths lead toward a luminous abstract AI model, with separate evaluation gauges."
draft: false
---

Claude Opus 5.6 took first place in two December comparisons from Artificial Analysis. For a developer choosing a model, the useful detail is what happened when the evaluator turned down the amount of work Claude could do before replying.

*Cover: AI-generated editorial illustration by Jurvix.*

On December 21, 2026, [Artificial Analysis](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) reported a score of **65** at maximum effort on its Intelligence Index. Fable 5.2 had scored 62 and Opus 5.5 scored 55.

## What does the lead cover?

The index combines several tests into one score. Opus 5.6 led three of the nine individual evaluations. Its results on professional tasks were mixed. If your team mainly reviews spreadsheets, a score that also reflects coding and science can hide the result you need.

There’s another choice before you compare prices. An effort setting changes how much reasoning a model can do on a problem. At the setting called xhigh, Opus 5.6 scored 62, level with Fable 5.2 at maximum effort.

![Same index, different settings. Opus 5.6 max: 65. Opus 5.6 xhigh: 62. Fable 5.2 max: 62. Opus 5.5 max: 55](/images/claude-opus-5-6-artificial-analysis-index-guide.svg)

*Diagram by Jurvix. Artificial Analysis model comparison, December 21.*

Artificial Analysis estimated $3.35 per task for that xhigh run against $32.63 for Fable at maximum effort. Those are costs for completing the evaluator’s tasks. A provider’s fee for a million pieces of text answers a different question because models can consume different amounts of text on the same problem.

## What did the December 24 test add?

In [DeepRSI](https://artificialanalysis.ai/articles/deeprsi-v1-1), a separate experiment published three days later, agents received working code and a specific improvement to make. They had up to 48 hours per task. The researchers reserved private checks to see whether the changes worked.

Across 13 tasks, Opus 5.6 at maximum effort scored 1,987 on the benchmark’s Elo scale, ahead of GPT-6.3 Astra at 1,794. Elo is a relative rating. You can’t compare 1,987 directly with 65 or convert that gap into a percentage increase in productivity.

## Can Claude improve itself?

The agents worked on research problems supplied by the evaluators. The experiment gives no evidence that a deployed model can independently redesign and replace itself.

For a purchasing decision, try two effort settings on the same small set of your own tasks. Count the answers that pass review and divide the total spend by that count. A low price per attempt can still get expensive when work needs repeating.

## What the individual coding scores show

<figure class="section-figure">
  <img src="/images/claude-opus-5-6-artificial-analysis-index-explainer-v2.svg" alt="Benchmark panels compare Opus 5.6 low effort at index 59 and $1.42 per task against Opus 5.5 maximum effort at index 55 and $12.22 per task." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>These workload-specific evaluator costs are distinct from list price per token or a production quote. - Jurvix illustration.</figcaption>
</figure>

Artificial Analysis published separate figures for the three tests where Opus 5.6 led at maximum effort: 73% on Terminal-Bench 4.1, 51% on FrontierCode-AA 2.0 and 92% on AutomationBench-AA. These test different kinds of work, so the gap between the percentages is not a ranking of how difficult an individual developer's task will be.

The comparison also reports that Opus 5.6 at low effort scored 59 on the combined index, versus 55 for Opus 5.5 at maximum effort. The evaluator's cost per task was $1.42 and $12.22 respectively. For 100 tasks averaging those respective costs, the arithmetic would be $142 versus $1,222. This is an illustration based on the benchmark's workloads, not an estimate for a particular API customer.

The report notes that list prices remained unchanged and attributes the cost difference to using fewer tokens per task. That makes workload and reasoning settings as relevant as the price per million tokens.

## Sources

- [Artificial Analysis model comparison, December 21](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6)
- [DeepRSI methodology and results, December 24](https://artificialanalysis.ai/articles/deeprsi-v1-1)
- [Artificial Analysis Claude Opus 5.6 profile](https://artificialanalysis.ai/models/claude-opus-5-6)
