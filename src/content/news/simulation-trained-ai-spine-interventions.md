---
title: "Johns Hopkins Tests Simulation-Trained AI for Spine Interventions on Human Specimens"
date: "2026-12-30T21:09:30+05:30"
summary: "Researchers report 21 successful placements in 23 attempts on ex vivo human specimens after an AI agent revised its tools and instructions in simulation. The preprint is not a trial on living patients."
category: "research"
tags: ["Medical AI","Johns Hopkins","Robotics","AI agents","Simulation","Claude Fable","AI safety"]
draft: false
image: "/images/simulation-trained-ai-spine-interventions-cover.webp"
imageAlt: "A robotics research laboratory features an anatomical spine model and a simulated view, without a patient."
source: "https://arxiv.org/abs/2612.46970v1"
sourceName: "Inigo et al., Self-improving AI successfully performs spine interventions"
---

A research team at Johns Hopkins University and Johns Hopkins Medicine has tested an unusual way to develop medical robotics: instead of providing a model with many demonstrations of a procedure, let an AI agent practice in a simulated environment and learn from what goes wrong there.

The December 29 [preprint by Blanca Inigo and colleagues](https://arxiv.org/html/2612.46970v1) reports that a simulation-refined system subsequently achieved 21 successful placements over 23 attempts across three needle-based spine intervention tasks on ex vivo human specimens. That is 91.3% under the researchers' assessment. No intervention in this study was performed on a living patient, and the report provides no evidence of an authorized or routine clinical service.

## What the AI actually improved

Many robot-learning systems require collections of examples of how an expert performs a task. Obtaining representative data is difficult when the tasks are complex, mistakes have serious consequences, and some unusual conditions occur only infrequently. The team wanted to explore whether a general-purpose language-and-vision model, supplied with domain-specific knowledge and tools, could acquire useful experience in a controlled virtual setting instead.

The researchers call the surrounding collection of instructions, constraints and tools an agentic harness. Their experiments used Claude Fable 5.2 as the underlying model for both the execution agent and a separate improvement agent. The first attempts simulated tasks and records what happens. The other examines the resulting evidence and proposes revisions to the harness; those revisions can be tried and retained if they meet the test criteria.

<figure class="section-figure">
  <img src="/images/simulation-trained-ai-spine-interventions-section-01.svg" alt="Conceptual research flow: fixed foundation model and initial harness, virtual trials, separate trace reviewer, revised harness, and an evaluation on physical specimens with oversight." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The study improved instructions and supporting software rather than updating the foundation model's weights. Schematic only; this is not a procedural guide. - Jurvix illustration.</figcaption>
</figure>

An analogy outside medicine helps clarify the distinction. Suppose a warehouse robot repeatedly fails to read a code on a box in a digital warehouse. A conventional training approach may collect more labelled images and train the recognition model again. A harness-centered research approach can instead examine those recorded failures and revise the agent's tools or instructions, while leaving the foundation model unchanged. Both require tests; changing a rule does not guarantee the resulting system will behave correctly.

The Johns Hopkins paper demonstrates a related approach on medical research hardware. It does not say the model learned independently of humans: initial domain guidance, the simulation environment, tool interfaces and scoring definitions were designed by people.

## Two different kinds of evidence

The simulated and physical stages report different measurements. In a follow-up comparison involving 20 held-out virtual cases for one intervention type, the mean placement score increased from 0.46 to 0.72. The authors report that 15 cases improved and five remained unchanged. These scores are defined by the experiment; they are not patient survival or complication measures.

Later the authors connected the refined harness to real research equipment without training it on those physical specimens. A short description of physical-system limitations was added, including an operator's ability to refuse requests. A specialist trainee, working under attending spine-surgeon supervision, assessed the final placements from post-experiment CT images.

<figure class="section-figure">
  <img src="/images/simulation-trained-ai-spine-interventions-section-02.svg" alt="Reported ex vivo test results: transpedicular access 8 of 9; facet joint injection 6 of 7; transforaminal epidural injection 7 of 7; total 21 of 23." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Counts from Table 1 of the preprint. Success was judged on final placement in specimens, not therapeutic outcome, safety in living patients or regulatory clearance. - Jurvix illustration.</figcaption>
</figure>

One important qualifier is the sample size. Two of the 23 results did not meet the study's success criteria. Even the seven-of-seven result in one task is a small test, and success across specimens does not measure the likelihood of injury, pain, infection or long-term recovery in a human patient.

## From laboratory performance to a difficult safety question

The research also highlights a practical barrier: these agents can be slow. The reported mean time per physical attempt varied between 46 and 141 minutes, depending on the task. The paper discusses substantial token usage, particularly for the injection tasks. The cost associated with model inference alone should not be confused with the cost of medical equipment, clinical staff, imaging facilities, or delivering care.

Another question is how to govern an agent that can change elements of its own behavior. The FDA's [guidance on predetermined change control plans](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence) describes how planned modifications to AI-enabled medical device software may be specified with methods for validation and assessing their effects. It does not grant authorization to this research system.

In a setting where physical actions can cause harm, a revision that improves an average simulation score could introduce a problem on a rare case. Meaningful validation would therefore include representative difficult conditions, clearly specified stopping criteria, independent reviewers, change records, and tests that assess safety rather than only whether a final goal was reached. The authors themselves identify limited simulated trials, a single round of improvement per intervention, and challenges around model transparency and change control.

The contribution is evidence that self-directed simulation can help an agent develop and transfer a bounded physical capability without task-specific weight training on real-world demonstrations. It should encourage further study of measurable, reviewable improvement across robotics. It does not establish that AI can safely carry out spine procedures in patients, replace specialists, or operate without appropriate human oversight.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [preprint by Blanca Inigo and colleagues](https://arxiv.org/html/2612.46970v1)
- [guidance on predetermined change control plans](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence)
