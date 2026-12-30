---
title: "TinyASR: Offline Hindi and Punjabi Voice Typing in a Tiny Download"
date: "2026-12-30T07:33:07+05:30"
summary: "The TelegramMessenger speech-recognition collection changed its license on December 29. Small language packs and published Indian-language benchmarks make it worth a closer look."
category: "models"
tags: ["Speech recognition","TinyASR","Open source","Indian languages","Edge AI"]
draft: false
image: "/images/tinyasr-offline-speech-recognition-cover.webp"
imageAlt: "An everyday smartphone transcribing speech locally, represented by a sound waveform transforming into a clean document on the device."
source: "https://huggingface.co/TelegramMessenger/TinyASR"
sourceName: "Telegram Messenger TinyASR"
---

For many people, the main obstacle to voice typing is not the microphone. It is the dependence on a network, or a language model that struggles with how they speak. TelegramMessenger's TinyASR collection targets this problem by fitting neural speech recognition into compact downloads of around 30 to 38 MiB per model, with support for 75 languages and script variants.

The project first appeared on December 17. Its [Hugging Face commit history](https://huggingface.co/TelegramMessenger/TinyASR/commits/main) shows a license update on December 29, and both the current model card and the [runtime repository](https://github.com/dkaraush/tinyasr) now specify Apache 2.0 for the released models. That is particularly relevant for developers considering embedding speech recognition directly in a mobile or desktop application.

## How does speech recognition fit in such a small download?

Automatic speech recognition (ASR) produces written text from existing audio. It is different from text-to-speech, which generates new audio from words, and from a large language model that answers questions about what you said.

TinyASR runs quantized speech models, so numerical weights use a compact four-bit representation. The runtime is implemented in Rust with CPU acceleration paths, and supports browser execution through WebAssembly. The download is not a single universal 30 MiB model: the [model collection](https://huggingface.co/TelegramMessenger/TinyASR) contains 38 runtime language packs. There are additional components for identifying the language, detecting when someone is speaking, and formatting a transcript.

<figure class="section-figure">
  <img src="/images/tinyasr-offline-speech-recognition-section-01.svg" alt="Offline speech pipeline: microphone input, voice activity detection, compact speech model, live text, and a second-pass transcript." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>TinyASR can produce partial text as speech arrives and then refine the finished transcript. This diagram illustrates its local processing pipeline. - Jurvix illustration.</figcaption>
</figure>

That distinction matters for a small app. If it needs only Hindi, it can obtain an appropriate language pack rather than downloading the full collection. Supporting several language families may require additional model files. The file size is also not a measure of the memory consumed by the complete application; the current project pages report roughly 100 to 120 MiB of RAM under their configurations.

One useful capability is streaming followed by a second recognition pass. A live note-taking tool can show partial words while someone talks, then improve the text using more of the recording. A final edit is expected, so applications should distinguish provisional output from the completed transcript.

## Hindi and Punjabi are not just checkboxes

The published [benchmark](https://dkaraush.github.io/tinyasr/benchmark.html) includes FLEURS, a multilingual speech dataset, and Common Voice 17. These tests report word error rate (WER), which counts insertions, deletions and substitutions relative to a reference transcript. Lower is better; the rate is not a direct estimate of the probability that an entire sentence is correct.

The model card lists the Hindi pack at 30.4 MiB and a FLEURS WER of 10.4%, compared with 26.5% for ML Kit and 26.1% for Apple Speech in the authors' table. Punjabi is more challenging at 16.6% for TinyASR, although the Apple Speech value in that row is considerably higher at 61.6%. English is a useful counterexample: TinyASR's 7.8% trails Apple Speech's 7.4% in the same table.

<figure class="section-figure">
  <img src="/images/tinyasr-offline-speech-recognition-section-02.svg" alt="Selected FLEURS word error rates for TinyASR and Apple Speech: English 7.8 and 7.4, Hindi 10.4 and 26.1, Punjabi 16.6 and 61.6 percent." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected developer-reported FLEURS results, not independent testing. Lower word error rate is preferable. - Jurvix illustration.</figcaption>
</figure>

In India, a realistic voice query may combine Hindi or Punjabi with an English technical term in the same sentence. A single-language benchmark does not tell us how often names, English loanwords or code-switching will be recognized correctly. It also doesn't predict performance in a noisy classroom, with a low-cost microphone or on a recording containing several speakers.

A practical evaluation for an Indian-language app could use a few minutes each of clean speech, informal mixed-language conversation, and noisy recordings obtained with consent. Check whether proper names and numbers survive transcription, and count errors on meaningful words separately. Measure CPU use and battery consumption alongside transcript quality. This is more informative than comparing one aggregate score.

## What changes under the permissive license?

The current Apache 2.0 license generally allows distribution and modification, including inside commercial software, subject to its conditions. It is not a requirement to use the Telegram service. Developers who retrieved an older version should confirm which revision of the runtime and weights they actually use rather than relying on cached license labels. The [model card](https://huggingface.co/TelegramMessenger/TinyASR#license) also identifies training-data and third-party-component licenses separately.

There is a [live browser demo](https://dkaraush.github.io/tinyasr/web/) for trying recognition and individual downloadable packs for integration. Even when inference runs on the user's device, an application must still decide whether to store recordings, upload transcripts, or include analytics. Offline recognition can remove one data transfer, not all privacy obligations.

TinyASR's promise for developers is straightforward: speech recognition could become an embedded application feature rather than a paid network service. The new licensing status removes an obstacle to that approach; actual language quality and runtime behavior still need to be tested on the intended hardware.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [TelegramMessenger TinyASR model collection and benchmark table](https://huggingface.co/TelegramMessenger/TinyASR)
- [December 17 release and December 29 license commit history](https://huggingface.co/TelegramMessenger/TinyASR/commits/main)
- [TinyASR runtime source and feature documentation](https://github.com/dkaraush/tinyasr)
- [Detailed official benchmark](https://dkaraush.github.io/tinyasr/benchmark.html)
