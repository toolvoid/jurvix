---
title: "Why AI still struggles with 3D shapes and geometry"
date: "2026-12-29T22:21:43+05:30"
summary: "A 2,000-question spatial benchmark exposes weaknesses in AI models and tests whether automatically checked geometry can improve them."
category: research
tags: ["AI evaluation", "Multimodal AI", "Spatial reasoning"]
draft: false
image: "/images/solidgeogen-spatial-reasoning-cover.webp"
imageAlt: "An editorial visualization of geometric solids and their mathematical relationships."
source: "https://arxiv.org/abs/2612.45237"
sourceName: "Research preprint on arXiv"
---

Imagine seeing a cube in a textbook and being asked what shape you would get if you sliced it diagonally. Even if a chatbot can describe the cube, it still needs to work out how the cutting plane intersects its edges. Those are different skills.

A [SolidGeoGen research paper](https://arxiv.org/abs/2612.45237), submitted on December 28 and listed on December 29, introduces a way to generate and verify thousands of three-dimensional geometry problems. Its authors found that the strongest proprietary model in their evaluation, GPT-5.6-Sol, averaged 67.2% on their benchmark. Every evaluated open-source multimodal model scored below 30%.

## Where do the diagrams come from?

Generating good geometry questions is harder than drawing arbitrary shapes. The measurements, labels, diagram and expected answer must all agree. A language model could easily propose an impossible triangle or produce an answer inconsistent with the diagram.

SolidGeoGen starts with explicit mathematical relationships and a formal description of the object. Its generator creates a permitted configuration, determines a solvable target and renders an appropriate diagram. A library of executable geometric rules supports the answer. The [validation process](https://arxiv.org/html/2612.45237v1) then replays the relevant mathematical steps and rejects candidates whose answers do not agree with the formal result.

<figure class="section-figure">
  <img src="/images/solidgeogen-spatial-reasoning-section-01.svg" alt="An isometric cuboid with dimensions 3, 4 and 12, a base diagonal of 5 and a space diagonal of 13." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Worked example: the same dimensions give a consistent drawing and answer - Jurvix illustration.</figcaption>
</figure>

Consider a cuboid measuring 3 by 4 by 12 units. Its base diagonal is 5 units because 3 squared plus 4 squared equals 25. Combining the base diagonal with the vertical length gives a space diagonal of 13 units: the square root of 25 plus 144. This is our own simplified example, not a question reproduced from the benchmark. If a diagram and its answer disagree, a verifier can identify the mathematical inconsistency.

## Did extra geometry training improve the models?

The team constructed a test set called S²Bench, with 2,000 questions across ten tasks, and S²Train, with 10,000 training examples. The latter supplies geometric structure and mathematical derivations.

Their training method, named VISTA, uses this information to prepare examples for model fine-tuning and reinforcement learning. In the authors' evaluation, the 9-billion-parameter model improved from 14.0% to 42.4%; the 27-billion-parameter model rose from 19.4% to 50.9%.

<figure class="section-figure">
  <img src="/images/solidgeogen-spatial-reasoning-section-02.svg" alt="Two bar pairs: 9B baseline 14.0%, trained 42.4%; 27B baseline 19.4%, trained 50.9%." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Authors’ reported S²Bench average accuracy, before and after VISTA training - Jurvix illustration.</figcaption>
</figure>

Those gains are 28.4 and 31.5 percentage points respectively. They are encouraging, but even the larger trained model answered only about half the benchmark correctly. Better performance does not make a model a reliable geometry teacher or engineering verifier.

A related [CADFlow study](/news/cadflow-professional-cad-ai-benchmark/) tests AI agents on editable engineering projects rather than textbook questions. Both highlight why convincing visual explanations need separate checks for correctness.

The SolidGeoGen paper reports acceptance at ICLR 2027. Its benchmark results are from the authors, not an independent Jurvix experiment.

*Cover: AI-generated editorial illustration by Jurvix; not a documentary image.*

## Sources

- [Research paper and submission history](https://arxiv.org/abs/2612.45237)
- [Full research paper, including methods and results](https://arxiv.org/html/2612.45237v1)
