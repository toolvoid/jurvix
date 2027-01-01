---
title: "Universal Alphabet: How AI Models Connect Letters Across Different Writing Systems"
date: "2027-01-01T20:00:00+05:30"
summary: "A new study tests how AI models link letters across scripts, and finds that paired training text can help build those links in controlled experiments."
category: "research"
tags: ["Multilingual AI","Language models","Interpretability","Pretraining","Writing systems"]
draft: false
image: "/images/universal-alphabet-multilingual-ai-cover.webp"
imageAlt: "Different writing systems surround a luminous shared geometric representation."
source: "https://arxiv.org/abs/2612.50743"
sourceName: "Aadi Palnitkar, University of Maryland: The Universal Alphabet (arXiv preprint)"
---

How can a single AI model process words written in languages that use completely different characters? A study posted on December 31 offers one piece of the answer: a model can learn a shared internal representation for corresponding letters, even when they look nothing alike.

In [The Universal Alphabet](https://arxiv.org/abs/2612.50743), University of Maryland researcher Aadi Palnitkar examines the internal states of eight completed language models and follows several additional models through training. The finding is not that everything inside an AI is translated into English. It is that corresponding letters across scripts can partly share the way a model represents them.

## Testing letters by changing the model's hidden state

<figure class="section-figure">
  <img src="/images/universal-alphabet-multilingual-ai-section-01.svg" alt="A donor letter in Cyrillic supplies the direction for a hidden-state edit of an English word; the input stays apple, while the model is tested for the answer B." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix schematic of the study’s intervention. The edit happens inside the model rather than changing the written input.</figcaption>
</figure>

The experiment begins with a straightforward question: give the model a familiar word and ask it which letter comes first. Only words the untouched model can answer correctly enter the test. A model can process the word “apple” as pieces called tokens rather than as individual letters. Those tokens develop internal numerical representations as they travel through layers of the network.

Instead of replacing the actual text, the researcher adjusts the hidden state associated with the word. The adjustment follows a direction calculated from two letters presented separately, for instance the difference between the representations of Cyrillic letters corresponding to Latin A and B. For a successful swap, the model must now answer with B in the word's own writing system.

The direction is constructed from relative positions in the vector space, not from a single weight or a hard-coded alphabet table. Changes are made in layers between roughly 30% and 80% of the model's depth. Generated output tokens are not themselves edited. Random directions and wrong-letter directions are comparison tests: if those worked equally well, it would undermine the interpretation.

## The results span eight completed models

<figure class="section-figure">
  <img src="/images/universal-alphabet-multilingual-ai-section-02.svg" alt="Horizontal bar pairs show cross-script and within-script letter swap success for Mistral NeMo 12B, Qwen3 1.7B, OLMo 3 7B and Qwen3 14B. Across-script results range from 87.5 to 95.7 percent." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected results from Table 2 of the preprint; percentages measure changed first-letter answers, not translation accuracy.</figcaption>
</figure>

The completed models ranged from 1.7 billion to 14 billion parameters. Every one achieved at least 87.5% success when the letter direction came from one script and the target word from another. Mistral NeMo 12B achieved 95.7% across scripts and 98.5% within scripts. Qwen3 14B reached 87.5% across scripts and 92.5% within scripts. Random-direction controls ranged between 1.0% and 3.7% across the eight models, while wrong-letter directions rarely worked.

This gives a useful distinction. Similarity in a representation might reflect a coincidental pattern. But deliberately changing an internal state in a meaningful direction, and observing the predicted change, provides stronger evidence that the model uses that direction for the tested behavior.

The study also fitted a mathematical mapping between the internal representations of two different models using English words. When the researcher mapped a letter from one model into another, then constructed the swap direction there, the average result across 56 ordered model pairs was 90.2% success. This still requires a fitted map; the raw vectors are not necessarily interchangeable.

## Letter links emerge during training

<figure class="section-figure">
  <img src="/images/universal-alphabet-multilingual-ai-section-03.svg" alt="At training step 5,000 OLMo 3 7B succeeds 43 percent within a script and 5 percent across scripts. A 38-percentage-point gap illustrates the earlier development of within-script recognition." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Early-checkpoint values from the preprint. Finished-model experiments use a stricter evaluation and broader language set.</figcaption>
</figure>

A saved checkpoint is a snapshot of a model's weights during training. Examining checkpoints lets the researcher ask when relationships between scripts become usable instead of looking only at the final result.

At OLMo 3 7B's step 5,000, within-script swaps worked 43% of the time, versus just 5% between scripts. The difference is 38 percentage points. Five training runs with early checkpoints displayed this general pattern: the ability to change letters inside the same script arrived before the wider connections.

The researcher also noticed that early connections involving the Latin script tended to develop sooner. Examples of a word followed by its equivalent in another script in the training data correlated with the timing. However, coincidence and other differences in the underlying data cannot be ruled out just by observing saved checkpoints. To investigate a possible cause, the author trained smaller systems from scratch under controlled conditions.

## What paired text changes, and what remains unknown

<figure class="section-figure">
  <img src="/images/universal-alphabet-multilingual-ai-section-04.svg" alt="Two conceptual training conditions: English in Latin plus German in a separate cipher gives at most 3 percent cross-script success up to step 10,000; 20 percent paired documents yields at least 77 percent at step 3,000 in the tested 34-million-parameter seeds." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Controlled experiments use synthetic one-to-one cipher scripts, not real-world language corpora. Figures have different training steps and are not a matched speed comparison.</figcaption>
</figure>

In those smaller models, a second artificial script was created through a one-to-one recoding of letter-containing tokens. Simply putting English and German sentences in the same documents did not reliably connect their separate scripts: the success rate remained at most 3% through step 10,000 in the unpaired-language condition.

When 20% of documents instead repeated the same German sentences in both scripts, all the tested 34-million-parameter training seeds reached at least 77% cross-script swap success at step 3,000. Another experiment showed how two artificial scripts could become associated through separate pairings with Latin, without a document containing both artificial scripts.

That suggests a practical idea for multilingual training: carefully parallel examples, where the same content is written in more than one script, may help a model make useful connections. But this is not a demonstrated recipe for any real regional language. The controlled script substitutions preserve tokenization unlike actual languages; the method of extracting letters from the small models was chosen after looking at initial results.

The study is a preprint, and its mature-model experiments test first-letter answers, not translation quality, grammar, or an entire writing system. Some letters and scripts are underrepresented; logographic writing needs different tests. The finding gives a narrower but important insight into how language models bridge writing systems.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Aadi Palnitkar, University of Maryland: The Universal Alphabet (arXiv preprint)](https://arxiv.org/abs/2612.50743)
- [Complete preprint including methodology, results and appendix](https://arxiv.org/html/2612.50743v1)


