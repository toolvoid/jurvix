---
title: "Loyal Puli 1.5: A 30B-Class AI Model in a 6.98 GB Download"
date: 2026-12-25T12:41:41+05:30
summary: "Loyal packs a text-only 30B-class AI model into a 6.98 GB download, but its license shuts out Anthropic and limits Claude integrations."
category: models
draft: false
image: /images/loyal-puli-1-5-ternary-model-cover-v2.webp
imageAlt: "A stack of model data becomes a compact set of compressed blocks."
---

Loyal AI announced [Loyal Puli 1.5](https://loyal.ai/puli1.5) on December 24: a text-only AI model you can download, with 27.85 billion parameters in a file set of about 6.98 GB. It matters if you want to run AI on your own hardware. Read the license first, because it names Anthropic, the company behind Claude.

> **What is a parameter?** It is a number the model learned during training. Think of billions of tiny dials, all set in advance.

*Disclosure: Claude helped draft this article from public documents; Jurvix did not use any Puli model weights or outputs. The license restrictions described below apply to the model and its outputs.*

## What changed

Puli 1.5 is a compressed and modified version of Meta's [Muse Glimmer 1.5 30B](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B). It updates the earlier Puli, which was built on an older Glimmer.

The main facts from [Loyal's model card](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B):

- **Size:** 27.85 billion parameters, marketed as a "30B" class model.
- **Download:** 6.98 GB on disk, described as 6.9 GB in the launch announcement.
- **Input:** text only. Meta's base model also reads images and video, but Puli 1.5 does not.
- **Context:** up to 131,072 tokens (131K). Tokens are the small pieces of text a model reads. A limit this high does not promise equal accuracy across the whole length.

## How does Loyal Puli 1.5 fit in 6.9 GB?

Most of the model's main weights are stored as one of just three values. This is called [ternary weights](https://en.wikipedia.org/wiki/1.58-bit_large_language_model). Some parts stay in higher precision.

> **What are ternary weights?** Instead of saving each dial with fine detail, the model saves many of them as down, off or up (-1, 0, +1), plus some scaling information.

![Diagram comparing a 55.74 GB 16-bit version with the 6.98 GB packed release](/images/loyal-puli-1-5-ternary-model-storage.svg)

Loyal lists 55.74 GB for a 16-bit version and 6.98 GB for the packed one, about one-eighth of the original size.

**6.98 GB is also not the RAM you need.** A running model needs extra working memory. Loyal reports peaks of about 9.6 GB on an Apple M5 Max and about 7.4 GB of GPU memory on an Nvidia H200, in short tests. These do not guarantee that an 8 GB laptop or graphics card will work.

## How good is it?

These scores come from Loyal. We have not tested the model, and we found no independent reproduction.

| Test (reported by Loyal) | Puli 1.5 | Full Muse Glimmer 1.5 |
|---|---|---|
| Multiple tool calls (Loyal's own test) | 91/100 | 92/100 |
| Customer-support simulation | 229/278 | 253/278 |
| Completing support tasks | 248/374 | 306/374 |
| HumanEval+ (coding) | 136/164 | 154/164 |

A **tool call** is when a model asks an app to do something, such as search or look up an order. The app still has to run it safely.

Loyal reports that the first Puli scored 64/100 on the multiple-call test, so 91 is a big jump. But the full model scored higher on all seven tests Loyal compared. Loyal's figure of about 90% is an average of how much of the full model's score Puli kept. It does not mean "90% as smart".

## Matching the download to the runtime

<figure class="section-figure">
  <img src="/images/loyal-puli-1-5-ternary-model-explainer-v2.svg" alt="Four format rows list the packed Loyal runner at 6.98 GB, ternary GGUF at 7.6 GB needing a llama.cpp patch, standard GGUF at 16.9–29.6 GB, and vLLM needing around 56 GB extra disk for unpacking." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The vLLM figure measures extra disk rather than a downloadable file size; all routes have separate working-memory requirements. - Jurvix illustration.</figcaption>
</figure>

The formats are not interchangeable:

- **Loyal's packed files (about 6.98 GB):** need Loyal's own runner. Launch materials describe Apple silicon and Nvidia GPU options.
- **Ternary GGUF (7.6 GB):** needs llama.cpp with Loyal's patch.
- **Standard GGUF (16.9 GB to 29.6 GB):** works with recent ordinary [llama.cpp](https://github.com/ggml-org/llama.cpp), but is much larger. Details are on the [GGUF page](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B-GGUF).
- **[vLLM](https://docs.vllm.ai/en/latest/) route:** unpacks to 16-bit and needs about 56 GB of extra disk, plus enough GPU memory for the large version.

> **What is GGUF?** A [file format for storing AI models](https://huggingface.co/docs/hub/en/gguf) so that local apps can load them.

Loyal's model page listed no hosted provider when checked. Running it yourself still costs hardware and power.

## What does the license block?

Loyal's changes are under the [No Anthropic License v1.0](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B/blob/main/LICENSE-NAL.txt). Meta's base model stays under Apache 2.0 with Meta's usage policy. This restriction is Loyal's, not Meta's.

![Diagram showing that separate model choices can be allowed, while automated links with Anthropic products are not](/images/loyal-puli-1-5-ternary-model-license.svg)

**Section 11** says:

- Anthropic and its subsidiaries get no permission to use, copy, change or share the model, and others cannot do so on their behalf.
- You may not knowingly, directly or through someone else, connect it with any Anthropic product in an automated workflow. That includes one calling the other or processing its output.
- You may not give the weights to Anthropic or its products.
- You may not use the model, weights or outputs to train, fine-tune, distill, evaluate or otherwise improve an Anthropic product.
- An app **may** offer Puli and Claude as separate, independent choices, if it follows the rules above.

**Section 10** requires credit when you run the model or give others access, including private use. The wording is "Powered by [Model Name] by Loyal" for an original release, or "Based on [Model Name] by Loyal" plus the change for a modified one, with a link to Loyal where links work.

- **Apps and websites:** show it beside the model selector or output.
- **Command-line tools:** print it at startup or with each result.
- **APIs:** include it in response headers or metadata, and in the documentation.
- **Unattended runs:** record it in logs or result metadata.
- **Sharing the model:** include it in the documentation and model card.

You do not have to repeat the credit in exported text just because the model wrote it.

Because of these limits, "open weights with a restricted license" is a safer description than "open source". This is our plain-language reading, not legal advice.

The download shrinks by **48.76 GB** when you move from 55.74 GB to 6.98 GB. That saves roughly 87.5% of the original file size. To measure the trade-off, compare answers to the same prompts with the same software settings. A storage saving alone gives you no accuracy figure.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Loyal Puli 1.5 model card](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B)
- [Loyal Puli 1.5 GGUF release](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B-GGUF)
- [No Anthropic License v1.0](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B/blob/main/LICENSE-NAL.txt)
- [Repository files](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B/tree/main)
- [Meta Muse Glimmer 1.5 model card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B)
- [Earlier Loyal Puli model card](https://huggingface.co/LoyalAI/Loyal-Puli-30B)
- [Sulat's report with the launch announcement](https://news.sulat.com/2026/12/25/loyal-puli-1-5/)
