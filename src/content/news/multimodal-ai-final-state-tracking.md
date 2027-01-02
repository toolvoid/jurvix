---
title: "Why Multimodal AI Can Get Every State-Tracking Answer Right and Still Be Inconsistent"
date: "2027-01-02T09:16:00+05:30"
summary: "A graph experiment with seven vision-language models finds that changing the order of equivalent updates can alter their answer scores even when accuracy stays perfect."
category: "research"
tags: ["Multimodal AI","Graph reasoning","State tracking","Model reliability","AI benchmarks"]
draft: false
image: "/images/multimodal-ai-final-state-tracking-cover.webp"
imageAlt: "Two different sequences of graph connections lead to one identical final network."
source: "https://arxiv.org/abs/2612.51117"
sourceName: "Xu et al., State Tracking (research paper)"
---

Imagine giving an AI assistant two changes to a set of linked documents. If neither change depends on the other, reversing their order should not alter the resulting connections. A new study shows that a model can correctly identify the final connections while remaining unusually sensitive to the order of those changes.

In their [December 31 research paper](https://arxiv.org/abs/2612.51117), Zixiang Xu and colleagues report this hidden form of inconsistency in seven multimodal language models. The models process both visual and textual information. The research asks a specific question about their reliability: if different histories arrive at exactly the same state, do the models treat the correct answers equally?

The test offers a new way to assess AI tools designed to keep track of evolving information, beyond simply checking how often they give the right answer.

## Two histories, one network

<figure class="section-figure">
  <img src="/images/multimodal-ai-final-state-tracking-section-01.svg" alt="A four-node network with two missing connections is updated along two paths. Each restores the same two connections in reverse order to reach the identical complete network." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>An original diagram of the matched-history idea. Each path ends with the same six connections.</figcaption>
</figure>

A graph is a simple mathematical representation of a network. Nodes might stand for people, cities or documents, and edges represent connections between them. Adding a connection between two nodes changes the graph. The study uses this controlled setup because the correct final state can be calculated without asking another AI model to judge it.

The central experiment begins with four nodes, with two missing edges sharing a node. One history restores the first missing edge and then the second; the alternative restores them in reverse order. Both produce a complete four-node graph, where every possible pair is connected.

The model answers questions about that final network, such as how many connections a particular node has (its degree), or the fewest edges needed to travel between two nodes (shortest-path distance). An unchanged-property question acts as a comparison to separate sensitivity to the relevant update from a more general effect of rearranging words.

In the core test the graph appears as either an image or text, but the instructions and questions are textual. The researchers propose that an answer distribution should reflect the current network, not irrelevant differences in how it was reached. They call this final-state sufficiency.

## What a correct answer score can hide

<figure class="section-figure">
  <img src="/images/multimodal-ai-final-state-tracking-section-02.svg" alt="An illustrative example shows the correct option ranking first in both histories, with a large margin in the first history and a smaller margin in the second." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative scores, not experimental measurements. Accuracy records the same winning answer in each case, but the separation from the runner-up changes.</figcaption>
</figure>

Imagine a multiple-choice question where the correct answer is B. An AI gives B an illustrative probability of 0.8 and the next-best choice 0.16 in one history. It gives B 0.5 and the runner-up 0.4 in the other. Both count as correct on a conventional benchmark.

But the strongest answer is far more dominant under the first history: its probability is five times that of the runner-up, versus 1.25 times in the second. A tiny additional distraction could potentially matter more in the second case.

The paper measures complete candidate-answer log-likelihoods rather than asking the AI to describe its own confidence. A log-likelihood expresses how much probability a model assigns to the candidate's tokens. Subtracting the highest rival's score from the correct one's gives the correct-answer margin. A positive margin means that the correct candidate wins.

The investigators compare that margin between histories and subtract the corresponding shift for the unchanged-property control. This does not measure calibration (whether stated probabilities match actual accuracy), and it does not demonstrate what reasoning steps the AI consciously followed. It identifies a behavior missed by right-versus-wrong scoring.

## What seven models reveal

<figure class="section-figure">
  <img src="/images/multimodal-ai-final-state-tracking-section-03.svg" alt="Selected study results: Gemma-4-12B answered 366 of 384 prompts correctly, Qwen3.8-27B 361 of 384, and Qwen3-VL-8B 306 of 384. All seven models failed the statistical margin-equality test." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected core-study results. Accuracy denominators are prompts; changed-answer denominators are pairs. Source: Xu and colleagues, Table 1.</figcaption>
</figure>

The [authors' project page](https://xzx34.github.io/state-tracking-mllm/) provides model-level results for 384 prompts per model, organized into 192 paired comparisons. All seven models show a statistically detectable difference under the study's combined order-effect test.

Gemma-4-12B answers 366 of the 384 prompts correctly, with different winning choices in just four pairs. Qwen3.8-27B gets 361 correct and changes the winning choice in only one pair. Nevertheless, Qwen3.8-27B shows a measurable margin shift in its all-correct text shortest-path condition.

For the two primary models, Qwen3-VL-8B and Gemma-4-12B, there are eight combinations of model, input format and question type. Four combinations have no incorrect answers under either history; three of those four still show a supported margin difference.

This result matters precisely because it is not a list of obvious wrong answers. A successful average accuracy test can conceal the model's response to equivalent real-world inputs. The effect is also not uniform: the sign and size of the margin shift vary by model and condition.

## Can a system reduce its dependence on history?

<figure class="section-figure">
  <img src="/images/multimodal-ai-final-state-tracking-section-04.svg" alt="An event log goes into a state updater that maintains a current graph snapshot; a model receives the snapshot to answer queries. A separate test compares answers and margins under equivalent histories." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A possible system design inspired by the research, not an independently tested production architecture.</figcaption>
</figure>

For an application managing a live inventory or linked project records, one practical design is to maintain the actual database state outside the model. The AI receives the relevant current snapshot rather than having to reconstruct the whole state from a conversation. Test histories with irrelevant reorderings before trusting that system at scale.

There is cautiously encouraging evidence in the full [experimental report](https://arxiv.org/html/2612.51117v1). Giving the model an accurate final-state description reduced a related one-update contrast in three of four comparisons. This is not evidence that adding a summary eliminates the original two-update inconsistency.

The work also examines larger graphs and internal neural-network activations. Results extend to several larger graph families for Gemma, but the broader prespecified criterion across models, families and sizes was not met. Replacing activations near the answer position transferred much of the order-sensitive interaction; that effect was not selective enough to isolate a dedicated graph-state mechanism.

The study therefore should not be treated as proof that all multimodal AI systems forget their history or fail on everyday workflows. It provides a carefully defined evaluation target: test equivalent histories, compare more than the top answer, and verify important current facts against the underlying system.

## Sources

- [Research paper and detailed experiments](https://arxiv.org/abs/2612.51117)
- [Author project page and model-specific results](https://xzx34.github.io/state-tracking-mllm/)
- [Released research implementation and example prompts](https://github.com/xzx34/State-Tracking-MLLM)
