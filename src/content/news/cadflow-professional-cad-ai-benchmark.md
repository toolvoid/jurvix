---
title: "CADFlow tests AI agents on real design workflows"
date: 2026-12-28T22:05:03+05:30
summary: "A new benchmark asks AI agents to deliver editable engineering projects, exposing the gap between convincing 3D designs and functioning components."
category: research
tags: ["AI agents", "AI evaluation"]
draft: false
image: /images/cadflow-professional-cad-ai-benchmark-cover-v2.webp
imageAlt: "An exploded mechanical bearing assembly floats above an engineering blueprint."
---

A chatbot can generate a picture of an impressive machine. That does not mean it can produce an engineering project that another person can edit, assemble or manufacture.

A [research paper published on arXiv on December 24](https://arxiv.org/abs/2612.41332) introduces CADFlow, a benchmark for testing AI agents on longer computer-aided design tasks. Its best-performing model scored 71.93 out of 100 under the researchers' method; most of the twelve models examined did not reach 50.

For engineers, students and anyone developing workplace AI agents, the interesting part is what the researchers consider a successful result. They are testing whether an AI can complete a connected engineering workflow, rather than whether a single rendered object looks correct.

## What is CADFlow testing?

<figure class="section-figure">
  <img src="/images/cadflow-professional-cad-ai-benchmark-section-01.svg" alt="A dimensioned editable model is enlarged and rebuilt before producing native project, drawing, and export files." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>CADFlow evaluates the underlying project and requested deliverables, not just rendered geometry — Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

CAD stands for computer-aided design. You use CAD programs to create accurate drawings, three-dimensional objects and technical documentation. Changing the width of an object, for example, can require adjusting the components attached to it, its dimensions in a drawing and the way it can be assembled.

A multimodal AI agent is an AI system able to work with more than plain text, potentially including images, drawings and software tools. CADFlow asks agents to interpret project instructions and supporting materials, create or revise a design and deliver the native project together with requested exports.

The [benchmark dataset](https://huggingface.co/datasets/YuchiWang/CADFlow_Bench) contains 130 assignments across five design areas: mechanical products, building interiors, civil engineering, plant and facility layouts, and electronics. Projects use FreeCAD or KiCad. Both are open-source tools, respectively focused on parametric modelling and electronic design.

Parametric modelling means that objects are defined by editable dimensions and relationships. A circle can be defined by a radius, for example, instead of just being a collection of pixels. Change the radius and the model can rebuild itself around the new value.

## Why engineering projects need three different checks

<figure class="section-figure">
  <img src="/images/cadflow-professional-cad-ai-benchmark-section-02.svg" alt="A neat front render of a cabinet contrasts with a top-down door opening that hits a nearby shelf; function, engineering and visual quality are checked separately." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Hypothetical cabinet example: collision inspection tests a requirement that appearance alone cannot establish — Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

A beautiful model can fail when you measure it. Imagine asking an AI for a storage cabinet with a door that can swing open fully. The first image might show a neat cabinet, correctly coloured and finished. But if the door intersects a neighbouring shelf when it opens, the important part of the request has failed.

CADFlow is designed to assess three concerns separately:

- Function: Is the requested capability present and working?
- Engineering quality: Is the design made and organised appropriately?
- Visual quality: Is it clear and presentable?

There are automated measurements and an independent AI evaluator that examines the native file. This can involve inspecting the geometry and testing alternative states of the project rather than judging a single preview image.

The [evaluation implementation](https://github.com/wangyuchi369/CADFlow_Bench) describes 5,173 individual checks. An important detail is that functional correctness reduces the overall score proportionally rather than being averaged equally with the other two categories. For example, a hypothetical project with 50 for function and 90 for each quality category would score 45, not about 77. This is a calculation using the benchmark's published scoring formula, not a separate experiment.

## What the model results actually mean

<figure class="section-figure">
  <img src="/images/cadflow-professional-cad-ai-benchmark-section-03.svg" alt="Reported average functional-unit pass rates were 80.7% for geometry and layout, 59.7% for assembly and connections, and 50.3% for manufacturing and maintenance." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Grouped functional-unit pass rates reveal the downstream challenge — Jurvix chart, source: CADFlow preprint. - Jurvix illustration.</figcaption>
</figure>

According to the [full paper](https://arxiv.org/html/2612.41332v1), GPT-6 Astra led the reported evaluation with 71.93. Across the evaluated systems, 80.7% of basic geometry and layout functional units passed on average, compared with 59.7% for assembly and connections and 50.3% for manufacturing and maintenance. These figures are pass rates for the relevant grouped requirements, not the percentage of finished products that were commercially usable.

The gap between simple and downstream tasks explains why a promising demonstration can be difficult to turn into real work. Correctly positioning two individual parts is not necessarily the same as making them fit together, nor does a successful export establish that a design is ready to build.

The results are also dependent on the tested models, their agent software, reasoning settings and evaluation system. The paper includes an expert comparison of the grading approach, but some engineering and visual decisions still involve judgment. It is a preprint rather than evidence of completed independent peer review, and the scores should not be treated as permanent model rankings.

## What can you do with this benchmark?

<figure class="section-figure">
  <img src="/images/cadflow-professional-cad-ai-benchmark-section-04.svg" alt="A checklist for a stand specifies footprint, overall height, range of adjustment, and alignment; the saved native model is inspected and measured." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>The suggested student exercise checks stated dimensions and rebuild behaviour rather than accepting a screenshot — Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

If you are experimenting with AI-assisted design, make the deliverable easier to evaluate. Start with a written list of required measurements, what must remain unchanged and how objects should fit or move. Ask the agent to save an editable native project and not just provide a screenshot.

For a student using FreeCAD to create a simple stand, specify its footprint, overall height and permitted range of adjustment. Open the saved project, change a test dimension and check whether the parts still align. Compare its measurements with the original brief before relying on the design.

For a team, a useful pilot could be checking an existing, non-critical design first, with an engineer reviewing changes before anything is manufactured. Record revision time and the number of errors the engineer must correct alongside the AI's generation time. A fast first draft can still create more work if those details are wrong.

CADFlow offers a more useful target than attractive answers alone: the file you receive should remain understandable, editable and consistent with the request.

*Cover: AI-generated editorial illustration by Jurvix.*

For a broader look at agents working with desktop software, read [Agent-Venus's desktop and browser capabilities](/news/agent-venus-open-weight-desktop-browser-models/).

## Sources

- [CADFlow research preprint](https://arxiv.org/abs/2612.41332)
- [Full paper and evaluation results](https://arxiv.org/html/2612.41332v1)
- [Official benchmark code and scoring instructions](https://github.com/wangyuchi369/CADFlow_Bench)
- [Public assignment dataset](https://huggingface.co/datasets/YuchiWang/CADFlow_Bench)
