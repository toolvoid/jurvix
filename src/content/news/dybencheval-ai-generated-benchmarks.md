---
title: "DyBenchEval Tests Whether AI Can Write Reliable New Exams for Other AI"
date: "2026-12-30T21:09:32+05:30"
summary: "This EMNLP Findings-accepted study evaluates 11 models as creators of fresh test questions and answers. A strong solver is not automatically a strong examiner."
category: "research"
tags: ["AI evaluation","Benchmarks","Data quality","Large language models","AI research"]
draft: false
image: "/images/dybencheval-ai-generated-benchmarks-cover.webp"
imageAlt: "A printer produces an exam sheet beside colored subject cards and a magnifying glass."
source: "https://arxiv.org/abs/2612.47046v1"
sourceName: "DyBenchEval research paper (accepted to Findings of EMNLP 2026)"
---

When researchers evaluate an AI model on a public collection of maths questions or programming problems, they face an awkward possibility: the model may have encountered some of those questions during training. The resulting score can be less informative about the model's ability to solve unfamiliar problems.

One proposed response is to use a language model to make fresh, similar tests from known examples. But a new question is only useful if it makes sense, has an answer that can be judged correctly, and varies meaningfully from its source. A model could create a different set of bad tests more efficiently than a person could.

[DyBenchEval](https://arxiv.org/abs/2612.47046v1), submitted to arXiv on December 29 UTC and announced December 30, examines how well language models perform this examiner role. Authors Pei Ke and colleagues from the University of Electronic Science and Technology of China and Tsinghua University report that the work was accepted to Findings of EMNLP 2026.

## Designing a test for the test makers

The researchers built a seed collection containing 1,665 question-answer pairs across four broad domains (STEM, humanities, social science and other topics) and seven task categories, spanning language abilities, open-domain questions, writing, reasoning, role play, professional knowledge and programming.

Existing benchmarks were grouped by their domain and task. Some combinations had fewer good examples than others, so the researchers developed a cross-data-filling method. Instead of drawing every demonstration from a sparse cell, they mix examples with related subject matter and examples of the same type of task from other subject areas. Representations of the datasets produced by an embedding model help select suitable combinations.

<figure class="section-figure">
  <img src="/images/dybencheval-ai-generated-benchmarks-section-01.svg" alt="A four-domain by seven-task conceptual grid, with examples from the same subject row and same task column selected to fill a sparse example at their intersection." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Cross-data filling concept, after Sections 3–4 of DyBenchEval. Highlighting illustrates the sampling direction, not measured dataset density.</figcaption>
</figure>

Consider an illustrative case: a researcher needs more programming exercises about finance, yet there are few finance coding examples. Demonstrations from finance reasoning questions can establish terminology and constraints, while coding examples from other domains can show what a well-formed programming task looks like. A model can combine those patterns to propose a task. A reviewer still has to check that it is sufficiently distinct and its answer is correct.

The paper reports that the researchers manually inspected 240 augmented pairs. They revised twelve (5%) and rejected fifteen (6.25%), retaining 225 for the seed collection. That review stage matters: fresh AI-generated questions were not automatically accepted as trustworthy.

## Three different ways to judge an exam

DyBenchEval assesses whether a question is coherent, whether its supplied answer is correct, and how varied its generated questions and answers are. These are related but distinct properties. In programming, for instance, a clearly stated requirement could have an invalid reference implementation, while a valid solution could be attached to an ambiguous requirement.

The authors use language-model judges for coherence and correctness, with decomposed evaluation criteria. They separately estimate diversity with lexical and semantic measurements, including distinct word sequences, Vendi Score, BLEU and embedding similarity. In their human-agreement experiment, the automatic judges reached reported agreement rates of 90% for coherence preferences and 89% for answer correctness. Even in that sample, automatic judgments can disagree with people.

## Which models wrote the better tests?

On the authors' evaluation, Gemini 3 Pro Preview has the highest reported coherence score of 7.842 out of 10. Claude Opus 4.5 has the highest measured correctness, at 94.05% of its generated answers judged correct. DeepSeek-V3.2 has a lower coherence result than Gemini but a competitive correctness score of 90.99%.

<figure class="section-figure">
  <img src="/images/dybencheval-ai-generated-benchmarks-section-02.svg" alt="Selected model results: Gemini 3 Pro coherence 7.842 of 10 and correctness 92.25%; Claude Opus 4.5 coherence 7.0384 and correctness 94.05%; DeepSeek V3.2 coherence 6.4379 and correctness 90.99%." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected measurements from Table 4 of the paper. Correctness is the share of generated reference answers judged correct, not the model's accuracy on a conventional answering benchmark.</figcaption>
</figure>

An example helps put the differences into perspective. If a judge's estimated correctness of 94.05% generalized exactly to another 1,000 generated questions, approximately 60 answers could still be judged wrong. At 90.99%, around 90 could be wrong. This is arithmetic based on the reported fractions, not an additional experiment or a prediction about a future dataset.

## What administrators and AI developers should take away

Dynamic benchmarking can make it harder to memorize a fixed public question list. It does not automatically establish that generated examples are absent from training data, sufficiently difficult or free of subtle bias. That is why the authors themselves identify the potential for a judge to favor outputs from its own model family, and note that some specialized subdomains are represented by too few examples to support confident ranking.

The tested models also reflect the study's selection rather than a continuously updated December 2026 leaderboard. The [authors' code repository](https://github.com/wangjingye342/dybencheval) is available for exploring and extending the evaluation.

For people building their own model assessments, the useful idea is not to replace carefully designed benchmarks with a synthetic question stream. It is to make question generation one explicit step, then separately verify answer quality, subject coverage, novelty and consistency before an evaluation score is used to make decisions.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [DyBenchEval paper, accepted to Findings of EMNLP 2026](https://arxiv.org/abs/2612.47046v1)
- [Full study and evaluation tables](https://arxiv.org/html/2612.47046v1)
- [Authors' dataset and code](https://github.com/wangjingye342/dybencheval)
