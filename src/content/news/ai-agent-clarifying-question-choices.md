---
title: "AI Agents Ask You to Choose: What 21,289 Questions Reveal About User Decisions"
date: "2026-12-31T23:20:29+05:30"
summary: "An analysis of 21,289 AI-agent clarification questions reveals differences between human choices and AI-simulated users, with implications for agent evaluation and interface design."
category: "research"
tags: ["AI agents","Human-computer interaction","AI evaluation","User simulation","Agent design"]
draft: false
image: "/images/ai-agent-clarifying-question-choices-cover.webp"
imageAlt: "A person faces four glowing branching paths with different landscapes."
source: "https://arxiv.org/abs/2612.49042v1"
sourceName: "Asking or Confirming? (arXiv working paper)"
---

Suppose an AI coding assistant is about to redesign part of your website. It offers three choices, labels one as recommended and waits for your approval. You may agree because the suggestion is excellent, choose an alternative because it fits your needs better, or type something the assistant did not anticipate. A realistic evaluation of that assistant should reflect all three possibilities.

A [December 30 working paper](https://arxiv.org/abs/2612.49042v1) from Zihan Chen and colleagues examines exactly this kind of interaction. Instead of measuring only whether an agent knows when to ask for clarification, the researchers studied what happens next: how people answer its multiple-choice questions and whether language models can realistically stand in for those people during testing.

## Developers and everyday users answer differently

The team extracted 21,289 questions from two interaction logs. SWE-chat contributed 11,026 questions posed to 443 developer identities, some identified through their repositories; Agent Arena contributed 10,263 questions posed to 2,838 general users. The first setting mainly involved coding agents working on developers' own projects, while the second involved a much wider range of tasks, including writing and planning.

Taking both button selections and typed answers into account, developers endorsed the assistant's first suggestion in 59% of questions, supplied a different direction in 31% and left 10% unresolved. General users were less likely to adopt the first proposal: 33% confirmed it, 46% redirected the assistant and 21% left the decision open.

<figure class="section-figure">
  <img src="/images/ai-agent-clarifying-question-choices-section-01.svg" alt="Of developers' questions 59 percent confirmed, 31 percent redirected and 10 percent remained open; for general users shares were 33, 46 and 21 percent." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix chart of the paper's Section 4.1 results. The outcome includes interpreted written replies as well as button clicks; each row uses rounded reported percentages.</figcaption>
</figure>

These findings are descriptive. The groups used different interfaces, agents and tasks, and the developer group frequently saw an explicitly marked recommendation. We cannot infer that programming experience itself causes the difference.

Within the developer data, the recommended label was associated with more selections of the top answer even in comparisons within a single call. But the recommendation was not randomly assigned. The agent might have marked an option because it was objectively sensible, so the relationship is not direct evidence of manipulation or coercion.

## Simulated users seldom leave the menu

A crucial part of modern agent research involves using another language model to simulate the user. This allows a development team to test many conversations without recruiting people for each one. The difficulty is ensuring that the simulated users behave like people with varied goals.

Researchers replayed a sample of the logged questions to Claude Haiku 5.5, Claude Sonnet 5.6 and Claude Opus 5.6, asking the models to respond from the user's position. Real developers left the menu, by typing a response or providing none, on roughly 17% of the sampled questions. For general users the figure was 34%.

The primary simulations almost always selected a listed answer: their off-menu rates did not exceed 4%. The difference reflects something more subtle than obedience to the first option. Among respondents who selected from the menu, Opus's preferences were much closer to human choices than its overall behavior suggested.

<figure class="section-figure">
  <img src="/images/ai-agent-clarifying-question-choices-section-02.svg" alt="Sampled developer questions: humans leave the menu on about 17 percent, Claude Haiku, Sonnet and Opus on 2 percent each. General users: humans 34 percent, Haiku 2, Sonnet 4, Opus 3 percent." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix visualization based on the paper's Figure 2 and Table 5. The bars compare typing or giving no answer in the sampled questions against the primary simulated-user runs.</figcaption>
</figure>

That distinction matters for evaluating agents that are supposed to discover a person's missing requirement. A synthetic user who always chooses a button cannot exercise the scenario where none of the assistant's suggestions is acceptable. A benchmark may reward a question for seeming helpful even though a human might have rejected its entire framing.

## Better testing means modelling more than one decision

The authors explored asking models for probabilities of different responses rather than making them choose a single response. They also investigated a two-stage approach: first estimate the chance a user will depart from the menu, then model the selection among available buttons. Opus's probability forecasts were more informative about which listed option a person would select than about whether the person would leave.

The paper also found that decisions can be related across questions displayed together. On calls containing multiple questions, general users selected an option for every question or for none in 85% of the sampled calls. Treating those responses as independent can produce an inaccurate picture of behavior.

These experiments suggest that simple comparisons deserve a place beside sophisticated simulations: compare performance with a rule that always takes the first choice and with empirical answer frequencies. The researchers provide [the code and answer-rate tables](https://github.com/ZihanChen1995/asking-or-confirming) for further testing.

<figure class="section-figure">
  <img src="/images/ai-agent-clarifying-question-choices-section-03.svg" alt="An agent question branches into the user&#x27;s decision whether to stay on the menu, then either typed/no answer or selection among the listed options." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix illustration of the two-decision approach examined by the researchers.</figcaption>
</figure>

## What AI product builders can take from this

A better clarification interface should keep custom responses visible, distinguish a preference question from an authorization request, and recognize that an unanswered question is not a yes. It should present meaningful alternatives without implying that users must choose from them. If an action requires explicit permission, the agent still needs it regardless of how likely a model predicts agreement.

The analysis uses two existing logs and particular simulator configurations. It does not tell us which menu design always produces the best results. But it exposes a real measurement gap: asking many questions is not necessarily the same as discovering what people want.

<figure class="section-figure">
  <img src="/images/ai-agent-clarifying-question-choices-section-04.svg" alt="Two example screens separate a menu for report format with a custom answer from an explicit permission prompt for sending the report." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>An example of keeping a flexible preference menu separate from permission for an external action.</figcaption>
</figure>

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [Original research working paper](https://arxiv.org/abs/2612.49042v1)
- [Full paper and evaluation details](https://arxiv.org/pdf/2612.49042v1)
- [Authors' public code and data tables](https://github.com/ZihanChen1995/asking-or-confirming)
