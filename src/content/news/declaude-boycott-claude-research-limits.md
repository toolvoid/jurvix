---
title: "DeClaude Boycott: Who Gets Access to Claude’s Research Tools?"
date: 2026-12-24T22:55:49+05:30
summary: "Some researchers say they cancelled Claude subscriptions. The DeClaude debate centres on who gets research access, when users get a warning and who keeps the data."
category: industry
image: /images/declaude-boycott-claude-research-limits-cover-v2.webp
imageAlt: "An open research notebook and a locked document symbolize differing access."
source: https://www.anthropic.com/news/expanding-safeguards-ai-research
sourceName: Anthropic’s December 18 research policy
draft: false
---

Carnegie Mellon researcher Chenyan Xiong said he cancelled his research group’s [Claude](https://claude.com/) subscriptions. AI researcher Nathan Lambert shared a screenshot of his own cancellation. [Tom’s Guide reported both announcements](https://www.tomsguide.com/ai/claude/anthropic-facing-declaude-boycott-over-claude-opus-5-6-limits-and-secret-downgrades-to-older-ai-models) amid calls to **#DeClaude**, a boycott over Anthropic’s limits on AI research.

The dispute started before Claude Opus 5.6 launched. On December 18, [Anthropic announced restrictions](https://www.anthropic.com/news/expanding-safeguards-ai-research) on help with pretraining, the stage when a language model first learns patterns from large amounts of data. Anthropic said its internal research models would keep access to capabilities it was limiting for outside users.

*Disclosure: Claude, made by Anthropic, helped prepare this draft about its maker. AI tools also helped edit the article and check public sources.*

## Why researchers objected

Imagine a university lab paying for a model to help compare two training methods. If a different model answers some of the questions, the lab needs to know which one produced each result. That can matter even if almost everyone else uses Claude for unrelated tasks.

Hugging Face CEO Clément Delangue [argued that the policy could concentrate power](https://www.livemint.com/ai/anthropics-claude-faces-boycott-calls-what-has-triggered-backlash-among-ai-researchers-controversy-explained-11797865910980.html) in fewer hands. A small lab and a large AI company can pay for the same public subscription, yet the company building the model can reserve capabilities for its own employees.

Anthropic argues that a discovery that makes training cheaper can spread quickly. It says it can test and contain discoveries made internally and slow down its own work if necessary. Critics question whether a company that benefits from an access gap should get to draw that line for everyone else.

## How big is the boycott?

The public posts document individual objections and reported cancellations. As of December 24, 2026, **we found no verified total for cancellations linked to #DeClaude**.

Jurvix could not independently verify search volume for “DeClaude” in India or worldwide. A hashtag, a poll or a screenshot cannot establish how many people searched for the term or how much revenue Anthropic lost.

## Why the June disclosure matters

On June 9, Anthropic disclosed a safeguard for some advanced AI development work in the Claude Fable 5 system card. Its [original wording, reproduced the following day](https://simonwillison.net/2026/Jun/10/if-claude-fable-stops-helping-you/), said users would get no indication when the safeguard affected their answers. A reader could learn that the policy existed and still have trouble telling which of their own results it affected.

On **June 11**, Anthropic [updated the system card](https://assets.claude.com/2f9323abbcc4abe219577539efe19a623c9ca2bd.pdf#page=2) and announced a visible switch to an earlier model for flagged requests. The company [apologised for its original choice](https://simonwillison.net/2026/Jun/11/anthropic-walks-back-policy/). In December, Anthropic again acknowledged that it had been wrong to trigger the safeguard silently.

For researchers, that history raises a practical question. If the tool changes during a study, can the team reconstruct which model answered each question?

## What access does Opus 5.6 provide?

In its [December 21 launch announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), Anthropic said **Opus 5.6** uses a filter for language-model pretraining research, including work on small models. In Claude apps, a flagged request can move to Opus 5.5 with a visible notice. [API developers](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) can configure fallback to a permitted model. Without a fallback, an API request may end in a refusal.

![In Claude apps, an Opus 5.6 request flagged by the pretraining filter switches to Opus 5.5 with a notice. Otherwise Opus 5.6 stays selected.](/images/declaude-boycott-claude-research-limits-flow.svg)

**Anthropic estimates that this Opus pretraining filter triggers in fewer than 0.1% of sessions.** The company gives no separate estimate for researchers working on pretraining, and the percentage says nothing about cancellations.

Sonnet 5.6 lacks this specific filter. Other safeguards still apply. Anthropic also says it limited certain research capabilities during training for both models. Those training decisions affect what each model can do before anyone sends a request.

For details on which tasks are affected, see [Jurvix’s Claude 5.6 explainer](/news/claude-5-6-what-is-blocked/).

## A licence proposal reached Bun

Some developers took their objections into software licensing. The authors of [MIT + NO CLAUDE](https://github.com/the-shop/mitnc) offer MIT-style permissions while excluding Anthropic and related parties. They describe the licence as source-available because the [Open Source Definition](https://opensource.org/osd) bars discrimination against particular people or groups.

On December 19, a contributor proposed changing [Bun](https://bun.com/)’s licence from MIT to MITNC. The project [closed issue #51331 as “not planned”](https://github.com/oven-sh/bun/issues/51331) on December 21. [Bun’s licence](https://github.com/oven-sh/bun/blob/main/LICENSE.md) still lists MIT terms. The issue provides no adoption count for the proposed licence.

## Who keeps the prompts and responses?

Anthropic designates Opus 5.6 as a **covered model**. Its [retention notice](https://support.claude.com/en/articles/15425996-data-retention-practices-for-covered-models) says the policy began on June 9. The question for a team switching to Opus 5.6 is which terms apply to its account.

- **Consumer plans.** Anthropic says the covered-model update leaves its consumer apps’ existing retention practices in place. Users should check their own chat settings.
- **Self-serve API access.** Anthropic normally retains Opus 5.6 API prompts and responses for 30 days. Anthropic or a cloud provider may retain data longer for legal reasons or when safety systems flag it.
- **Eligible organisations.** Anthropic says eligible enterprises with a legacy zero data retention agreement (ZDR) can retain ZDR for internal work and products whose users cannot prompt Claude directly. Availability depends on the provider, agreement and model. [Anthropic’s API retention guide](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention) explains the conditions.

[Enterprise Frontier Safeguards](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview) is a separate beta option for eligible organisations. On the Claude Platform, it puts encrypted safety data in storage the customer controls. Some cloud platforms handle this differently. A team with a client confidentiality agreement should confirm the model, workspace and storage arrangement before it submits client data.

Anthropic [says it excludes commercial inputs and outputs from model training by default](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training). Sharing feedback or giving permission can change that. Retention and training are separate decisions.

![Three questions for Claude users: when the app changes models, what training limits apply to both 5.6 models, and how long a workspace keeps data.](/images/declaude-boycott-claude-research-limits-three-changes.svg)

## Preserving the conditions of a research project

<figure class="section-figure">
  <img src="/images/declaude-boycott-claude-research-limits-explainer-v2.svg" alt="Two hypothetical work items, chart editing and feedback on a training method, are tested individually with non-sensitive material. Each record keeps the task and model that answers." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A comparison design from the article, not advice to bypass model safeguards or a test of the service. - Jurvix illustration.</figcaption>
</figure>

The published announcement describes restrictions by research task and model. It identifies no India-specific pretraining rule.

India’s [December 22 government review](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2353332&lang=2&reg=48) reports that nine startups had put 15 foundation models on [AIKosh](https://aikosh.indiaai.gov.in/). A team building a new language model has a different stake in this policy from a student using Claude to build a website. Anthropic says ordinary coding falls outside the intended scope of the pretraining filter, though mistakes are possible.

Before renewing a subscription, a research group can test a representative task using non-sensitive material and record which model answered. A team handling client data can ask its administrator to confirm the retention terms for the workspace it will actually use. Those checks give both teams a concrete basis for deciding whether to stay.

Take two colleagues working on the same paper. One needs help cleaning up a chart. The other wants feedback on a new training method. Record those tasks separately when comparing model access. A successful chart edit says little about whether the group can still complete the research step at the centre of the dispute.

*Cover: AI-generated editorial illustration by Jurvix.*
