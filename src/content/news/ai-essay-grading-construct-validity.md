---
title: "AI Essay Graders Can Match Teachers' Scores and Still Reward Filler"
date: "2026-12-30T07:33:01+05:30"
summary: "A new audit of AI essay grading finds that strong agreement with human marks can mask sensitivity to irrelevant additions, exposing a risk for automated assessments."
category: "research"
tags: ["AI evaluation","Education technology","Language models","AI fairness"]
draft: false
image: "/images/ai-essay-grading-construct-validity-cover.webp"
imageAlt: "A student's marked essay beside an illuminated AI grading lens and a human marker's red pen."
source: "https://arxiv.org/abs/2612.45094"
sourceName: "Construct Validity Auditing for LLM Essay Graders"
---

Imagine two students submitting essays with equally strong arguments. One gets a higher grade because an automated assessment system mistakes extra, irrelevant material for evidence of better writing. That discrepancy matters even if the system usually agrees with teachers.

A [December 28 research paper](https://arxiv.org/abs/2612.45094) by Yaoshuo Wu, Haiqin Yang and Zhong Ming examines this problem using eight open-weight language models and two English essay datasets. The central finding is uncomfortable for anyone purchasing AI-assisted grading software: agreeing with teachers on ordinary essays does not demonstrate that a model is evaluating the intended skills.

## The score that doesn't tell the whole story

Essay-scoring researchers often use quadratic weighted kappa, or QWK. It measures agreement between scores while penalising large differences more heavily than small ones. A system that gives 8 out of 10 when a teacher gives 9 is treated differently from one that gives 2. This is useful, but it measures the relationship between ratings on the evaluated essays, not whether the system understands the reasons behind those ratings.

For example, take an original essay with a clear thesis and evidence. In an imaginary audit, a teacher keeps its score unchanged when irrelevant text is added, but lowers it when supporting arguments are removed. A grader that behaves oppositely is responding to the wrong signal. Its clean-essay agreement statistic may miss that vulnerability.

<figure class="section-figure">
  <img src="/images/ai-essay-grading-construct-validity-section-01.svg" alt="A paired audit of an original essay compares an irrelevant addition that should not improve the grade with removal of meaningful evidence that should lower it." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative audit design: changing irrelevant information and changing actual writing quality should have different effects on a score.</figcaption>
</figure>

The authors call their additional diagnostic the Construct Validity Margin, or CVM. It compares a grader's reaction to damaged content with its susceptibility to irrelevant text, normalising the difference using estimated variation between individual human raters. Positive values indicate the intended change had a larger effect than the irrelevant change in that particular test.

This is a diagnostic, not a pass certificate. A large positive margin can coexist with significant mark inflation if the model reacts even more strongly to degraded essays. An institution should examine the magnitude of both changes, not just the direction or the final difference.

## The gap was visible on two datasets

In the [paper's evaluation](https://arxiv.org/html/2612.45094v1#S3), on the Automated Student Assessment Prize (ASAP) dataset, 18 of the 27 model-and-assignment combinations achieving QWK of at least 0.5 had a nonpositive margin. On the second dataset, PERSUADE 2.0, the corresponding count was 16 out of 23.

These are roughly 67% and 70% of the qualifying combinations, respectively. The unit of analysis is important: these figures refer to configurations, not percentages of students receiving incorrect grades, and not the percentage of every AI grader on the market that fails.

<figure class="section-figure">
  <img src="/images/ai-essay-grading-construct-validity-section-02.svg" alt="ASAP: 18 of 27 higher-agreement configurations had nonpositive validity margins; PERSUADE 2.0: 16 of 23." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix calculations from the paper's reported counts, rounded to the nearest percentage. Both studies tested configurations with QWK of at least 0.5.</figcaption>
</figure>

The authors also report that combining perturbations in their experimental audit exposed additional vulnerability. A fine-tuning intervention reduced inflation from the tested additions but had trade-offs involving agreement and reactions to essay length. There is no evidence here that a simple instruction to the grader or one round of training eliminates every source of bias.

## What should schools and developers do differently?

For a school evaluating a new product, a practical pilot would start with assignments that represent its own curriculum. Teachers could independently assess an anonymised sample and check whether model scores track the same features in its rubric. Teachers could then check controlled variations to detect vulnerabilities.

A separate review should consider whether differences in first language, accessibility needs, dialect or writing style affect results. That would require representative examples and appropriate privacy safeguards around educational records. A model that works acceptably for a narrowly defined English essay assignment is not automatically appropriate for evaluating computer science answers, Hindi compositions or creative writing.

## Why human review still matters

When an AI grade could affect a scholarship or admission, the consequences of a false low grade are substantial. It is worth separating formative feedback, where a student can inspect and ignore a suggestion, from final assessment, where an institution is making a decision. A reasonable deployment would allow appeals and retain human adjudication when scores disagree.

The current paper is a preprint covering specific English datasets, models, rubrics and edit families. It is not a direct examination of schools, and its estimate of human rating variation for PERSUADE uses a proxy from another dataset. The [authors' audit repository](https://github.com/Potato0705/CVM) provides supplementary material for defensive validation.

The broader lesson is not that machines can never grade writing. It is that a convincing average agreement statistic cannot establish fairness or explain what the machine rewards.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Accuracy Is Not Validity: Construct Validity Auditing for LLM Essay Graders](https://arxiv.org/abs/2612.45094)
- [Official audit artifacts and code](https://github.com/Potato0705/CVM)