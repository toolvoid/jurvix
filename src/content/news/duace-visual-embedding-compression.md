---
title: "DuaCE Reduces Visual AI Tokens by 90% Without Retraining"
date: "2027-01-01T20:00:00+05:30"
summary: "DuaCE compresses images before and after visual encoding. A research benchmark shows strong retrieval scores with only 10% of visual tokens."
category: "research"
tags: ["Multimodal AI","Embeddings","Visual tokens","Image retrieval","AI efficiency"]
draft: false
image: "/images/duace-visual-embedding-compression-cover.webp"
imageAlt: "A detailed visual mosaic transforms into a compact collection of colorful feature vectors."
source: "https://arxiv.org/abs/2612.50987"
sourceName: "Wen and colleagues (arXiv research preprint)"
---

Searching thousands of photographs or scanned documents with an AI system can require substantial processing time before any search is performed. Every image has to become a numerical representation that can be compared with a user's query.

A [December 31, 2026 research preprint](https://arxiv.org/html/2612.50987v1) from Hongli Wen and colleagues introduces DuaCE, a method that reduces the visual-token sequence entering a language-model backbone. On 24 selected multimodal embedding tasks using Qwen3-VL-Embedding 2B, an adaptive version achieved a mean score of 69.5 with 10% of the original visual-token budget, versus 74.1 without compression. It needs no retraining, but it is not a lossless method, and individual tasks are affected differently.

## Why searching with AI involves more than compressing a photo

<figure class="section-figure">
  <img src="/images/duace-visual-embedding-compression-section-01.svg" alt="A text search and a photo are independently encoded into matching vectors; their similarity ranks possible results." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual example of independent query and corpus embeddings. The target image's representation may be created before anyone searches for it.</figcaption>
</figure>

An embedding is an array of numbers encoding information about an input. For example, a [multimodal retrieval model](https://arxiv.org/abs/2601.04720) can place a picture of a bicycle and a written description of a bicycle close together in its representation space, even though the original inputs look completely different.

Suppose you have ten thousand photographs of furniture and want customers to find matching designs with a text search. The computer can encode images in advance, save their embeddings and later compare them with a new search embedding. The original photograph still exists. It is not replaced by an image generated from the numerical representation.

An image encoder divides an input into patches, processing them into visual tokens. Feeding an excessive number of tokens through the model costs computing resources. Methods that decide what to discard by looking at the other side of the search (such as a customer's future text query) cannot simply be applied when the entire photo collection must be encoded ahead of time.

DuaCE is designed around this independent encoding problem: make each representation cheaper without requiring the future matching input.

## How DuaCE keeps both broad context and small details

<figure class="section-figure">
  <img src="/images/duace-visual-embedding-compression-section-02.svg" alt="Illustrative 1,000 native tokens become 250 candidates through resizing and then 100 language-model visual tokens through detail selection and regional summaries." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Worked token-count example, ignoring grid rounding. Selected individual features and pooled regional features share the final 100-token target.</figcaption>
</figure>

The first stage works on pixels. It resizes images before the vision encoder, then the second stage reduces the resulting features before language-model processing. Resizing settings are calibrated for a task and the side being encoded, using 32 examples per setting in the authors' evaluation.

Why not just shrink a document to a tiny thumbnail? A street photograph may remain recognizable when reduced, while a restaurant menu might lose the numbers next to its food items. Removing information before encoding can be irreversible. The right balance depends on the information that a subsequent search needs.

DuaCE reserves positions in the reduced sequence both for selected individual tokens and for regional summaries. Selection favors complementary information instead of repeatedly keeping very similar features. Nearby remaining features are combined with weights intended to preserve local variation. This also preserves position information for downstream processing.

For a worked example, begin with 1,000 native visual tokens. A resized image might produce 250 candidates, and the second stage might retain 100 after selection and pooling. The total reduction at the language-model input is 90%, even though only 60% of the resized candidates are removed in the feature stage.

No model parameters need to be retrained. The adaptive configuration still needs calibration and integration; it is not a universal switch for every image model.

## The benchmark reveals where compression starts to hurt

<figure class="section-figure">
  <img src="/images/duace-visual-embedding-compression-section-03.svg" alt="Qwen3-VL-Embedding 2B mean scores over 24 tasks: dense 74.1, adaptive DuaCE 69.5 at 10% retention, 64.7 at 5% retention and 71.2 at 15%." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Author-reported Table 2 results. Overall is an average of 24 task scores, mixing Recall@1 and nDCG@5; it is not a single accuracy percentage.</figcaption>
</figure>

The researchers compared versions of DuaCE with nine token-reduction alternatives on 24 selected tasks in MMEBv2. In the Qwen3-VL-Embedding 2B experiment, the dense mean was 74.1. The adaptive version scored 69.5 at 10% retention and 64.7 at 5%. At 15%, its score reached 71.2.

At the 10% setting, 69.5 divided by 74.1 is approximately 93.8%. This describes the fraction of the baseline composite score retained, not the percentage of questions answered correctly. Image classification, image retrieval, image question-answer matching and localization use first-result recall; visual-document retrieval uses a ranking metric called nDCG@5.

The loss also depends on the category. Visual-document retrieval declined from 80.9 to 78.6, whereas localization went from 91.3 to 81.0. Finding the right region requires preserving spatial clues that a high-level summary may blur. A strong overall mean does not guarantee success when a search relies on one little label or small object.

## A 90% token reduction is not the same as a 90% latency reduction

<figure class="section-figure">
  <img src="/images/duace-visual-embedding-compression-section-04.svg" alt="Per-sample encoder pipeline times on the Qwen3 8B ArxivQA trace: dense 263.4 ms, adaptive DuaCE 87.7 ms at 12.5% token retention, 58.6 ms at 5%." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Author-reported Table 4 timings, A100 40GB, batch four. Excludes model loading and batch preparation; not the 2B accuracy experiment.</figcaption>
</figure>

The researchers separately timed Qwen3 8B on 48 ArxivQA records, using BF16 and a batch size of four on an NVIDIA A100. The dense encoder pipeline took 263.4 milliseconds per sample; adaptive DuaCE used 87.7 milliseconds at 12.5% retention. Dividing the first figure by the second gives approximately three times the speed in this particular timed operation.

The vision encoder, reduction operation and language model are included in this interval; model loading and batch preparation are not. It is not an end-to-end customer search measurement. The very aggressive 5% setting reached 58.6 milliseconds in the timed comparison, but the 2B accuracy results above illustrate why choosing the smallest budget based on speed alone would be premature.

A developer indexing a mixed library of images should compare retrieval quality on representative queries before applying aggressive compression across the corpus. Test detailed diagrams, tables and text-heavy pages as well as ordinary pictures. Keep the original files available and choose a higher budget for material that requires small details.

DuaCE suggests that the most useful token is not always the most obvious one. The payoff is making visual indexing more efficient while consciously controlling what useful information may be lost.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [From Pixels to Features: Rethinking Visual Compression for Multimodal Embeddings, full research preprint](https://arxiv.org/html/2612.50987v1)
- [Qwen3-VL-Embedding technical report](https://arxiv.org/abs/2601.04720)
- [Qwen3-VL-Embedding-2B official model card](https://huggingface.co/Qwen/Qwen3-VL-Embedding-2B)
