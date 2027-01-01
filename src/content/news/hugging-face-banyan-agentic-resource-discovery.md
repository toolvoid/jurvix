---
title: "Hugging Face's Banyan Helps AI Agents Find Live Data Instead of Guessing Where It Lives"
date: "2027-01-01T11:32:17+05:30"
summary: "Agentic Resource Discovery 1.0 brings datasets into a shared discovery protocol, with Banyan indexing more than 125,000 variables from public publishers."
category: "tools"
tags: ["Hugging Face","AI agents","Open data","MCP","Agentic Resource Discovery"]
draft: false
image: "/images/hugging-face-banyan-agentic-resource-discovery-cover.webp"
imageAlt: "A luminous branching tree links data libraries, charts and public institutions."
source: "https://huggingface.co/blog/agentic-resource-discovery"
sourceName: "Hugging Face announcement"
---

An AI assistant can know how to calculate a country's economic growth rate and still spend several minutes looking for the right figures. The tricky part is not always reasoning. It is finding the correct statistical series, identifying its units and accessing the publisher's data in a form it can actually use.

On December 30, Hugging Face [announced Agentic Resource Discovery (ARD) 1.0 and Banyan](https://huggingface.co/blog/agentic-resource-discovery). The service gives agents a searchable catalog of more than 125,000 variables across public financial, demographic, economic and scientific sources. It aims to reduce unnecessary exploration before an agent accesses the actual figures. Rather than reproducing all those publishers' tables in a new database, it describes where the records are and how the agent can retrieve them.

## An open catalog that explains how to reach the data

<figure class="section-figure">
  <img src="/images/hugging-face-banyan-agentic-resource-discovery-section-01.svg" alt="Question moves to an ARD discovery registry, an OKF metadata record describes an indicator, and the agent fetches actual data from the original publisher." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix illustration of the division between discovery and data retrieval; the catalog describes the source rather than mirroring the table.</figcaption>
</figure>

Many assistants rely on predefined tools for individual services. A researcher who needs data from several countries might otherwise need a separate connector for each statistical agency or an agent that repeatedly investigates unfamiliar websites. Banyan applies the [ARD specification](https://agenticresourcediscovery.org/) to make resources discoverable on demand. ARD helps a client identify the right resource before calling it; it does not replace the resource's existing API or execution protocol.

The announcement also uses the [Open Knowledge Format (OKF)](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md), a convention built around Markdown documents with structured metadata. A record can tell the assistant what a variable measures, which population or period it refers to, and how to reach the original data. An agent searching for an economic indicator could identify the publisher and series code without needing to memorize a database schema.

The distinction from ordinary retrieval-augmented generation (RAG) is important. Rather than retrieving a text passage that contains an old economic estimate, Banyan is meant to retrieve a description of a source from which the assistant obtains the relevant data. The source can have updated since the metadata was indexed. In ARD 1.0, interoperable catalog entries can also retain information about origin and trust when discovery services forward queries to one another.

## What the first benchmark suggests

<figure class="section-figure">
  <img src="/images/hugging-face-banyan-agentic-resource-discovery-section-02.svg" alt="Three paired bar comparisons show the announcement's average wall time 130.8 to 45.9 seconds, uncached context and output 41.2 to 18.3 thousand tokens, and inference cost 4.30 to 2.15 cents." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported results from the December 30 announcement, across its 18 multi-step questions and 720 attempts per setup. These are author-reported averages.</figcaption>
</figure>

The authors present a test consisting of 18 public-data questions requiring more than a single retrieval, with five runs per model and 720 attempts for each setup. Giving agents access to discovery reduced their average completion time from 130.8 seconds to 45.9 seconds, approximately 65%. Uncached context plus output tokens fell from 41.2 thousand to 18.3 thousand, around 56%. Average inference expense including discovery went from 4.30 cents to 2.15 cents, a 50% saving.

Their examples illustrate the kind of delay being addressed. In one case an agent looked for Greenland sled-dog statistics in an apparently sensible category, but the relevant publisher filed those figures under tourism instead. Finding a metadata record first can avoid such exploratory work. The authors report that the discovery setup matched or exceeded accuracy across the models evaluated.

These numbers are encouraging when a task requires navigating several unfamiliar databases. They are not independent results, nor do they establish similar savings for every assistant or dataset. Network latency, the model used, the cost of retrieval and whether the agent already has direct knowledge of the source can all change the comparison. The benchmark's 18 distinct questions are also a limited sample of possible public-data tasks.

## Where it fits into real research workflows

<figure class="section-figure">
  <img src="/images/hugging-face-banyan-agentic-resource-discovery-section-03.svg" alt="A federated search illustration shows separate public resource catalogs and a permission-controlled organizational catalog, with public and private data remaining at their original sources." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual illustration of federated discovery, not a guarantee about permissions or data residency for any particular deployment.</figcaption>
</figure>

At the date of the announcement, Banyan's coverage includes sources such as SEC EDGAR filings, the World Bank, Eurostat, the US Census and NOAA's ocean data. Catalog breadth is not the same thing as universal coverage. A researcher seeking a specific Indian municipal or state indicator still needs to check whether the relevant publisher and series exist in the index.

The announcement provides a Hugging Face-hosted MCP search endpoint and describes a standard CPU Space serving the index using precomputed embeddings, without requiring external API keys for that search service. Developers can alternatively work with the catalog's OKF files locally. Organizations may run their own registries for authorized internal metadata and combine discovery across registries while keeping data access controlled separately.

For a finance or policy researcher, the most valuable part might be the opportunity to verify an answer at the original source rather than depend on a chatbot's memory. An analyst should still confirm definitions, currency and reference periods, account for revised statistics, and inspect the actual retrieved data. Availability of an index record does not guarantee that access is permitted or that results are current. Banyan offers a standardized route to the source, but sound research still depends on the evidence obtained after discovery.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Hugging Face's December 30 announcement](https://huggingface.co/blog/agentic-resource-discovery)
- [Agentic Resource Discovery specification](https://agenticresourcediscovery.org/)
- [Open Knowledge Format specification](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md)
