---
title: "How much EUV capacity goes into Nvidia\u2019s AI chips?"
date: 2026-12-28T08:19:07+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Epoch AI estimates that Nvidia\u2019s flagship AI chips used 6\u20139% of global EUV capacity in 2026, counting the work behind both logic and memory."
category: research
draft: false
image: /images/epoch-nvidia-euv-lithography-capacity-cover-v2.webp
imageAlt: "A stylized lithography system directs violet light toward a silicon wafer."
---

[Epoch AI estimates](https://epoch.ai/data-insights/nvidia-euv-capacity-share) that manufacturing Nvidia’s flagship AI chips required 6–9% of the world’s extreme ultraviolet lithography capacity in 2026. The corresponding estimate for 2023 was about 1%.

The December 22 analysis counts a particular step in chipmaking. Its denominator excludes the many other operations needed to turn silicon into finished processors. A reader using the figure as Nvidia’s share of all semiconductor production would overstate what the study establishes.

## Why a wafer can count more than once

A silicon wafer carries many chips. As [ASML explains](https://www.asml.com/en/technology/lithography-principles), lithography transfers patterns onto that wafer. The finest features can require [extreme ultraviolet machines](https://www.asml.com/en/products/euv-lithography-systems), usually shortened to EUV. Each pass through a machine to print a layer counts as an exposure in Epoch’s analysis.

Imagine a factory sending ten wafers through five EUV layers each. That takes 50 exposures. A second product requiring ten such layers on each of ten wafers would take 100 exposures. The wafer counts match, yet the second product requires twice as many printing passes.

![What Epoch counts. Logic layer exposures. Memory layer exposures. Share of EUV capacity](/images/epoch-nvidia-euv-lithography-capacity-guide.svg)

*What Epoch counts · Jurvix illustration*

## Memory changes the picture

<figure class="section-figure">
  <img src="/images/epoch-nvidia-euv-lithography-capacity-explainer-v2.svg" alt="Stacked bar divides Epoch AI’s Q4 2024 estimate of 3.83 percent global EUV capacity into 1.99 percentage points for logic and 1.84 for memory, making memory around 48 percent of the total." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The split describes Q4 2024 lithography exposure estimates; it is not a 2026 breakdown. - Jurvix illustration.</figcaption>
</figure>

Epoch includes the high-bandwidth memory packaged with the processor. Its quarterly table makes the effect particularly clear in late 2024. For that year’s fourth quarter, Epoch attributes 1.99% of global capacity to logic and 1.84% to memory. Together those add to 3.83%. Memory accounts for roughly **48% of that quarter’s estimate**.

That historical split illustrates a problem with tracking only the main processor. Demand for more memory per accelerator can add printing work even when the number of processors stays flat. The precise split changes with the design and production process.

Epoch assigns the work to the quarter when it estimates the wafers were exposed. For readers comparing the chart with sales reports, the relevant date is when patterns went onto silicon, which can precede the sale of the finished hardware.

## Why the estimate has a range

Epoch estimates exposure requirements from product designs, wafer yields and manufacturing assumptions rather than reading a single global machine counter. Its [methodology](https://epoch.ai/data-insights/nvidia-euv-capacity-share) allows for repeat exposures after failed inspection and uses a simulation with 20,000 draws to account for uncertain inputs.

The study estimates 0.31 EUV exposures per H100 after improvements in production yield, compared with about 1.20 for a B200 after yield improvements and 2.64 for a Rubin. These are estimated shares of wafer-level printing effort attributed to an individual finished accelerator, not literal fractional passes through a machine.

On those assumptions, replacing demand for one million physical H100 units with one million Rubins would change the attributable exposure estimate from roughly 310,000 to 2.64 million, even before any change in the count of accelerators. This is a comparison of chip quantities, not equal computing capability.

The result helps explain why semiconductor equipment demand cannot be inferred from unit sales alone. Yield and product mix matter alongside the number of chips ordered.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Epoch AI analysis and quarterly data](https://epoch.ai/data-insights/nvidia-euv-capacity-share)
- [ASML EUV systems](https://www.asml.com/en/products/euv-lithography-systems)
- [ASML lithography principles](https://www.asml.com/en/technology/lithography-principles)
