---
title: "SuperMem Gives AI Agents a Long-Term Memory for Text, Photos, Audio and Video"
date: "2027-01-01T20:00:00+05:30"
summary: "SuperMem stores related messages and original media together, improving evidence retrieval across nine agent-memory benchmarks without retraining the answer model."
category: "research"
tags: ["SuperMem","AI agents","Long-term memory","Multimodal AI","Retrieval"]
draft: false
image: "/images/supermem-multimodal-agent-memory-cover.webp"
imageAlt: "Editorial illustration of linked memory clusters holding photographs, conversation notes, sound and film frames."
source: "https://arxiv.org/abs/2612.51000"
sourceName: "SuperMem research preprint"
---

A personal AI might remember that you discussed a broken appliance last month, but forget the photograph that actually showed the fault. Another agent might recall a transcript of a meeting but miss information visible only on a slide. Keeping more text in a conversation does not automatically solve either problem.

SuperMem, described in a [December 31, 2026 research preprint](https://arxiv.org/html/2612.51000v1), proposes a memory system that keeps original media connected to the conversation or event in which it appeared. In the authors' evaluation across nine benchmarks, it achieved the highest average score among the tested memory systems on each of three answer models. Its average advantage over the best alternative was 9.5 points.

## Why SuperMem keeps the original evidence together

<figure class="section-figure">
  <img src="/images/supermem-multimodal-agent-memory-section-01.svg" alt="One episode contains separate memory units, each containing text and linked original photo, audio or video data. Retrieval can return the complete unit instead of just its summary." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix conceptual schematic based on the paper's two-level memory structure.</figcaption>
</figure>

A language model has a finite context window, meaning it can process only a certain amount of information during an answer. Long-term memory stores information separately and finds useful pieces when a new question arrives. This can avoid sending an entire conversation history to the model every time.

A common design represents an image or sound recording using text descriptions. That can help search, but its description might not mention the specific detail a later question asks for. Storing media as completely independent entries has a different risk: the related conversation and files can be separated during retrieval.

SuperMem organizes data as a nested hypergraph. A hyperedge connects a group of items instead of relating only two nodes at a time. In this system, a unit groups text with representations of its own media and keeps the underlying original files available. A higher level groups those units into the broader episode, such as a conversation or recording.

For example, a hypothetical appliance repair episode could hold the owner's description, a photo of a damaged cable and a follow-up recording inside related memory units. Finding the relevant message can also bring back the attached photograph. It is a retrieval architecture, not a modification of the answer model's internal weights.

## Why matching an image is different from matching a sentence

<figure class="section-figure">
  <img src="/images/supermem-multimodal-agent-memory-section-02.svg" alt="A text question is compared against text, image and audio evidence separately. Author-reported median similarities are 0.61, 0.36 and 0.60 respectively; stronger-than-median media matches contribute to the final ranking." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative retrieval flow and reported median similarities (Section 4.5), not percentages or probabilities.</figcaption>
</figure>

To rank notes and files, an embedding model represents their content as numerical vectors. A similarity score estimates whether two representations are related. But the scores for different media types are not necessarily comparable. The paper reports median similarity values of 0.61 for text, 0.36 for images and 0.60 for audio in its retrieval experiment.

Instead of treating the lower image scale as evidence that an image is irrelevant, SuperMem calculates a media contribution relative to the median for that media type on the current question. Only positive differences increase the score. As a result, a comparatively strong image match can help the unit compete with text.

The retrieval process first narrows the candidate episodes and then ranks their units. A threshold can prevent weak evidence from being sent. The system returns text and, where supported by the answer model and within configured limits, relevant original files. An unanswered query is still possible when evidence is absent, ranked incorrectly or misunderstood by the model.

## What nine memory benchmarks actually showed

<figure class="section-figure">
  <img src="/images/supermem-multimodal-agent-memory-section-03.svg" alt="Nine-benchmark average scores: GPT-OSS 20B SuperMem 33.3 versus best baseline 28.2; Qwen3.7 Flash 39.2 versus 26.3; Gemini 2.5 Flash-Lite 39.9 versus 30.1." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Author-reported Table 2 averages combine F1 and accuracy metrics across benchmark types.</figcaption>
</figure>

The researchers tested three groups of tasks: text conversations, image and document evidence, and streams containing multiple media types. The same underlying embedding model and shared evaluation setup were used for comparisons with 13 memory methods. Each of the nine benchmarks had 128 test questions according to the authors' [implementation repository](https://github.com/LHRLAB/SuperMem).

GPT-OSS 20B averaged 33.3 with SuperMem versus 28.2 for its strongest baseline. The corresponding scores were 39.2 versus 26.3 for Qwen3.7 Flash and 39.9 versus 30.1 for Gemini 2.5 Flash-Lite. Calculating those differences gives 5.1, 12.9 and 9.8 points, or approximately 9.3 points using the displayed rounded figures and per-backbone best baseline. The abstract's 9.5-point margin refers to comparison with the strongest single baseline on average across models.

These are averages of different evaluation metrics, not the probability of answering any real personal question correctly. For the Gemini configuration, removing the stored native media representations reduced the multimodal-block score by 21.7 points. That supports the importance of original media in this setup.

## Remembering revisions without keeping endless copies

<figure class="section-figure">
  <img src="/images/supermem-multimodal-agent-memory-section-04.svg" alt="Repeat writes merge into an existing memory, revisions retain the older unit as history, and new information creates a new unit. At eight repeat writes, LoCoMo held 272 units with consolidation versus 2,176 without it." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix schematic and reported example from Section 4.6; intentionally retained history is not a deletion policy.</figcaption>
</figure>

SuperMem also attempts to avoid an overlooked problem: seeing the same content many times. Repeated material can dominate a search and leave less room for other clues. Exact repetitions merge rather than forming new independent entries. Certain conflicting numerical statements supersede older entries, which remain available for historical questions.

In repeated-write tests, the authors report that the LoCoMo store retained 272 units with consolidation, while the version keeping every write reached 2,176 after eight repetitions. Across three tested datasets, the system without consolidation lost 26.4 points of recall at five retrieved units on average.

This behavior is useful for a changing project history, but it is not a complete privacy or data-deletion system. The tested mechanism deliberately keeps superseded evidence. Real assistants need explicit retention limits and removal controls for sensitive files. Storage and embedding expenses still matter: no additional language-model call for a memory write does not mean all processing is free. The published quick start uses OpenRouter-hosted models for embeddings and answers, not a verified entirely offline setup.

SuperMem's public repository gives developers a way to study the implementation. Its reported improvements are promising, while production reliability, security and long-term resource usage still require independent evaluation.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [SuperMem preprint](https://arxiv.org/abs/2612.51000)
- [Full technical paper, including methodology and evaluation tables](https://arxiv.org/html/2612.51000v1)
- [Official implementation and benchmark instructions](https://github.com/LHRLAB/SuperMem)
