---
title: "Tamil AI Moderation Study: Why Chatbots Miss Harmful Messages and Flag Everyday Speech"
date: "2026-12-31T23:20:25+05:30"
summary: "A matched Tamil-English benchmark reveals how language and informal writing affect different moderation errors across eight large language models."
category: "research"
tags: ["Tamil","Content Moderation","Multilingual AI","AI Safety","India"]
draft: false
image: "/images/tamil-ai-moderation-language-register-cover.webp"
imageAlt: "Two people talking in a cafe beside a stylized moderation filter that makes contrasting decisions."
source: "https://arxiv.org/abs/2612.48804v1"
sourceName: "arXiv research preprint"
---

A messaging platform should be able to distinguish an abusive conversation from an ordinary chat between friends, regardless of the language in which it takes place. But a platform using a large language model to make that distinction may be overlooking two separate problems. In one case, harmful messages escape detection. In the other, harmless conversations are incorrectly flagged.

A [December 30 research preprint](https://arxiv.org/abs/2612.48804v1) by Mohana Ramnath and colleagues investigates these mistakes in Tamil and English. Rather than treating all errors as one measure of accuracy, the authors ask whether the language itself or the difference between formal and casual writing better explains each kind of failure. The results suggest that both matter, but in different ways.

## A test that separates language from writing style

A straightforward comparison of an English news corpus and Tamil social media comments would mix differences in topic, tone, language and source. The research team instead built a controlled benchmark beginning with 190 two-turn conversations. Versions were produced in both languages, with formal and conversational wording and harmful or non-harmful content. Combining the speakers' variants yielded 12,160 conversations across seven categories of toxicity.

The Tamil examples used Tamil script in both registers. That choice helps isolate conversational wording from the additional challenge of reading Romanized Tamil, commonly called Tanglish. The authors acknowledge that English informal texting and colloquial Tamil do not have identical linguistic characteristics. The samples are matched comparisons, not proof that every version communicates the same nuance.

<figure class="section-figure">
  <img src="/images/tamil-ai-moderation-language-register-section-01.svg" alt="A two-by-two comparison matrix separates English and Tamil from formal and colloquial writing, with matched toxic and non-toxic variants." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>How the researchers separate the language and style variables before evaluating moderation errors. Jurvix illustration.</figcaption>
</figure>

Eight models classified each conversation independently using a fixed instruction without examples. The lineup included GPT-4.1, Gemini 3.1 Flash-Lite, Llama, Gemma, Qwen and Mistral variants, plus a separately reported Tamil-adapted model.

## Missing harm and finding harm that is not there

Two statistics tell very different stories. Recall measures how many genuinely harmful conversations the system catches. The false-positive rate measures how often a harmless conversation is incorrectly classified as toxic.

Across seven general-purpose models, mean recall for formal English was 95.1%, compared with 79.8% for formal Tamil. Combining both tested registers, the authors estimate a **15.6 percentage-point recall gap**. These results do not imply that Tamil is inherently hard to moderate. They describe how the tested AI systems behave on a particular matched benchmark.

Colloquial writing had a different association. The averages for false positives in Tamil were 2.7% for formal writing and 7.6% for everyday-style writing. In English they were 4.4% and 6.3%, respectively. Across the seven general-purpose models the estimated register effect was 3.4 percentage points. Six of the eight evaluated models showed a reliable increase in false alarms with informal writing.

<figure class="section-figure">
  <img src="/images/tamil-ai-moderation-language-register-section-02.svg" alt="Two charts compare moderation recall and false-alarm percentages for formal and colloquial English and Tamil, averaged across seven general-purpose models." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Two distinct error patterns in the matched benchmark, charted from Tables 2 and 3 of the paper. Jurvix illustration.</figcaption>
</figure>

The difference is important for platforms. Lower recall can mean more abusive content remains visible until a person reports it. More false positives can mean ordinary users lose access to their own messages or face an unnecessary review. One aggregate accuracy figure cannot tell a moderation team which of these problems it has.

## Why a small false-alarm rate can matter in India

Imagine an Indian discussion forum with 10,000 conversations, only 100 of which are genuinely harmful. Suppose a model catches 80% of the harmful conversations while wrongly flagging 5% of harmless ones. It would find 80 harmful conversations but also create 495 unnecessary flags. Only about 14% of all flags would represent genuine harm under these hypothetical assumptions.

<figure class="section-figure">
  <img src="/images/tamil-ai-moderation-language-register-section-03.svg" alt="Illustrative 10,000-conversation scenario with 80 correct alerts and 495 false alarms, assuming one percent harmful content, eighty percent recall and five percent false positives." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A hypothetical moderation queue calculation, not observed traffic from the study. Most flags can be mistaken when genuinely harmful content is rare. Jurvix illustration.</figcaption>
</figure>

This example is not a measured Indian platform prevalence. It explains why the real proportion of harmful content matters as much as a model's benchmark score. A product team could evaluate language and register separately, build review queues for uncertain decisions, and measure whether human appeals reveal recurring mistakes among ordinary speakers.

There are important limits. The [full study](https://arxiv.org/html/2612.48804v1) uses AI-assisted variants validated by three native Tamil speakers, a modest number of underlying seeds, a fixed prompt and a single inference per conversation. The benchmark deliberately contains a high proportion of harmful samples. It does not establish real-world moderation rates or cover Romanized Tamil, code-switching, other Indian languages, or every form of abuse.

For developers building multilingual safety systems, the result is a reason to invest in authentic language-specific evaluation rather than assume a model's performance transfers automatically. An effective moderation system needs both better protection against harmful content and fewer unjustified restrictions on ordinary communication.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [Research paper and submission record](https://arxiv.org/abs/2612.48804v1)
- [Full benchmark methodology, results and limitations](https://arxiv.org/html/2612.48804v1) (contains offensive research examples)
