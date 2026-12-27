---
title: "Epoch AI finds an 11-month gap for laptop-sized models"
date: 2026-12-27T14:33:11.424Z
summary: "Epoch AI measured when smaller models caught up with earlier leaders. The delay varied sharply between coding and answering factual questions."
category: research
image: /images/epoch-ai-laptop-models-performance-gap-cover.png
imageAlt: "Two offset calendar wheels marking different dates on a timeline."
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

Epoch found a gap of about five to seven months on three coding and scientific reasoning tests. On SimpleQA Verified, which asks for facts from memory without search, the gap reached 28.5 months.

Think about what you give an assistant when you paste a broken function, its error message and the result you expected. Much of the evidence needed to check the answer is already there. Ask for the date of a little-known event without any supporting text and the model has to supply that evidence itself.

## Will it work on a smaller machine?

Epoch used a specific 48 GB laptop to examine which models would fit. Someone with 16 GB has a different shortlist. Try the longest document you need with your normal apps open. Check the time until the first useful answer as well as whether the files load.

## Sources

- [Epoch AI December 22 analysis](https://epoch.ai/data-insights/laptop-open-models-eci-gap)
- [How the index works](https://epoch.ai/eci)
- [Downloadable trend data, CSV](https://epoch.ai/data/charts/laptop-open-models-eci-gap/eci_trend_lines.csv)
