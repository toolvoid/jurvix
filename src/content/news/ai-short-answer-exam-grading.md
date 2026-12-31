---
title: "Can AI Grade University Exam Answers Fairly? A 935-Answer Study Finds Limits"
date: "2026-12-31T23:20:33+05:30"
summary: "Five AI models in six configurations graded 935 substantive computer-science answers. Reference answers helped several systems, but systematic marking errors remain."
category: "research"
tags: ["AI evaluation","Education technology","Exam grading","Language models","Computer science"]
draft: false
image: "/images/ai-short-answer-exam-grading-cover.webp"
imageAlt: "A lecturer with a red pen and a robotic hand with a pencil review handwritten exam papers."
source: "https://arxiv.org/abs/2612.48971v1"
sourceName: "Large Language Models as Short-Answer Markers (arXiv preprint)"
---

A university lecturer asks students to explain why a hash table might have collisions. One student gives a concise answer, another explains the mechanism in different words, and a third includes half of the necessary reasoning. Can an AI distinguish those cases consistently enough to mark an actual exam?

A [December 30 preprint](https://arxiv.org/abs/2612.48971v1) from Kumarasingha and colleagues examines whether modern language models can act as short-answer exam markers. Unlike an essay assessment, the task is to assign partial credit for technical knowledge: whether a student's response correctly explains a specific concept. The study evaluated 935 substantive English computer-science answers, comparing six configurations of five language models against existing lecturer-assigned scores.

## Giving the AI the official answer can make a difference

The evaluation uses two public datasets. Mohler contains responses from a university data-structures course; the researchers retained 496 answers across 81 question identifiers. The English Short Answer Feedback (SAF) dataset contributed 439 communication-network answers across 20 questions. Each configuration assessed the same answers twice: first with the exam question and student response, then with the instructor's reference response included. Neither condition supplied a detailed rubric or previously marked examples.

The team used quadratic weighted kappa (QWK), which evaluates agreement on an ordered scoring scale, with greater penalties for widely separated marks. A QWK of 0.82 is not a statement that the computer marked 82% of students correctly.

With references included, Gemini 4 at its lower thinking setting reached 0.821 on Mohler. Claude Opus 5.5 reached 0.820 on SAF. Those were the highest values on their respective datasets among retained configurations. The change in GPT-5.6's SAF score was especially large, rising from 0.448 to 0.756 after receiving the reference answer.

<figure class="section-figure">
  <img src="/images/ai-short-answer-exam-grading-section-01.svg" alt="Reference-guidance comparison on the SAF networking dataset: GPT-5.6 QWK 0.448 versus 0.756, Claude Opus 5.5 0.788 versus 0.820, Gemini 4 low 0.640 versus 0.653, and Llama 4 Maverick 0.517 versus 0.649." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix graphic using selected results from the paper's Table 3. QWK measures ordinal agreement rather than individual response accuracy.</figcaption>
</figure>

The reference improved agreement significantly for GPT-5.6 and Llama 4 Maverick on both benchmarks and for Kimi K3 on Mohler. Strong performers did not show a statistically significant improvement. A model that already produces a plausible explanation of a concept may benefit less from an additional answer than one that interprets the grading target differently.

## Matching lecturers does not mean marking fairly

Human judgement is itself variable. Mohler provides two lecturer marks, whose mutual QWK was 0.419 on the sampled responses; SAF has only one marker. The authors compared each model with individual lecturers rather than relying entirely on an averaged reference score. On Mohler, none of the six configurations receiving a reference performed demonstrably worse against either lecturer than the other lecturer did.

That comparison is encouraging, but a benchmark with relatively modest human agreement is not a high ceiling. Two assessors could even share a systematic marking habit. Consistency is not the same as validity, particularly if the institution cares about whether each answer earns the credit it deserves.

On Mohler, four non-Gemini configurations with the reference answer assigned marks averaging about 0.42 to 0.46 lower than the human marks on a five-mark scale. SAF also showed compression: weak responses tended to receive too much credit, while fully correct answers tended to lose some. Both patterns matter if students near a pass boundary are affected.

<figure class="section-figure">
  <img src="/images/ai-short-answer-exam-grading-section-03.svg" alt="The average differences for four non-Gemini models are roughly minus 0.46 to minus 0.42 marks compared with lecturers on the five-mark Mohler scale." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix visualization of the rounded mean differences discussed in Section 4.4. Average bias is not the same as the error on any one answer.</figcaption>
</figure>

## Blank answers can conceal weaknesses

The study removed obviously corrupted entries and responses that contain no meaningful answer before calculating its primary results. That decision has an unexpectedly large effect. Adding 61 SAF non-responses back into the evaluation increased the measured QWK by as much as 0.29. A blank is simple to mark; it should not disguise disagreement on actual academic work.

<figure class="section-figure">
  <img src="/images/ai-short-answer-exam-grading-section-02.svg" alt="Claude Opus 5.5 SAF QWK rises from 0.820 to 0.923 with non-responses included; Gemini 4 low rises from 0.653 to 0.862." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix illustration of the paper's robustness audit, Section 4.5. Easy zero-mark non-responses inflate the apparent agreement of these configurations.</figcaption>
</figure>

For an examination board, the practical test is how a model handles the difficult cases: unexpected but correct methods, incomplete reasoning, spelling variation and partially correct answers. A strong aggregate score cannot tell a lecturer which individual marks to review.

## Where AI marking fits in a real classroom

The authors argue for supervised use as a second marker rather than autonomous grading. A university could trial that arrangement by keeping the human mark authoritative, checking whether the AI identifies overlooked valid reasoning, and examining disagreements near consequential boundaries before releasing grades. It should evaluate fresh course questions and preserve a clear way for students to challenge marks.

The study has important limitations. It ran each condition once, used both chat interfaces and APIs, and excluded further configurations with integrity problems such as repeated generic explanations or invalid scoring behavior. Both public datasets have been available for years; the researchers did not test for training-data memorization. Their findings therefore apply to these evaluated English computer-science answers, not university exams as a whole.

A useful AI marker does not need to replace teachers. It needs to make their review more effective without turning predictable scoring biases into consequences for students.

<figure class="section-figure">
  <img src="/images/ai-short-answer-exam-grading-section-04.svg" alt="An anonymized student answer goes to a lecturer and an AI second reviewer; the lecturer resolves differences before releasing grades." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>An illustrative workflow for supervised assessment, not a classroom trial of the research prototype.</figcaption>
</figure>

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [Original research preprint](https://arxiv.org/abs/2612.48971v1)
- [Full paper, methodology and tables](https://arxiv.org/pdf/2612.48971v1)
- [Research data and analysis notebook](https://doi.org/10.5281/zenodo.24479336)
