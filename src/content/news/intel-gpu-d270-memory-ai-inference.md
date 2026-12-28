---
title: "Intel details 480 GB D270 GPU and its early AI tests"
date: 2026-12-27T14:33:12.423Z
updated: 2026-12-28T12:29:46+05:30
summary: "Intel’s upcoming D270 has a 350-watt power envelope. Here’s which card Intel actually tested and why the advertised capacity needs context."
category: industry
image: /images/intel-gpu-d270-memory-ai-inference-cover-v2.webp
imageAlt: "A conceptual accelerator board is shown with large stacked memory modules."
draft: false
---

Intel detailed an upcoming air-cooled AI card on December 23, 2026. The Intel GPU D270 can carry up to **480 GB of memory**. For anyone using the announcement to plan a server, the most useful detail sits in the test notes. Intel used a card carrying a different amount of memory for the single-card comparison.

*Original cover illustration by Jurvix.*

The [engineering report](https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/gpu-d270-frontier-ai-models.html) describes early tests on preproduction hardware. The December test tells us about an engineering sample. Check availability separately with a supplier.

## What did the engineers actually measure?

Intel’s December 12 test notes describe a server with four preproduction D270 cards installed. The single-card configuration used one card with 160 GiB of LPDDR5X memory and a 350-watt limit. A GiB counts memory in powers of two. In decimal units, 160 GiB is about **172 GB**.

Intel describes the Xe3P design as an air-cooled PCIe card, meaning it slots into a server. The 350-watt figure applies to the card. The rest of the machine draws power too.

![Three different quantities. Up to 480 GB on the design. 160 GiB on the test card. 350 W power envelope](/images/intel-gpu-d270-memory-ai-inference-guide.svg)

*Jurvix diagram based on Intel December 23 announcement and test notes.*

## Why leave room after loading the model?

<figure class="section-figure">
  <img src="/images/intel-gpu-d270-memory-ai-inference-explainer-v2.svg" alt="Conceptual accelerator memory diagram with model weights, multiple key-value cache blocks and runtime overhead. Intel’s top setting of 64 simultaneous requests times 8192 input tokens equals 524288 input tokens." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Schematic layout; the actual cache allocation depends on the model and runtime. Blocks are not proportional. - Jurvix illustration.</figcaption>
</figure>

Imagine reserving a large shelf for a handbook and a smaller space for each reader’s notes. A model’s learned values are like the handbook. Each ongoing chat also needs space for earlier calculations, known as a key and value cache. More readers and longer documents increase that second demand.

Intel’s Qwen4-35B-A3B setup used 8,192 input tokens and 1,024 output tokens. A token is a small piece of text. The team varied the number of simultaneous requests from one to 64. At the top setting those requests represent 524,288 input tokens in total.

## Which graph matters for a chat service?

Intel used [AIPerf](https://github.com/ai-dynamo/aiperf) to send streaming requests and describes tests using [vLLM](https://github.com/vllm-project/vllm) and [SGLang](https://github.com/sgl-project/sglang). Its combined output rate adds up work across the active conversations. A person asking one question experiences only one of those streams.

Ask for the wait before the first word and the time between words at the number of people you expect to serve. The December figures describe Intel’s engineering setup. Jurvix hasn’t tested the card.

## What does readiness mean for a multimodal model?

Intel also describes running Meta's Muse Glimmer 1.5, a 30-billion-parameter model that handles text, images and video, on a single D270. The company says it enabled loading its INT4 and MXFP4 weight formats and developed hardware-specific calculation support. It states that D270 support will ship with the card's software stack.

The announcement is useful evidence of software development, but it does not establish a shipping date or guarantee any particular application can run unchanged. A buyer should separate support for a model family from availability of the accelerator, driver and exact weight format.

An image service can also need different resources from a text-only service. For example, processing a queue of images adds work before text output begins. If the desired response is only a short category label, most waiting time might be outside the text-generation stage. Ask for a measurement covering that actual input rather than applying the Qwen text benchmark to a multimodal workload.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Intel December 23 announcement and test notes](https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/gpu-d270-frontier-ai-models.html)
- [AIPerf measurement tool](https://github.com/ai-dynamo/aiperf)
- [vLLM serving framework](https://github.com/vllm-project/vllm)
- [SGLang project](https://github.com/sgl-project/sglang)
