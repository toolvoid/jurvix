---
title: "Vercel Auto Routing beta shows which model took the call"
date: 2026-12-27T14:33:13.423Z
updated: 2026-12-28T12:29:46+05:30
summary: "Vercel’s AI Gateway can pick a model for text requests. Two fields in the response help developers identify who answered and check the bill."
category: tools
image: /images/vercel-auto-routing-ai-gateway-costs-cover-v2.webp
imageAlt: "A routing switch distributes application requests among multiple model servers."
draft: false
---

Vercel opened [Auto Routing](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway) in public beta on December 26, 2026. Developers can send text requests to one address and let AI Gateway pick a model for each job.

*Original cover illustration by Jurvix.*

That changes what you should save when a customer reports a poor answer. A log that says only **vercel/auto** tells you which option your app requested. The response records the model that actually replied.

## Finding the actual model

The [routing guide](https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing) explains how to read each response. In a project using [AI SDK](https://ai-sdk.dev/docs/introduction) version 6 or later, look inside the gateway information that comes back with the answer.

- **canonicalSlug** identifies the model that handled the work.
- **finalProvider** tells you who served it.

A support team could store a request number, those two fields, the time taken and the amount charged. It could then compare two replies without copying a full customer conversation into an analytics report.

![Follow one request. App sends vercel/auto. Gateway checks eligibility. Log the model that replied](/images/vercel-auto-routing-ai-gateway-costs-guide.svg)

*Jurvix diagram based on December 26 beta announcement.*

## Why might a simple follow-up stay on an expensive model?

Imagine sending a technical manual and asking for a diagnosis. Your next question asks only for the page number. A second provider might charge less to generate those few words but have to read the entire manual again.

The gateway considers whether the current provider can reuse earlier input. It also keeps tool results with the same model and provider during a tool call. Once the saved context expires, the next user request can reopen the choice.

## What will appear on the bill?

Vercel lists no routing surcharge. You pay [standard rates](https://vercel.com/docs/ai-gateway/pricing) for the model serving the answer and for the routing decision when the gateway makes a separate decision call. Include both when comparing costs.

The beta supports text over HTTP. Batch requests and WebSocket sessions fall outside the documented route. For a task that must always use a specific model, you can still request that model directly.

## Compare the cost of an accepted answer

<figure class="section-figure">
  <img src="/images/vercel-auto-routing-ai-gateway-costs-explainer-v2.svg" alt="Fictional example compares 4 dollars divided by 80 accepted automatically routed answers, or 5 cents each, with 5 dollars divided by 95 accepted pinned-model answers, about 5.3 cents each." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Hypothetical comparison holds each workload at 100 jobs and excludes staffing and retry costs. - Jurvix illustration.</figcaption>
</figure>

The cheapest request is not necessarily the cheapest completed task. Suppose a fictional service spends $4 on 100 automatically routed jobs, but a human accepts only 80 answers. Its cost per accepted answer is five cents. A pinned model costing $5 for the same 100 jobs and producing 95 accepted answers costs about 5.3 cents per accepted answer. That comparison nearly closes the apparent 20% saving, even before counting staff time or retries.

These are illustrative prices, not measured gateway results. They show why the most useful trial pairs the cost fields with a task-specific quality measure. For an extraction service, that could be the number of records with every required field correct rather than a subjective overall rating.

There is also a reproducibility trade-off. An application that depends on a particular model's output behaviour may prefer a pinned model, while a service that handles a variety of requests can evaluate automatic routing against its own workload. Vercel's public beta documentation is a better guide to eligibility than assuming every model in the gateway's catalogue can be selected by the router.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [December 26 beta announcement](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)
- [Routing rules and response fields](https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing)
- [Gateway pricing](https://vercel.com/docs/ai-gateway/pricing)
- [AI SDK documentation](https://ai-sdk.dev/docs/introduction)
