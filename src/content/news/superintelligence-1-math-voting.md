---
title: "Superintelligence 1 gets 18.95% in a single maths try"
date: 2026-12-27T14:33:08.426Z
updated: 2026-12-28T12:29:46+05:30
summary: "The small model’s score rose to 23.58% with eight attempts and a vote. Its December update helps explain what one answer can tell a learner."
category: models
image: /images/superintelligence-1-math-voting-cover-v2.webp
imageAlt: "Eight illustrated answer slips gather around a ballot box and a geometric maths puzzle."
draft: false
---

[Superintelligence 1](https://huggingface.co/plasmova/Superintelligence-1) has 72.9 million parameters and a name that might lead a learner to expect a dependable maths tutor. The developer’s own results show how often the system missed a school arithmetic question on its first attempt.

*Original cover illustration by Jurvix.*

The [version 1.1.0 release](https://github.com/CyberTofue/Superintelligence-1/releases/tag/v1.1.0) is dated December 26, 2026. The [model repository](https://huggingface.co/plasmova/Superintelligence-1/commits/main) records its creation on December 25 UTC. The project says it trained the underlying model from scratch on 20 billion tokens, the small pieces of text a model processes.

## What happened when it got eight chances?

The developer reports 18.95% correct on GSM8K, a collection of school maths word problems, with one attempt. That leaves **81.05% incorrect** in that evaluation.

With eight attempts and a vote among the answers, the reported score rose to 23.58%. The 4.63 percentage point improvement measures a different way of getting the final answer. If the model makes the same mistake repeatedly, voting can select the wrong result with a clear majority.

![What eight attempts buy. One answer: 18.95%. Eight votes: 23.58%. Gain: 4.63 points](/images/superintelligence-1-math-voting-guide.svg)

*Jurvix diagram based on Developer release results.*

Here’s an invented example. A pupil buys three notebooks at ₹40 each and pays ₹10 for delivery once. The bill is ₹130. A model that adds the delivery fee to each book arrives at ₹150. If five of eight attempts make that mistake, the vote returns ₹150 despite three correct attempts.

## How much did the update itself change?

The developer lists 17.51% for the previous single-attempt run. The gain to 18.95% is 1.44 percentage points. The improvement from voting on the latest build is therefore more than three times as large as the improvement between these two single attempts.

The project also reports 4% on MATH-500 in one try. Comparisons against larger models in the announcement draw on other evaluations whose prompts and scoring can differ.

## Where could a small lab use it?

The [training repository](https://github.com/CyberTofue/Superintelligence-1) gives researchers a way to examine how changing the number of attempts affects the answer. The code comes with an [Apache 2.0 licence](https://github.com/CyberTofue/Superintelligence-1/blob/master/LICENSE). A useful follow-up would count how often the correct answer appeared at least once but lost the vote. The published percentage alone can’t recover that count. Jurvix hasn’t repeated the evaluations.

## Small weights do not make repeated reasoning free

<figure class="section-figure">
  <img src="/images/superintelligence-1-math-voting-explainer-v2.svg" alt="A 100-question illustrative comparison shows 100 total attempts yielding around 19 correct answers, versus 800 attempts yielding around 24 correct with voting." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Approximation from reported 18.95% and 23.58% scores; no measured per-question latency is implied. - Jurvix illustration.</figcaption>
</figure>

A model with 72.9 million parameters would ideally require about 146 MB for 16-bit weights, before any software or conversation memory. Eight separate attempts can use the same loaded weights, but producing eight responses still requires additional processing. At equal response lengths, the generation work would be approximately eight times the single-attempt work, even if parallel execution changes the observed waiting time.

The developer's results also imply an illustrative efficiency comparison: for 100 questions, about 19 would be correct in one attempt and about 24 with voting, based on the published percentages. That is roughly five additional correct answers for hundreds of extra attempts, assuming every question receives all eight.

A researcher with a compact-model benchmark can decide whether this trade is worthwhile. A learner seeking reliable answers should not use the model name or small download as a substitute for evaluation and independent checking.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Developer release results](https://github.com/CyberTofue/Superintelligence-1/releases/tag/v1.1.0)
- [Model card](https://huggingface.co/plasmova/Superintelligence-1)
- [Training repository](https://github.com/CyberTofue/Superintelligence-1)
- [Upload history](https://huggingface.co/plasmova/Superintelligence-1/commits/main)
- [Apache licence](https://github.com/CyberTofue/Superintelligence-1/blob/master/LICENSE)
