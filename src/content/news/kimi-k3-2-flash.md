---
title: "Kimi K3.2 Flash: A Cheaper AI for Everyday Work"
date: 2026-12-25T12:41:41+05:30
updated: 2026-12-27
summary: "Moonshot's Kimi K3.2 Flash is now listed on Vercel AI Gateway, with lower token prices and a one-million-token context window."
category: models
draft: false
image: /images/kimi-k3-2-flash-cover-v2.webp
imageAlt: "A luminous comet-like stream crosses a digital conversation network."
---

Moonshot AI announced Kimi K3.2 Flash on December 22. The new model is designed for everyday tasks where speed and cost matter more than squeezing out the strongest possible answer.

You can try it inside Kimi's products, and on December 25 [Vercel announced availability through its AI Gateway](https://vercel.com/changelog/kimi-k3-2-flash-now-available-on-ai-gateway). Moonshot's own public API and downloadable weights remain separate questions.

## What is Kimi K3.2 Flash?

Moonshot says its first Flash model is built to be smaller and more affordable than its flagship models. A Flash model is intended to offer a speed and cost trade-off: it tries to complete common work efficiently, without claiming to be the best at every difficult task.

The [official announcement](https://www.kimi.com/en/blog/kimi-k3-2-flash) describes a one-million-token context window and built-in support for image and video inputs. The model accepts those inputs for analysis; that does not mean it renders or edits an entire video automatically on its own.

A token is a small unit of information processed by a language model. A large context window means the AI can take in a large amount of information at a time, although that does not guarantee that it will remember or analyse every detail correctly.

## What is available right now?

Moonshot began its rollout in [Kimi's website](https://www.kimi.com/en), mobile app, [Kimi Work](https://www.kimi.com/en/products/kimi-work) and [Kimi Code](https://www.kimi.com/code) on December 22. These are Kimi products, not third-party API services.

The company says direct public API access and model weights will follow in the coming weeks. On December 25, Vercel listed K3.2 Flash on its AI Gateway with usage-based pricing and a model identifier, `moonshotai/kimi-k3.2-flash`. This gives developers another route through a third-party gateway. Moonshot's [own API guide](https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart) still says the model is not generally available through its direct API platform as of December 27. Do not confuse gateway access with an open-weight release or direct API availability.

## How much will the API cost?

Moonshot announced the following planned prices for a million tokens. Vercel's gateway lists the same dollar prices:

| Usage | Gateway price |
| --- | ---: |
| Uncached input | $0.30 |
| Output | $1.20 |
| Cached input | $0.006 |

Input is what you send to an AI service. Output is what it generates. Caching means a service can reuse parts of information it has processed before, which can reduce the cost in eligible requests.

At the same rates, adding 1,000 billable output tokens to every response adds $0.012 across ten requests. A team can see that change in its usage records even if the handbook stays the same.

## How much could nine cache hits save?

<figure class="section-figure">
  <img src="/images/kimi-k3-2-flash-explainer-v2.svg" alt="Stacked cost bars compare ten fully uncached handbook runs totaling 42 cents with one uncached run and nine fully cached repeat inputs totaling 15.54 cents. Output cost stays at 12 cents." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative best-case arithmetic using published gateway rates; actual cache eligibility and billing must be checked. - Jurvix illustration.</figcaption>
</figure>

Take a hypothetical app that processes the same 100,000-token handbook ten times and generates 10,000 output tokens on each run. At the announced Gateway rates, each uncached run costs $0.030 for input plus $0.012 for output. Ten runs come to **$0.42**.

If the first input is uncached and the next nine qualify in full for the cached rate, each repeat costs $0.0006 for input and $0.012 for output. The total falls to **$0.1554**. The $0.2646 difference comes entirely from input reuse.

That second number assumes a best case. A changed handbook or a new question can leave some tokens outside the cache. Check how many tokens the gateway actually counted as cached. Once the input is cheap, the length of the reply makes up most of the bill.

## Is Flash better than Kimi K3.1 Pro?

Not always. Moonshot itself recommends its Pro model for harder tasks. Flash is positioned for routine work like reading documents, extracting information, sorting items, coding assistance and repetitive browser tasks.

Independent testing by [Artificial Analysis](https://artificialanalysis.ai/models/comparisons/kimi-k3-2-flash-vs-kimi-k3-1-pro) gives K3.2 Flash and K3.1 Pro a score of 43 on its Intelligence Index when both are tested at maximum reasoning effort. That is one combined benchmark. It does not establish that both models perform the same on every job or that they match all other frontier AI systems.

> **What is a reasoning setting?** It changes how much thinking a model is asked to do before answering. More thinking can take longer and generate more tokens, so it is not always cheaper.

![A demanding problem goes to Pro while repeatable tasks go to Flash and the results are checked](/images/kimi-k3-2-flash-workload-choice.svg)
*Diagram: Jurvix illustration of a possible AI workflow.*

## What extra reasoning does to the bill

The official post warns that Flash can use too many words, spend too long thinking on maximum effort, and sometimes explore files outside the intended task. Moonshot recommends Low or High reasoning effort for ordinary work, reserving the maximum setting for difficult tasks.

Moonshot has promised downloadable weights in the coming weeks without specifying a firm date. The Gateway prices above apply to hosted use.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Moonshot AI official Kimi K3.2 Flash announcement, features, pricing and limitations](https://www.kimi.com/en/blog/kimi-k3-2-flash)
- [Moonshot research index with publication date](https://www.kimi.com/en/blog/)
- [Artificial Analysis Kimi K3.2 Flash results](https://artificialanalysis.ai/models/kimi-k3-2-flash)
- [Artificial Analysis Flash versus Pro comparison](https://artificialanalysis.ai/models/comparisons/kimi-k3-2-flash-vs-kimi-k3-1-pro)
- [Moonshot's K3.2 Flash API guide and availability notice](https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart)
- [Vercel AI Gateway, December 25 availability announcement](https://vercel.com/changelog/kimi-k3-2-flash-now-available-on-ai-gateway)
- [Vercel model listing and prices](https://vercel.com/ai-gateway/models/moonshotai/kimi-k3.2-flash)
