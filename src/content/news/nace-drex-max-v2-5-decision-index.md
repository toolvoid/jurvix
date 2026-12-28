---
title: "Drex Max v2.5 ties for first on a decision benchmark"
date: 2026-12-28T08:19:07+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Nace reports 80.7 on the Artificial Analysis Decision Index. The new version keeps the previous input price, but the size of each case matters."
category: models
draft: false
image: /images/nace-drex-max-v2-5-decision-index-cover-v2.webp
imageAlt: "A balance scale compares two branching decision paths."
---

[Nace](https://www.nace.ai/blog/drex-max-v2-5) reported a tie for first place on the Artificial Analysis Decision Index v2.1 for Drex Max v2.5. The December 24 model scored 80.7, placing it alongside Salesforce’s Koa Decisions (Preview) in the company’s account of the results.

The [model guide](https://console.nace.ai/docs/drex/guides/drex-max) describes a fairly specific kind of work. A caller supplies a case and a choice of answers. Drex assigns probabilities to the options. That makes the result relevant to a team deciding how to route incoming documents, while saying little about how well a system could write a long report.

## Why the announcement also says 81

Nace gives 80.7 in the headline material and rounds it to 81 in the comparison with version 2, which it lists at 77. Both descriptions refer to the same new result. The older rounded figure supports a comparison of about four index points.

For anyone planning a repeat comparison, the [model reference](https://console.nace.ai/docs/drex/reference/models) lists the explicit identifier `drex-max-v2.5`. It also lists the older `drex-max-v2`. Saving the identifier with each result makes the experiment easier to interpret later if the default model changes.

![Example API budget. 400 cases at 2,500 tokens. 1 million input tokens. Listed cost: $0.035](/images/nace-drex-max-v2-5-decision-index-guide.svg)

*Example API budget · Jurvix illustration*

## What 400 cases would cost

The published price for both versions is $0.035 per million input tokens. Suppose an invoice team sends 400 requests averaging 2,500 input tokens each, including formatting. That comes to one million tokens, or **3.5 US cents** at the listed rate. At 25,000 tokens per request, the same 400 decisions would cost 35 cents.

Images count towards the limit of 262,144 tokens for the whole request, alongside shared information, questions and decision markers. A team budgeting from the length of its questions alone could overlook the documents attached to each one.

A more consequential cost may be routing a disputed invoice for automatic processing. In a trial, separate those errors from unnecessary referrals to a person. An improvement in an overall index leaves open which of those two mistakes became less frequent for your documents.

## Probabilities can move even when the API stays the same

<figure class="section-figure">
  <img src="/images/nace-drex-max-v2-5-decision-index-explainer-v2.svg" alt="Probability scale from 0.80 to 1.00 with the 0.90 threshold. An illustrative old score of 0.88 is routed to human review, a new score of 0.92 goes above the threshold." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Fictional business policy example from the article, not measured benchmark output. - Jurvix illustration.</figcaption>
</figure>

Nace's [upgrade documentation](https://console.nace.ai/docs/drex/guides/drex-max) says versions 2 and 2.5 accept the same request format and return the same answer structure. It warns that the probability values themselves may change, and that the token counts for the same request can differ between the two versions.

This matters to an application that automatically clears cases above a threshold. Consider a fictional policy that refers cases scoring below 0.9 to a person. A case moves from 0.88 on the old model to 0.92 on the new one. The response remains valid JSON, but the operational decision changes. Neither number tells the team whether the underlying case was correctly classified.

A migration should therefore compare the fraction of correct decisions at the chosen threshold, including the number of cases referred for manual review. A smaller referral queue is valuable only if it does not introduce unacceptable errors. The score on Artificial Analysis is a useful starting point for model selection; the decision threshold on a particular business's records remains a local choice.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Nace release announcement](https://www.nace.ai/blog/drex-max-v2-5)
- [Version dates, limits and rates](https://console.nace.ai/docs/drex/reference/models)
- [Drex Max guide](https://console.nace.ai/docs/drex/guides/drex-max)
