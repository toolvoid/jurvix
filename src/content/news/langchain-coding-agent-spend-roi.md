---
title: "LangChain Finds Half Its Claude Code Spend Never Reaches a Pull Request"
date: "2026-12-30T21:09:34+05:30"
summary: "A new LangChain engineering report explains why token usage alone misrepresents coding-agent value and proposes measuring the cost of completed tasks and merged code."
category: "industry"
tags: ["LangChain","Claude Code","Coding agents","AI economics","Developer productivity","Model routing"]
draft: false
image: "/images/langchain-coding-agent-spend-roi-cover.webp"
imageAlt: "A laptop displays a code workflow with coins branching toward a completed task and a research magnifier."
source: "https://www.langchain.com/blog/engineering-leaders-roi"
sourceName: "LangChain engineering blog, December 29"
---

How much does it cost an AI coding assistant to produce a useful result? That is not the same as asking how many tokens were consumed, or how many lines of code were generated. A lengthy troubleshooting conversation might never produce a code change but still save a human engineer hours. On the other hand, an agent can generate an impressive patch that gets rejected and consumes an expensive review.

In a [December 29 engineering blog post](https://www.langchain.com/blog/engineering-leaders-roi), LangChain disclosed an interesting observation from its own engineering organization: approximately half of its Claude Code spending did not reach a pull request. Most of that non-PR work involved investigation, such as exploring a repository or answering a technical question. That nuance is central to the story: no pull request does not automatically mean wasted money.

## Start with outcomes instead of tokens

LangChain's approach connects the costs of agent conversations to measurable work. It distinguishes the cost of finishing a task from the cost of getting a pull request merged. A pull request, or PR, is a proposal to change a codebase; merging that PR accepts the code into the target branch. This makes it a useful intermediate measure, although even merged software must be tested in production before its broader benefit becomes clear.

<figure class="section-figure">
  <img src="/images/langchain-coding-agent-spend-roi-section-01.svg" alt="An approximate half-and-half division of LangChain's Claude Code spending, contrasting work connected to pull requests with work that never reaches one. Investigation is the majority of the latter, but its share is unspecified." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>LangChain's internal observation is approximate. Non-PR spending includes valuable investigation and cannot all be classified as waste. - Jurvix illustration.</figcaption>
</figure>

The challenge is to establish a consistent definition of success. A bug fix might need to pass a regression test and receive human approval. A code investigation might instead need to identify the cause of a defect with enough supporting evidence for another developer to reproduce it. Joining a session to a work item makes it possible to account for those two types of work separately.

LangChain does not disclose the absolute dollar amount of the spend behind its observation, the precise share of investigation, or comparable data from all engineering organizations. The article is an internal engineering perspective from a company selling agent tooling. It is useful evidence of one team's experience, not an industry-wide estimate of waste.

## Why model choice can make the numbers deceptive

The blog also argues that organizations should consider whether their default model is actually appropriate for each job. This is especially important when developers rely on an expensive reasoning model for tasks ranging from a simple documentation adjustment to a complex architectural change.

The broader [Accenture AI tokenomics report](https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy27/q1/ACN-CIO-Guide-AI-Tokenomics-Report.pdf) analyzed 9,368 eligible occupational tasks, using five criteria to assess whether frontier-grade capability was necessary. Its analysis assigned roughly nine out of ten to work that did not require the highest tier, and separately cited data indicating that 54% of AI requests are sent to a tier above what the task requires. This is not a test of 9,368 software PRs.

The lesson is not that every job should use the cheapest available model. A weaker model that needs four attempts, generates a faulty patch and consumes extra human debugging time can cost more overall. Teams should compare equivalent tasks, including model retries and the time required to verify the work.

## A practical example: reading the cost ledger correctly

Consider a fictional team that spends $240 on coding-agent usage for a week. It attributes $150 to development work connected with PRs: $120 to eight merged PRs and $30 to two rejected changes. The remaining $90 covers investigation and other work. The team verifies six completed investigations costing $60; another $30 has no verified outcome.

<figure class="section-figure">
  <img src="/images/langchain-coding-agent-spend-roi-section-02.svg" alt="A hypothetical 240 dollar weekly ledger: 120 dollars merged work, 30 rejected changes, 60 completed investigations, 30 without a verified outcome. Eight merged PRs at 150 dollars in PR-related spend yield 18.75 dollars per merged PR." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative calculation by Jurvix using invented, explicitly hypothetical numbers, not LangChain's real finances. - Jurvix illustration.</figcaption>
</figure>

The eight merges represent a cost of $18.75 each if the denominator is eight and the numerator includes all $150 PR-related spending. If only successful changes are counted in the numerator, it is $15 each, a superficially more attractive number that ignores spend on rejected work. The six completed investigations separately cost $10 per verified finding. The $30 of work without an established outcome warrants examination, but the team's $90 outside PRs is not the same as $90 wasted.

The next step would be to include human review time, rework, defect rates and whether completed tasks actually supported a product objective. Only then is it possible to discuss financial return rather than merely a model-usage ratio. As [Menlo Ventures' 2026 market estimate](https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/) places enterprise AI coding application spend at $34 billion, making this distinction matters far beyond one development team.

*Cover: AI-generated editorial illustration by Jurvix, not a captured LangSmith dashboard.*

## Sources

- [LangChain: Five questions engineering leaders should ask to drive ROI](https://www.langchain.com/blog/engineering-leaders-roi)
- [Accenture: The CIO's guide to AI tokenomics, pages 30–31](https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy27/q1/ACN-CIO-Guide-AI-Tokenomics-Report.pdf)
- [Menlo Ventures: 2026 State of Enterprise AI](https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/)
