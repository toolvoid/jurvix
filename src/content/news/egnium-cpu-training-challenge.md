---
title: "EGNIUM challenge puts CPU-only AI training to the test"
date: 2026-12-27T09:38:13+05:30
summary: "VIDRAFT says its EGNIUM system can train a fresh language model on a CPU. Here is what its December challenge measures and what it does not prove."
category: research
image: /images/egnium-cpu-training-challenge-cover-v2.webp
imageAlt: "A processor die is shown with an abstract learning network."
draft: false
---

On December 26, 2026, VIDRAFT published its [Backpropagation-Free Challenge announcement](https://huggingface.co/blog/FINAL-Bench/backpropagation-free-challenge-pretrain-an-llm-on), inviting people to submit datasets that its EGNIUM engine trains on a CPU.

The competition began December 25 and runs until March 31, 2027. The organisers report promising training speeds, but the figures need to be read as results of their own experiments, not a conclusion about how all AI models should be trained.

*Cover: AI-generated editorial illustration by Jurvix.*

## What is backpropagation-free training?

A language model learns by making predictions and adjusting its internal values. The usual technique, called [backpropagation](https://en.wikipedia.org/wiki/Backpropagation), calculates how much different parts of a network contributed to its prediction error. That information guides the adjustments.

A **CPU** is the general-purpose processor in a computer. A **GPU** handles many calculations in parallel and is commonly used to train large neural networks. EGNIUM is VIDRAFT's proposed way to train without the usual backward error calculation. Its challenge aims to measure what the engine learns when supplied with different datasets.

## What do the reported speeds actually show?

VIDRAFT compared systems using the same training input and a test with 4,096 questions. Here are its reported numbers:

| Method | Hardware | Time | Test score |
| --- | --- | --- | --- |
| EGNIUM | One CPU server | 103–139 seconds | 959 |
| EGNIUM | One H200 GPU | 11 seconds | 940 |
| Backpropagation baseline | Eight H200 GPUs | 169–174 seconds | 933 |

![The organisers' reported EGNIUM CPU, single-GPU and backpropagation baseline training times and test scores.](/images/egnium-cpu-training-challenge-guide.svg)

*Diagram by Jurvix, based on VIDRAFT's reported measurements. Not an independent benchmark.*

There is a separate result involving 10 million tokens, about 30 MB of text: the organisers say one CPU server trained a model on that input in 142 seconds. They report peak memory of 6.74 GB for that experiment.

These are not runs on frontier-scale models such as ChatGPT. The challenge announcement does not establish that the test result will transfer to different models, tasks or much larger training runs. We could not find an independently reproduced technical evaluation in the announced materials. The organisers intend to turn season results into a research paper later.

## How to read the CPU result against eight GPUs

<figure class="section-figure">
  <img src="/images/egnium-cpu-training-challenge-explainer-v2.svg" alt="Two panels separate reported elapsed time of the CPU and baseline from correct-answer scores 959 and 933. The score difference of 26 on 4096 questions is about 0.63 percentage points." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The organisers’ own reported run compares different hardware and methods; energy measurements would be needed separately. - Jurvix illustration.</figcaption>
</figure>

The slowest CPU time in the table, 139 seconds, beats the fastest baseline time of 169 seconds by 30 seconds. But the 11-second run on a single H200 used EGNIUM too. That run lets you ask a different question about hardware while keeping the training method fixed.

The score column deserves a separate calculation. The CPU run scored 26 more correct answers than the baseline on a 4,096-question test. That works out to about 0.63 percentage points. The organisers’ table gives no reason to expect a similar margin on a longer training run.

For a reproducible entry, record the exact input, number of passes, processor model and whether the clock includes loading data. If one run starts with the data already in memory, count that preparation separately. The table reports elapsed time. An electricity bill would also require power measurements.

## Who supplies the data and who runs the training?

The challenge uses a fixed training engine. The entrant supplies the data rather than a finished model. On the [challenge page](https://huggingface.co/spaces/FINAL-Bench/Backpropagation-Free-Challenge), choose a subject and language, prepare a JSONL file containing one data record per line, and upload a public dataset to Hugging Face.

You can enter one of 124 subjects in supported English or Korean tracks. The smaller division accepts up to 3 MB, and the standard division up to 30 MB. A hidden test compares the resulting model against a baseline for the same subject.

Read the [participant guide](https://huggingface.co/spaces/FINAL-Bench/Backpropagation-Free-Challenge/blob/main/GUIDE_en.md) before entering. The organisers offer three $1,000 awards, subject to their rules and final scoring. Use only material you have the rights to share publicly; do not submit private information or copyrighted textbooks without permission.

## Sources

- [VIDRAFT challenge announcement](https://huggingface.co/blog/FINAL-Bench/backpropagation-free-challenge-pretrain-an-llm-on)
- [Challenge entry and rules](https://huggingface.co/spaces/FINAL-Bench/Backpropagation-Free-Challenge)
- [Participant guide](https://huggingface.co/spaces/FINAL-Bench/Backpropagation-Free-Challenge/blob/main/GUIDE_en.md)
