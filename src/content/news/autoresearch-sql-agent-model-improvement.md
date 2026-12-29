---
title: "Can an AI agent train a better database model?"
date: "2026-12-29T22:21:42+05:30"
summary: "Oracle AI researchers test whether agents can turn research ideas into better SQL-generating models, and find that experiment feedback matters."
category: research
tags: ["AI agents", "AI evaluation", "SQL"]
draft: false
image: "/images/autoresearch-sql-agent-model-improvement-cover.webp"
imageAlt: "An editorial illustration of an AI research workflow connecting databases, experiments and a performance chart."
source: "https://arxiv.org/abs/2612.41495"
sourceName: "Research preprint on arXiv"
---

An AI can write a very persuasive research proposal without actually improving the model it wants to train. A new benchmark from Oracle AI tests that gap.

The [AutoResearch-SQL preprint](https://arxiv.org/abs/2612.41495) was submitted on December 24 and appeared in the December 29 arXiv listings. Researchers compared proposals from 13 language models and evaluated six agents training Gemma 4 12B, within a budget of 384 GPU-hours per run. The highest-rated ideas were not necessarily the most successful ones.

## What does text-to-SQL mean?

SQL is a language used to ask structured databases for information. For instance, a business might ask, "How many orders were delivered yesterday?" A text-to-SQL model turns such a question into a database query. The query can run successfully but still count the wrong orders, which is why evaluation must examine the result, not simply whether the syntax is valid.

The benchmark uses BIRD-dev, an evaluation set of natural-language questions paired with databases. The agents review earlier research, design training experiments, select a promising model checkpoint, then have both the original and trained models answer the evaluation questions with the same inference method.

<figure class="section-figure">
  <img src="/images/autoresearch-sql-agent-model-improvement-section-01.svg" alt="A question about orders becomes SQL, which queries a database and returns a count; validation checks that count." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Illustrative text-to-SQL task: a valid query must return the requested result - Jurvix illustration.</figcaption>
</figure>

Keeping the inference method fixed within each comparison matters. A better instruction prompt or a retry system can help the original model too. Without that baseline, improvements from the surrounding software could be mistaken for improvements to the model's weights.

## A good plan is not a good experiment

According to the [full paper](https://arxiv.org/html/2612.41495v1), the agents behind the two highest-rated initial proposals produced tuned models that performed worse than their respective baselines. However, when four agents were allowed to revise their plans in response to internal validation results and the time they had left, all four improved their single-attempt execution accuracy relative to their own baselines.

The study also evaluated three successive research iterations with Claude Opus 5.5. Its trained Gemma model's single-attempt score rose from 65.25% to 66.75% and finally 69.10%. The matching original model rose from 64.86% to 66.30% and then 68.38%, using the changing inference procedure.

<figure class="section-figure">
  <img src="/images/autoresearch-sql-agent-model-improvement-section-02.svg" alt="Three iterations show matching base scores of 64.86, 66.30 and 68.38 percent and tuned scores of 65.25, 66.75 and 69.10 percent." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Author-reported BIRD-dev single-attempt scores; the two lines separate training from changes to inference - Jurvix illustration.</figcaption>
</figure>

The final model improved by 3.85 percentage points over the first iteration. But the final training gain over its matched base is only 0.72 points. The distinction is crucial to understanding what the research agents accomplished.

The authors note that earlier evaluation results informed later iterations, so this is evidence of improvement on the studied task and benchmark, not proof of equal gains on new databases. Jurvix did not reproduce these experiments.

Read also: [Ramulus explores sustained AI research workflows](/news/ramulus-ai-research-agents/).

*Cover: AI-generated editorial illustration by Jurvix; not a documentary image.*

## Sources

- [Research paper and submission history](https://arxiv.org/abs/2612.41495)
- [Full research paper, including methods and results](https://arxiv.org/html/2612.41495v1)
