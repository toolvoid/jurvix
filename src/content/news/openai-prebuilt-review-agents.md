---
title: "OpenAI's Three Review Agents: What Developers Get"
date: 2026-12-25T12:41:41+05:30
summary: "OpenAI's Agents API beta has three ready-made GitHub reviewers for code, test failures and security checks. Here is where each one fits."
category: tools
image: /images/openai-prebuilt-review-agents-cover-v2.webp
imageAlt: "Illustration of a code-review assembly line with a magnifying glass, test checklist and security shield."
source: https://developers.openai.com/api/docs/guides/agents-api/configuration
sourceName: "OpenAI Agents API configuration guide"
draft: false
---

OpenAI's Agents API beta now documents three ready-made review agents for developers. One reviews proposed code changes, one investigates failed automated tests and one looks for new security problems. You can use these as a starting point instead of building every reviewer from scratch.

The official developer guides were checked on December 25. They describe the templates and how to customize them, but the individual guide pages do not give separate publication dates.

## What are prebuilt review agents?

> **AI agent:** A model combined with instructions and tools, designed to carry out a task. A prebuilt agent comes with a starting configuration instead of requiring you to define everything yourself.

The templates in OpenAI's [agent configuration guide](https://developers.openai.com/api/docs/guides/agents-api/configuration) draw on workflows used by its own engineering teams. They bundle a model, task instructions and GitHub tools for reading information.

[GitHub](https://github.com/) is a service where developers keep code projects and collaborate on proposed changes. The documented templates help with analysis and reports rather than directly changing your repository.

## The three agents explained

| Agent | When to use it | What it gives you |
|---|---|---|
| `openai-code-review-v1` | Someone proposes a code change. | A review of potential bugs with evidence. |
| `openai-ci-v1` | An automated test or build fails. | A diagnosis based on logs and relevant earlier runs. |
| `openai-security-v1` | A change may affect existing safeguards. | A defensive review of possible regressions and missing evidence. |

A pull request is a proposal to change code. The code review agent reads the proposed changes and looks for problems before merging. The CI diagnosis agent focuses on continuous integration, or CI. That is an automated system for building software and running tests as changes arrive.

A security regression is a change that makes a protection less reliable than before. The security reviewer compares authorised code changes with an earlier state, and flags problems a maintainer should check.

![Read-only code and test evidence feeds a review agent, followed by a human checking the findings](/images/openai-prebuilt-review-agents-workflow.svg)

## What each agent can read

The [code review guide](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/code-review) describes reading a repository and its pull request information. The [CI diagnosis guide](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/ci-diagnosis) accepts a completed [GitHub Actions](https://github.com/features/actions) run and asks the agent to inspect logs and relevant earlier failures.

The [security review guide](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/security-review) describes an agent that reads files and compares an authorised change supplied to it. It identifies potential regressions and highlights where evidence is missing. It cannot certify an entire system is secure.

Use these reviewers only for code and repositories you have permission to inspect.

## What can they not do by default?

The official examples use read-only GitHub access. That means you should not expect the prebuilt templates to push a fix, retry a failed GitHub Actions job or merge a pull request. Your application or a human maintainer still needs to decide what happens next.

These are Agents API templates, not a free button that automatically appears for every ChatGPT user. The API is in beta, which means features can change while the service is being developed. A developer needs API access and an authorised, narrowly scoped GitHub connection.

The templates are adjustable. Replacing instructions or tools can change the review's behaviour. Store credentials securely, use the smallest read permissions needed and avoid sending private source code to a service without permission.

## A read-only review with a known answer

<figure class="section-figure">
  <img src="/images/openai-prebuilt-review-agents-explainer-v2.svg" alt="The fictional shipping policy pays a delivery fee for orders 499 and lower and gives free delivery from 500. The changed rule incorrectly charges a fee at exactly 500, while results for 499 and 501 stay unchanged." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A local comparison of two rules using the article’s sample orders, not a measured OpenAI agent result. - Jurvix illustration.</figcaption>
</figure>

Consider a fictional shop repository. Its shipping policy gives free delivery on orders of ₹500 or more. A proposed edit changes the condition from `total >= 500` to `total > 500`. Existing tests check ₹499 and ₹501. Both still pass.

| Order | Before the edit | After the edit |
| --- | --- | --- |
| ₹499 | Delivery fee | Delivery fee |
| ₹500 | Free | Delivery fee |
| ₹501 | Free | Free |

Give the reviewer the change and the written policy. Ask for the smallest input that changes the result, a reference to the affected line and a proposed regression test. A useful answer identifies ₹500 and explains why the two existing checks missed it.

The table follows from a local Node.js check of the two comparisons at ₹499, ₹500 and ₹501. Jurvix used a fictional policy and ran the comparisons directly. The OpenAI agent itself was not run.

## How OpenAI bills a review

Prebuilt agents still consume model tokens when they review code. API charges depend on the selected model and tools used. A large review that requires reading many files may generate more usage than a small change. Review [OpenAI's API pricing](https://developers.openai.com/api/docs/pricing) and set a budget before connecting an automated workflow.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [OpenAI: Configuring Agents](https://developers.openai.com/api/docs/guides/agents-api/configuration)
- [OpenAI: Code review agent](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/code-review)
- [OpenAI: CI diagnosis agent](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/ci-diagnosis)
- [OpenAI: Security review agent](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/security-review)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
