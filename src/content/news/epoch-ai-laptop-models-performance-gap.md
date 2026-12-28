---
title: "Epoch AI finds an 11-month gap for laptop-sized models"
date: 2026-12-27T14:33:11.424Z
updated: 2026-12-28T12:29:46+05:30
summary: "Epoch AI measured when smaller models caught up with earlier leaders. The delay varied sharply between coding and answering factual questions."
category: research
image: /images/epoch-ai-laptop-models-performance-gap-cover-v2.webp
imageAlt: "A laptop and distant server skyline illustrate the performance gap between small and large AI models."
draft: false
---

Open models small enough for a 48 GB MacBook Pro took an average of **11.2 months** to catch up with earlier leading systems in [Epoch AI’s December 22 analysis](https://epoch.ai/data-insights/laptop-open-models-eci-gap).

*Original cover illustration by Jurvix.*

If you’re weighing a laptop upgrade against a cloud subscription, the latest estimate may matter more than the average. The gap grew from 6.3 months in January 2024 to 16.2 months in December 2026.

## How did Epoch put a date on performance?

The [Epoch Capabilities Index](https://epoch.ai/eci) combines results from several tests. Epoch compared the trend for leading models against a second line for downloadable models with fewer than 40 billion parameters.

Pick a date on the leading line. Move forward until the smaller models reach that score. The distance between those dates gives the delay in months. Epoch provides the [underlying trend data](https://epoch.ai/data/charts/laptop-open-models-eci-gap/eci_trend_lines.csv) for readers who want to examine the curves.

The researchers gave a 90% confidence interval of 9.8 to 12.2 months for the average. That range describes uncertainty around the average. Individual tasks can fall well outside it.

![Estimated gap in months. January 2024: 6.3. Period average: 11.2. December 2026: 16.2](/images/epoch-ai-laptop-models-performance-gap-guide.svg)

*Jurvix diagram based on Epoch AI December 22 analysis.*

Subtract the two endpoints and the delay has grown by **9.9 months**. Using the historical average to plan your next upgrade would put you five months short of the December estimate.

## Why do coding and factual questions differ?

<figure class="section-figure">
  <img src="/images/epoch-ai-laptop-models-performance-gap-explainer-v2.svg" alt="Horizontal bars compare a roughly five-to-seven-month lag on three coding and scientific reasoning tests with the 28.5-month SimpleQA Verified factual recall gap." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Epoch’s task-specific estimates are not a guarantee about any one local model or laptop. - Jurvix illustration.</figcaption>
</figure>

Epoch found a gap of about five to seven months on three coding and scientific reasoning tests. On SimpleQA Verified, which asks for facts from memory without search, the gap reached 28.5 months.

Think about what you give an assistant when you paste a broken function, its error message and the result you expected. Much of the evidence needed to check the answer is already there. Ask for the date of a little-known event without any supporting text and the model has to supply that evidence itself.

## Will it work on a smaller machine?

Epoch used a specific 48 GB laptop to examine which models would fit. Someone with 16 GB has a different shortlist. Try the longest document you need with your normal apps open. Check the time until the first useful answer as well as whether the files load.

## What happened when the researchers compressed weights?

Epoch also checked selected smaller weight formats rather than relying entirely on full-precision scores. On its Capabilities Index, Gemma 4 31B fell from 145.9 to 145.4 using Google's four-bit quantisation-aware weights. Epoch found no consistent loss across five sampled tests for a four-bit Qwen3.8 27B GGUF build; it did not report a single ECI score for that third-party version.

These results come from a small set of comparisons, not a rule that every four-bit model retains its abilities. A compressed model can fit more easily but still have different runtime requirements, and other quantisation methods could change results.

For someone with limited hardware, this is a reason to compare a supported compressed checkpoint before buying a new machine. It isn't a reason to expect the same 11-month gap from a much smaller laptop. That estimate came from the model sizes and hardware assumptions specified in the [analysis](https://epoch.ai/data-insights/laptop-open-models-eci-gap).

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Epoch AI December 22 analysis](https://epoch.ai/data-insights/laptop-open-models-eci-gap)
- [How the index works](https://epoch.ai/eci)
- [Downloadable trend data, CSV](https://epoch.ai/data/charts/laptop-open-models-eci-gap/eci_trend_lines.csv)
