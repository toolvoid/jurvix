---
title: "Why AI agents need guardrails written in code"
date: "2026-12-29T22:21:44+05:30"
summary: "A new experiment puts approved software between AI agents and sensitive calculations, exposing the trade-off between safety and task completion."
category: research
tags: ["AI agents", "AI safety", "AI evaluation"]
draft: false
image: "/images/deterministic-ai-agent-tool-controls-cover.webp"
imageAlt: "An AI agent interacting with a software validation barrier before an approved tool executes."
source: "https://arxiv.org/abs/2612.45209"
sourceName: "Research preprint on arXiv"
---

If an AI assistant is asked to calculate an insurance payment, you want the same inputs and rules to produce the same result tomorrow. A model that invents a new calculation each time may make that impossible, even when its answer looks plausible.

A [December 28 research preprint](https://arxiv.org/abs/2612.45209) by Gopi Balasingam proposes putting ordinary, approved software in charge of sensitive calculations while letting the AI decide which authorized tool to use. The experiment found that enforcing permissions in code prevented prohibited changes in constructed tests, but it also reduced task completion in an initial comparison.

## Who gets to calculate the result?

The suggested design divides work into three types. Deterministic tools calculate an output using fixed software and inputs. Probabilistic tools, such as an AI model or text recognition system, can produce variable or uncertain results. External tools read outside systems and would need recorded snapshots for later reproduction.

The AI returns a plan referencing authorized tools and existing data fields rather than inserting its own regulated values. A gateway checks the tool identity, approved software version, argument types and permissions. Values produced by probabilistic tools must pass a registered validation step before reaching the restricted calculation.

<figure class="section-figure">
  <img src="/images/deterministic-ai-agent-tool-controls-section-01.svg" alt="An AI plan passes through a validation gate to an approved calculation. Probabilistic outputs require an extra validation step." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>The language model proposes the plan; approved software validates and performs restricted operations - Jurvix illustration.</figcaption>
</figure>

For a simple illustrative example, suppose a refund is 10% of an eligible payment of ₹2,000. The AI can choose the approved refund calculator and refer to the payment field. The calculator returns ₹200. If the model instead proposes ₹300 as a literal result, the gateway does not let that value become the official calculation.

A log can then record what went into the tool and what came out. The relevant deterministic operations can be replayed without asking the language model another question.

## What changed in the tests?

In a 60-episode task comparison, the proposed system matched the expected result in 17 of 20 trials; each of two alternative approaches succeeded in all 20. The author traced the three failures to invalid plans or tool selection. The requests were routed to a human rather than silently returning a mistaken calculation. The 17 successful decision records replayed without a model call.

A separate 128-episode change-control study recorded 12 unauthorized changes among 32 unprotected episodes, five among 32 relying on instructions alone, and none among 64 with code enforcement.

<figure class="section-figure">
  <img src="/images/deterministic-ai-agent-tool-controls-section-02.svg" alt="Change-control results: 12 of 32 unprotected episodes, 5 of 32 with instructions alone, and zero of 64 with enforcement changed protected content or tests." width="960" height="510" loading="lazy" decoding="async">
  <figcaption>Author-reported synthetic change-control results; the groups had different sample sizes - Jurvix illustration.</figcaption>
</figure>

These are controlled experimental scenarios, not estimates of real-world financial system failure rates. Several proposed components, including external data adapters and a new-tool approval workflow, were designed but not implemented. The paper also makes no claim of regulatory compliance.

For teams deploying assistants, the practical question is which actions must be mechanically blocked even if an AI ignores instructions. A previous [agent monitoring assessment](/news/anthropic-ai-agent-audit-metr/) highlights why detection after an action is a different safeguard from preventing an unauthorized action in the first place.

*Cover: AI-generated editorial illustration by Jurvix; not a documentary image.*

## Sources

- [Research paper and submission history](https://arxiv.org/abs/2612.45209)
- [Full research paper, including methods and results](https://arxiv.org/html/2612.45209v1)
