---
title: "How much EUV capacity goes into Nvidia\u2019s AI chips?"
date: 2026-12-28T08:19:07+05:30
summary: "Epoch AI estimates that Nvidia\u2019s flagship AI chips used 6\u20139% of global EUV capacity in 2026, counting the work behind both logic and memory."
category: research
draft: false
image: /images/epoch-nvidia-euv-lithography-capacity-cover.png
imageAlt: "A beam tracing a fine pattern across a silicon wafer."
---

[Epoch AI estimates](https://epoch.ai/data-insights/nvidia-euv-capacity-share) that manufacturing Nvidia’s flagship AI chips required 6–9% of the world’s extreme ultraviolet lithography capacity in 2026. The corresponding estimate for 2023 was about 1%.

The December 22 analysis counts a particular step in chipmaking. Its denominator excludes the many other operations needed to turn silicon into finished processors. A reader using the figure as Nvidia’s share of all semiconductor production would overstate what the study establishes.

## Why a wafer can count more than once

A silicon wafer carries many chips. As [ASML explains](https://www.asml.com/en/technology/lithography-principles), lithography transfers patterns onto that wafer. The finest features can require [extreme ultraviolet machines](https://www.asml.com/en/products/euv-lithography-systems), usually shortened to EUV. Each pass through a machine to print a layer counts as an exposure in Epoch’s analysis.

Imagine a factory sending ten wafers through five EUV layers each. That takes 50 exposures. A second product requiring ten such layers on each of ten wafers would take 100 exposures. The wafer counts match, yet the second product requires twice as many printing passes.

![What Epoch counts. Logic layer exposures. Memory layer exposures. Share of EUV capacity](/images/epoch-nvidia-euv-lithography-capacity-guide.svg)

*What Epoch counts · Jurvix illustration*

## Memory changes the picture

Epoch includes the high-bandwidth memory packaged with the processor. Its quarterly table makes the effect particularly clear in late 2024. For that year’s fourth quarter, Epoch attributes 1.99% of global capacity to logic and 1.84% to memory. Together those add to 3.83%. Memory accounts for roughly **48% of that quarter’s estimate**.

That historical split illustrates a problem with tracking only the main processor. Demand for more memory per accelerator can add printing work even when the number of processors stays flat. The precise split changes with the design and production process.

Epoch assigns the work to the quarter when it estimates the wafers were exposed. For readers comparing the chart with sales reports, the relevant date is when patterns went onto silicon, which can precede the sale of the finished hardware.

*Cover illustration by Jurvix.*

## Sources

- [Epoch AI analysis and quarterly data](https://epoch.ai/data-insights/nvidia-euv-capacity-share)
- [ASML EUV systems](https://www.asml.com/en/products/euv-lithography-systems)
- [ASML lithography principles](https://www.asml.com/en/technology/lithography-principles)
