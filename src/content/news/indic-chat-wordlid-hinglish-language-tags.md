---
title: "Indic Chat WordLID spots language changes within a line"
date: 2026-12-27T14:33:09.425Z
updated: 2026-12-28T12:29:46+05:30
summary: "A 140-million-parameter model tags words in mixed Indian chats. New examples show where Hindi written in Latin letters can confuse it."
category: models
image: /images/indic-chat-wordlid-hinglish-language-tags-cover-v2.webp
imageAlt: "Colourful segmented speech bubbles and a pattern-recognition prism evoke identifying different languages within a chat."
draft: false
---

An app reading “kal meeting hai” aloud faces a choice in the middle of the sentence. It might want Hindi pronunciation for the first and last words and an English voice for the one in between.

*Original cover illustration by Jurvix.*

The developer of [Indic Chat WordLID Small](https://huggingface.co/altslate/indic-chat-wordlid-small) added examples of the current model’s output on [December 27, 2026](https://huggingface.co/altslate/indic-chat-wordlid-small/commits/main). One warning matters for Indian developers. When people write Hindi using English letters, the model often labels those words as Urdu.

## What comes back from the model?

The software gives each word a language tag. The developer built it on [mmBERT-small](https://huggingface.co/jhu-clsp/mmBERT-small), a model with about 140 million parameters. Its job is to label an existing message. A separate program would need to produce the voice or write a reply.

In the opening example, a Hindi speaker might tag “kal” and “hai” as Hindi and “meeting” as English. That’s our suggested reading. Jurvix hasn’t run the model on this sentence.

![One message, two languages. Kal: Hindi in this example. meeting: English. hai: Hindi in this example](/images/indic-chat-wordlid-hinglish-language-tags-guide.svg)

*Jurvix diagram based on Developer examples and scores.*

Both Hindi and Urdu speakers use words such as “kal”. The spelling in Roman letters can give very little information about what a speaker intended. The author suggests grouping the two labels for some uses involving Hindi and English written in Latin letters.

## Why did one score rise while another fell?

The developer says earlier training material included examples whose origins were hard to trace. The newer training process removes those inputs. For [COMI-LINGUA](https://huggingface.co/datasets/LingoIITGN/COMI-LINGUA), the developer also reports removing about 7,500 training sentences that matched the test split.

The reported score across Hindi and English rose from 0.899 to 0.905. Accuracy on a separate set of chat messages fell from 95.3% to 94.4%. The author points to messages entirely in English as a source of difficulty. The rules used to label that test also favour the earlier approach in some cases.

## Where should a speech team listen for mistakes?

Try the same sentence twice, once in Roman letters and once with the Hindi words in Devanagari. Listen for unwanted voice changes at the boundaries. A mistaken tag on a name could be more distracting than several disagreements on words that sound alike in both languages.

The model card lists Apache 2.0. The speech example illustrates a possible use of the tags.

## A smaller download has a language-specific trade-off

<figure class="section-figure">
  <img src="/images/indic-chat-wordlid-hinglish-language-tags-explainer-v2.svg" alt="The ONNX file goes from 563 MB to 142 MB. Reported word accuracy for full and eight-bit precision is 94.7 and 94.4 percent on chat mix, and 90.8 and 87.1 percent on COMI-LINGUA." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The developer’s two 1,000-example samples show different accuracy changes; this is not a pronunciation test. - Jurvix illustration.</figcaption>
</figure>

The [model card](https://huggingface.co/altslate/indic-chat-wordlid-small) offers two ONNX files. Its full-precision file is 563 MB; the eight-bit version is 142 MB. That is 421 MB less to download, a reduction of about 75%.

The developer's comparison on the first 1,000 test-mix chat messages reports word accuracy of 94.7% for full precision and 94.4% for eight-bit. On a separate first-1,000-sentence sample of COMI-LINGUA, where Devanagari news text is common, the corresponding figures are 90.8% and 87.1%. That is a 3.7 percentage point difference on the latter sample.

For a lightweight Hinglish messaging app, the smaller file may be worth evaluating first. A news or education app reading Devanagari has more reason to test the larger version. Those are distinct workloads, and the reported comparison cannot establish pronunciation quality in either; it measures the tags before a speech system uses them.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Developer examples and scores](https://huggingface.co/altslate/indic-chat-wordlid-small)
- [December 27 revision history](https://huggingface.co/altslate/indic-chat-wordlid-small/commits/main)
- [COMI-LINGUA dataset](https://huggingface.co/datasets/LingoIITGN/COMI-LINGUA)
- [Base language encoder](https://huggingface.co/jhu-clsp/mmBERT-small)
