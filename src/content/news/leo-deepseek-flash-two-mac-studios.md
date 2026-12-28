---
title: "Leo developer reports 120.6 tokens/s on two Mac Studios"
date: 2026-12-26T10:11:25.969+05:30
summary: "Leo’s developer reports 120.6 tokens a second on two M5 Ultra Macs. Here’s how the test worked and why the download size differs from memory use."
category: tools
image: /images/leo-deepseek-flash-two-mac-studios-cover-v2.webp
imageAlt: "Two compact silver desktop computers connected by a luminous data stream."
draft: false
---

Can two desktop Macs work together to write one AI reply? The developer behind [Leo](https://github.com/cr0sh/leo-public) reports **120.6 tokens per second** on a single stream using two Mac Studios. A token is a piece of text, sometimes just part of a word.

The December 25, 2026 measurements come from the developer. Jurvix has not independently repeated the test.

## What did the two Macs run?

Leo is an independent server that runs an existing model, [DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214). The developer wrote the server in Rust using [MLX](https://github.com/ml-explore/mlx), a library for machine learning on Apple silicon.

Each Mac Studio had an M5 Ultra chip with 64 graphics cores and 256 GB of memory. A Thunderbolt 5 connection let the computers exchange data directly between their memories. They split the calculations for the same reply, a technique called **tensor parallelism**.

![Each of two Macs holds about 160 GB of model weights. Both work together to produce a single response.](/images/leo-deepseek-flash-two-mac-studios-guide.svg)

## What does 120.6 tokens per second measure?

<figure class="section-figure">
  <img src="/images/leo-deepseek-flash-two-mac-studios-explainer-v2.svg" alt="A response timeline separates the unreported prompt-reading wait from an illustrative 3.7-second generation time for 448 tokens at 120.6 tokens per second. Aggregate 281 tokens per second across eight streams is shown separately." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Arithmetic using the independent developer’s stated decoding rate; actual end-to-end response time is not established. - Jurvix illustration.</figcaption>
</figure>

The developer used 40 prompts, from short inputs to roughly 16,600 tokens. The developer enabled the model’s thinking mode and set the temperature, a control for randomness, to 1.0. Each run generated 448 tokens. The reported rate covers the part where the system writes the reply. It includes speculative decoding, where the software proposes several possible next tokens and checks which ones it can keep.

At that rate, 448 tokens would take about 3.7 seconds to generate once writing starts. That calculation leaves out the wait while the system reads your question. If you paste a long document into a chat, that first wait matters too.

The developer also reports 281 tokens per second across eight simultaneous streams with short prompts. That figure adds up the output for everyone sharing the server. A person using one chat would be measuring a different thing.

## How does a 510 GB download fit?

The first Mac downloads about 510 GB. The developer lists about **160 GB of model weights per Mac**, plus around 203 GB of disk space on each for lookup tables called Engram. The first Mac can reuse files already in the download, so the tables don’t cost another 203 GB there. The second machine needs its own copy.

The project also budgets roughly 33 GB of extra memory per machine beyond the weights for its serving setup. The download size alone tells you little about how much working memory a running server needs.

## Who can use Leo?

The project documents this specific pair of Macs and requires building the software from source. If you have a different Mac, the published numbers give you no reliable way to predict its speed.

Leo’s own code is available under either [Apache 2.0](https://github.com/cr0sh/leo-public/blob/main/LICENSE-APACHE) or [MIT](https://github.com/cr0sh/leo-public/blob/main/LICENSE-MIT). DeepSeek distributes the model weights separately under MIT. The December test is an independent developer’s work. DeepSeek’s model card covers the model itself.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Leo’s measurements, hardware requirements and licence terms](https://github.com/cr0sh/leo-public)
- [DeepSeek’s original model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)
