---
title: "Apollo projects a 5.7-fold rise in US AI compute work"
date: 2026-12-28T08:19:07+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Apollo projects 74 million H100-equivalent years of cumulative US AI compute by 2028. Its estimate for installed capacity grows more slowly."
category: industry
draft: false
image: /images/apollo-us-ai-data-centre-compute-2028-cover-v2.webp
imageAlt: "A conceptual landscape of data-centre campuses at sunrise, with power infrastructure and visible server racks."
---

Large US AI data centres could deliver 74 million H100-equivalent years of cumulative computing work by 2028, according to [Apollo’s December 27 forecast](https://www.apollo.com/institutional/insights-news/insights/daily-spark/us-ai-compute-to-more-than-quintuple-by-2028). Its 2026 starting figure is 13 million. The difference is 61 million equivalent years of work.

That headline leaves a puzzle for anyone estimating future equipment orders. The same chart shows installed capacity rising from about 17 million H100 equivalents to 58 million. Why are the growth rates so different?

## A machine and a year of work

An H100 equivalent expresses computing capacity against a common hardware reference. It lets analysts describe a collection of different machines in one unit. An H100-equivalent year adds a time dimension.

Imagine two identical systems, each rated at one H100 equivalent. One operates at that level for a year and the other for just the last three months. At year end they represent two units of installed capacity. Together they have contributed 1.25 equivalent years of work.

![US forecast to 2028. Work: 13 to 74 million. H100-equivalent years. Capacity: 17 to 58 million](/images/apollo-us-ai-data-centre-compute-2028-guide.svg)

*US forecast to 2028 · Jurvix illustration*

Dividing Apollo’s rounded endpoints gives **5.69 times** the cumulative work and **3.41 times** the installed capacity. Dividing 74 by 58 would leave a quantity measured in years. Reading it as a percentage of machines in use would give a meaningless utilisation figure.

## Which dates matter for a supplier?

<figure class="section-figure">
  <img src="/images/apollo-us-ai-data-centre-compute-2028-explainer-v2.svg" alt="Timeline showing a hypothetical 1-million-equivalent facility opening in January versus April: year-end installed capacity is unchanged, while annual work falls from 1 million to 750,000 equivalent years." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustration of the effect of a three-month delay at full rated output; not a forecast for an actual facility. - Jurvix illustration.</figcaption>
</figure>

Apollo uses data as of December 14 and relies on [Epoch AI](https://epoch.ai/data/gpu-clusters) projections for when facilities become operational in 2027 and 2028. Suppose a site rated at a million H100 equivalents starts three months later than planned but still opens before year end. At full rated output, that delay alone removes a quarter of a million equivalent years from the period, even if December capacity ends up exactly as forecast.

For someone following construction schedules, the opening date can therefore change the work estimate well before it changes the year-end equipment count.

## A forecast with several moving parts

The two endpoints are estimates, not an inventory of individual Nvidia cards. Apollo's chart relies on [Epoch's data centre tracking](https://epoch.ai/data/gpu-clusters), and the equivalent unit allows unlike hardware to be grouped. That is useful because counting physical accelerators alone would treat an older chip and a newer, faster one as identical.

There is still a distinction between technical capacity and valuable output. A facility has to be connected to power and equipped with cooling, networking and working software. Its chips may also spend time idle or be dedicated to jobs that use them at less than rated performance.

Consider a buyer reserving cloud infrastructure. A projected increase in US capacity might suggest more choices in the future, but does not tell the buyer the price or availability of a particular GPU in a particular region. Competition among providers, existing reservations and the type of hardware installed all matter. Likewise, a forecast about aggregate compute cannot be converted directly into chip-revenue growth. The chart is most useful as a scenario for infrastructure demand, conditional on the facilities being built and commissioned.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Apollo forecast and chart](https://www.apollo.com/institutional/insights-news/insights/daily-spark/us-ai-compute-to-more-than-quintuple-by-2028)
- [The Daily Spark](https://www.apollo.com/institutional/insights-news/insights/daily-spark)
- [Epoch AI cluster data](https://epoch.ai/data/gpu-clusters)
