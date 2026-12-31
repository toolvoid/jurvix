---
title: "DeNoM Helps AI Tell Apart Things With the Same Name in Knowledge Graphs"
date: "2026-12-31T09:09:01+05:30"
summary: "A new benchmark exposes how graph-based retrieval can combine facts about unrelated entities sharing a name. DeNoM separates mixed evidence and improves three tested GraphRAG systems."
category: "research"
tags: ["GraphRAG","Retrieval augmented generation","Knowledge graphs","Entity disambiguation","AI research"]
draft: false
image: "/images/denom-graphrag-entity-disambiguation-cover.webp"
imageAlt: "An apple and a laptop with branching blue and red networks that separate two meanings."
source: "https://arxiv.org/abs/2612.48147v1"
sourceName: "DeNoM and PolysemyQA research preprint"
---

Ask a search assistant which products Apple introduced recently, and it will probably know you mean the technology company rather than an orchard. But when a document retrieval system constructs a graph from thousands of texts, it can merge the same word into a single entity. Later, when the language model asks the graph for evidence, seemingly useful connections may point to a different subject altogether.

In a [December 30 research preprint](https://arxiv.org/abs/2612.48147v1), Chenfeng Xu and colleagues investigate this hidden source of errors in graph-based retrieval-augmented generation (GraphRAG). Their proposed plug-in, DeNoM, separates mixed entities and filters evidence based on the specific question. They also introduce PolysemyQA, a benchmark intended to reveal whether an AI system wrongly combines facts about different entities that share a name.

## Why a knowledge graph can become misleading

Traditional retrieval-augmented generation finds relevant passages in a document collection and provides them to a language model. Graph-based approaches can also represent connections: a company has a founder, a founder worked at another company, or a product depends on a component. These connections may help an AI answer questions that require following several pieces of evidence.

But a graph constructed from textual mentions may merge nodes with the same or similar labels even when their underlying meanings differ. As an illustrative example, two documents might mention Apple: one describes the company's electronics, while another describes the fruit's growing conditions. If their relationships are stored under a single entity, the graph can accidentally combine unrelated information.

Simply reranking an entire node may not solve this problem. Keeping the mixed node preserves the needed facts but also the irrelevant material. Dropping it can remove information required for the correct answer.

<figure class="section-figure">
  <img src="/images/denom-graphrag-entity-disambiguation-section-01.svg" alt="A conceptual graph connects the shared Apple label with electronics and fruit facts; DeNoM separates the node into Apple company and apple fruit, retaining the matching concept when asked about hardware." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix example of mixed entity evidence and concept separation. Apple is an illustrative example, not a reproduced question from the researchers' dataset.</figcaption>
</figure>

DeNoM instead groups descriptions associated with the original node by meaning. It uses vector representations and hierarchical clustering to place related descriptions together, then assigns their associated facts and original passages to distinct nodes. A filtering step uses the question's context to choose relevant nodes and remove unrelated evidence from the initially retrieved material.

The team evaluates three different selection approaches: one uses graph connectivity, another applies a trained semantic reranker, and a third asks a language model to select relevant concepts using the question. This makes the proposal an addition to the graph retrieval pipeline, rather than training an entirely new answering model.

## A test built around ambiguous names

PolysemyQA starts with disambiguation pages from Wikipedia and includes articles about distinct meanings of the same names and their linked topics. It contains 1,659 questions. The researchers set aside 330 to select method parameters and used the remaining 1,329 for testing.

The test includes 303 reasoning questions, 366 comparison questions and 660 traps. A trap identifies the intended entity but requests a fact available only for another same-name entity. Such questions probe whether the answering system can recognize what the evidence actually supports instead of confidently assigning a fact to the wrong subject. The authors use an LLM-based evaluator and compare answers with reference responses.

## The measured improvements are real but incomplete

The [paper's Table 2](https://arxiv.org/html/2612.48147v1) reports improvements for all three retrieval pipelines when DeNoM is added. LightRAG went from 27.01% overall accuracy to 36.72% with generative filtering. KG2RAG increased from 33.03% to 40.93% using the semantic reranking variant, and LinearRAG improved from 33.63% to 37.92% with generative filtering.

<figure class="section-figure">
  <img src="/images/denom-graphrag-entity-disambiguation-section-02.svg" alt="PolysemyQA overall accuracy: LightRAG 27.01% to 36.72%, KG2RAG 33.03% to 40.93%, LinearRAG 33.63% to 37.92%, with the best reported DeNoM filtering variant for each." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Table 2 results for each base method versus its best overall DeNoM variant. The test combines reasoning, comparison and trap questions; gains do not mean every ambiguity is resolved.</figcaption>
</figure>

The strongest of those three enhanced overall scores is still below 41%, which shows the difficulty of the deliberately ambiguous collection. The authors also report gains on sampled general question-answering datasets, but the benchmark was developed around Wikipedia, and the specific comparisons used GPT-4o-mini for answer generation. A private company graph based on product manuals or customer records may behave differently.

## What this means for real retrieval systems

For anyone building enterprise search, the study suggests checking whether an apparently well-connected knowledge graph really represents the right entities. Distinct people may share a name, two sites may share the same location label, and internal product abbreviations may have multiple meanings.

One useful evaluation is to seed a test collection with pairs of same-name records whose facts must remain separate. Then check both whether the assistant retrieves the appropriate evidence and whether it can say the requested information is unsupported. If the system fails, improving the answer prompt alone may not be enough. DeNoM's contribution is to target the underlying organization of the evidence, not just the final response.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Original research preprint](https://arxiv.org/abs/2612.48147v1)
- [Full paper, methodology and tables](https://arxiv.org/html/2612.48147v1)

