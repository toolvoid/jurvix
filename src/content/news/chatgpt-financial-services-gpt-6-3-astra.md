---
title: "ChatGPT for Financial Services gets GPT-6.3 Astra"
date: 2026-12-24T22:55:49+05:30
summary: "OpenAI upgraded its finance product on December 22. Here is what is new, what the test scores show and who can actually get it."
category: tools
image: /images/chatgpt-financial-services-gpt-6-3-astra-cover-v2.webp
imageAlt: "A magnifying lens inspects financial evidence and spreadsheet-like records."
source: https://openai.com/index/chatgpt-financial-services-updates/
sourceName: OpenAI
draft: false
---

OpenAI upgraded [ChatGPT for Financial Services](https://openai.com/index/introducing-chatgpt-financial-services/) on December 22 with GPT-6.3 Astra, a new search index and company screening tools. For an analyst checking a spreadsheet, one change matters before the model starts calculating. The search system now does more work in advance to find details buried in filings.

## What changed

The model and the institutional plan launched on different dates.

- **September 10:** OpenAI [launched ChatGPT for Financial Services](https://openai.com/index/introducing-chatgpt-financial-services/), using GPT-6 Astra.
- **December 11:** OpenAI [introduced GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), a general model that is not only for finance.
- **December 22:** OpenAI [brought that model into the finance product](https://openai.com/index/chatgpt-financial-services-updates/), along with new tools and more licensed data.

![Diagram showing source data and an AI model feeding reviewable evidence, then a workbook or memo that a person checks](/images/chatgpt-financial-services-gpt-6-3-astra-workflow.svg)

The new pieces:

- **Company screening.** You set conditions, such as revenue growth and positive operating income, and get a list of matching companies. The results give analysts a shortlist to investigate.
- **Term-sheet comparison.** A term sheet summarises the proposed terms of a deal. Bankers can forward two versions by email to compare fees, borrowing limits and interest rates side by side.

- **Earnings calls.** Transcript passages link to the recording, where one is available, so you can hear what management actually said.
- **Office work.** Research context carries into Office add-ins, and firms can use their own templates.

Ready-made specialist methods, such as discounted cash flow or pitch-deck skills, are [not bundled](https://help.openai.com/en/articles/20001613-setting-up-and-using-chatgpt-for-financial-services). Teams have to set up and test their own.

## Why financial search is the interesting part

<figure class="section-figure">
  <img src="/images/chatgpt-financial-services-gpt-6-3-astra-explainer-v2.svg" alt="Two bars compare 120,000 prior-year paid shipments with 132,000 current shipments including 12,000 free samples. Excluding those samples yields 120,000 paid current shipments." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>This fictional footnote exercise illustrates consistent financial definitions; it is not investment analysis or an Astra benchmark. - Jurvix illustration.</figcaption>
</figure>

OpenAI says its models spend more time processing and summarising financial documents before anyone searches them. The new index uses the infrastructure behind ChatGPT web search. OpenAI also trained Astra to reconcile evidence across documents.

Consider a fictional manufacturer. Its annual report shows 120,000 units shipped last year and 132,000 this year. That looks like 10% growth. A footnote says the company started counting 12,000 free samples this year. Exclude those samples and paid shipments are flat, assuming last year’s units were all paid.

A reviewer could catch the difference by asking for the definition of “shipped” in each report and a link to the relevant footnote. This is an illustration of a reporting change, not a result from running Astra.

## What the test scores show

A benchmark gives systems a common set of tasks. Here, the question changes between tests. Can a model analyse a complete file? Can it also track down the right documents?

![Two separate score panels: OpenAI's internal test puts GPT-6.3 Astra ahead of Claude Fable 5.2, while the independent Vals test puts Claude Fable 5.2 ahead](/images/chatgpt-financial-services-gpt-6-3-astra-benchmarks.svg)

**OpenAI's own test.** On 56 internal investment banking tasks, OpenAI [reports](https://openai.com/index/chatgpt-financial-services-updates/) a mean score of 50.9% for GPT-6.3 Astra and 46.8% for Claude Fable 5.2. On this test, OpenAI puts Astra’s average cost per task about **70% below Fable’s**. OpenAI gave both models all the information needed for each task. That design tests judgement with the evidence already in hand.

**An independent test.** On the December 22 [Vals Finance Agent v2.1 leaderboard](https://www.vals.ai/benchmarks/fabv2-1), agents could look up public filings and web pages, query documents, calculate and check price history. Vals ran all the agents in its own test environment, called a harness. Its six tools covered regulatory filings, web search, page parsing, document retrieval, calculations and price history.

| Model | Rank | Score | USD per test |
| --- | --- | --- | --- |
| Claude Fable 5.2 | 1 | 69.47% | $4.83 |
| GPT-6.3 Astra | 12 | 65.95% | $10.19 |

On this Vals run, Astra’s reported cost per test was just over twice Fable’s. Neither comparison tells a bank how much its own workflow would cost. The tasks, tools and scoring differ, so each percentage belongs to its own test.

**What changed when OpenAI switched indexes?** [OpenAI ran its own comparison](https://openai.com/index/chatgpt-financial-services-updates/) using two external benchmarks, FrontierFinance and Vals Finance Agent v2.1. OpenAI says Astra’s score rose at all five reasoning effort settings on each benchmark when the company switched to the new index. Vals used its own tools for the public leaderboard above. Those rankings cannot tell us how much the new index helped.

## Who can get it

It is a [separate institutional plan](https://help.openai.com/en/articles/20001517-chatgpt-for-financial-services) built on ChatGPT Enterprise. Access depends on the organisation and on data provider rules, and existing Enterprise customers can request access through their account team. New customers can contact OpenAI sales for a quote.

![Diagram showing that the GPT-6.3 Astra model and ChatGPT for Financial Services are different things, with the finance plan needing an eligible institution](/images/chatgpt-financial-services-gpt-6-3-astra-access.svg)

The plan applies to the whole workspace. OpenAI says standard Enterprise seats and Financial Services seats cannot be mixed in one workspace. A Plus or Business subscription also gives no automatic access. OpenAI quotes the institutional plan separately from the model’s API rates.

## What data is included, and its limits

OpenAI’s [dataset list](https://help.openai.com/en/articles/20001517-chatgpt-for-financial-services) covers selected parts of provider catalogues. Firms can also connect existing subscriptions separately. Those connections depend on the firm’s licences and workspace permissions.

- **SEC EDGAR** provides public regulatory filings, including those from US companies.
- **Daloopa** supplies historical company figures with a 24-hour delay and a limit of 3,000 data points per user per month.
- **Nasdaq** US equity quotes come through Financial Modeling Prep with a delay of at least 15 minutes.
- **LSEG / Reuters News** requires both access from the United States and employment by a US-domiciled or US-incorporated entity of an eligible financial firm.
- **LSEG I/B/E/S** adds analyst consensus estimates covering nine financial metrics and five years of historical estimates. A consensus estimate summarises analysts’ forecasts for a measure such as revenue.
- **Grata Intelligence** adds private company profiles, ownership information and revenue estimates.

The [Financial Services Terms](https://openai.com/policies/financial-services-terms/) restrict how customers can reuse partner data. For example, the included rights do not allow customers to train AI models on Reuters reporting. Exporting a spreadsheet leaves the provider’s licensing limits in place.

## What it means for India

As of December 24, 2026, the public plan and data pages do not confirm Indian retail access, India-specific pricing or the extent of coverage for NSE or BSE companies. A team in India would need to check its data rights source by source. A US employer alone would still leave someone accessing the service from India outside the listed Reuters News terms.

On December 10, the Reserve Bank of India issued [voluntary guidance on responsible AI in finance](https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13782&Mode=0). Existing obligations still apply. The guidance does not approve this product.

For a team reviewing a draft workbook, practical checks include recording the source and date of each figure, recalculating totals and assigning a qualified person to review assumptions before relying on the result.

*AI assistance disclosure: AI tools helped draft and edit this article and check the linked sources. This review used published materials without hands-on access to the plan or independent benchmark runs. The shipment example is fictional. This article provides product information and does not offer investment advice.*

*Cover: AI-generated editorial illustration by Jurvix.*
