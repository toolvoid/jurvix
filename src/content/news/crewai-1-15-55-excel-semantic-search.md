---
title: "CrewAI adds Excel search for questions about text"
date: 2026-12-28T08:19:07+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "CrewAI 1.15.55 adds semantic search across Excel files. A returns log shows when a search by meaning helps and when the workbook still matters."
category: tools
draft: false
image: /images/crewai-1-15-55-excel-semantic-search-cover-v2.webp
imageAlt: "A magnifying lens highlights related rows in an illustrated spreadsheet."
---

[CrewAI 1.15.55](https://github.com/crewAIInc/crewAI/releases/tag/1.15.55) adds a tool for finding information in Excel files by meaning. That could help a support team find complaints that describe the same fault in different words, especially when nobody assigned consistent issue codes.

The release went out at 22:01 UTC on December 26, or 3:31 am in India on December 27. The project calls the new component [XLSXSearchTool](https://github.com/crewAIInc/crewAI/blob/1.15.55/docs/edge/en/tools/file-document/xlsxsearchtool.mdx). Its documented job is retrieval, a distinction that matters when a question combines text and money.

## Three entries in a returns log

Consider a fictional workbook with these notes and refund amounts.

- Order A17, “Box arrived empty”, ₹650.
- Order A18, “Only the packing paper was inside”, ₹900.
- Order A19, “Empty box returned after replacement”, ₹500.

A support lead wants to know how much the shop refunded because goods were missing on delivery. Searching for the exact words “empty box” could turn up the return while missing both deliveries. A search by meaning gives the team a way to ask for descriptions of parcels delivered without their contents.

![Returns log example. Find similar descriptions. Verify rows by order ID. Total verified amounts](/images/crewai-1-15-55-excel-semantic-search-guide.svg)

*Returns log example · Jurvix illustration*

Here the reviewer would keep A17 and A18. Their refunds total **₹1,550**. Including A19 would raise the figure to ₹2,050 and count a different event. Those figures come from the invented rows above. Which rows the tool would actually return remains an open question for a trial.

## A check before using this in a report

Keep the order identifiers alongside the text so each result can be traced back to the workbook. Include at least one example where a customer mentions the same object in a different context, as A19 does. That tests whether the search can separate an incoming return from an outgoing delivery.

For a monthly total, use the complete set of qualifying records and recalculate the figures in the spreadsheet. The [CrewAI](https://github.com/crewAIInc/crewAI) release describes semantic search and makes no promise that this tool refreshes formulas or retrieves every matching row.

## What the tool needs to read a workbook

<figure class="section-figure">
  <img src="/images/crewai-1-15-55-excel-semantic-search-explainer-v2.svg" alt="A workbook on a local computer flows into a configured retrieval tool, which can use embedding and summarisation services and a vector database outside the workbook itself." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Local storage and processing architecture are different questions; default and configured provider choices matter. - Jurvix illustration.</figcaption>
</figure>

The [versioned documentation](https://github.com/crewAIInc/crewAI/blob/1.15.55/docs/edge/en/tools/file-document/xlsxsearchtool.mdx) describes two ways to initialise it: attach a particular workbook at setup, or supply the workbook when the agent calls the tool. For a department that processes a fixed returns report, the first option avoids having to choose a file for each question.

There is another detail worth checking before connecting company records. The documented default uses OpenAI services for embeddings and summarisation; the embedding provider and vector database can be configured. Local storage of the original file does not by itself establish that its contents remain on the computer during indexing and search.

A useful deployment decision is therefore whether the workbook contains information that may be sent to the configured provider. A test workbook with fabricated customer details is a better starting point than a genuine customer database. Confirm the access controls and retention terms for the actual configuration, and keep exact arithmetic in spreadsheet formulas or a database query where the input set can be audited.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [CrewAI release 1.15.55](https://github.com/crewAIInc/crewAI/releases/tag/1.15.55)
- [XLSXSearchTool documentation at release](https://github.com/crewAIInc/crewAI/blob/1.15.55/docs/edge/en/tools/file-document/xlsxsearchtool.mdx)
- [CrewAI project](https://github.com/crewAIInc/crewAI)
