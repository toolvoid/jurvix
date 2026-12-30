---
title: "Amazon Bedrock Runs Codex Agents While You Control Their Tools"
date: "2026-12-30T07:33:05+05:30"
summary: "A new AWS technical guide explains durable OpenAI agent sessions, customer-controlled tool execution and IAM permissions, with preview access documented in Mumbai."
category: "tools"
tags: ["Amazon Bedrock","OpenAI Codex","AI agents","Cloud infrastructure","AWS IAM"]
draft: false
image: "/images/aws-bedrock-managed-codex-agents-cover.webp"
imageAlt: "A cloud-hosted agent coordinating work inside a separate, guarded developer computing environment."
source: "https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/"
sourceName: "AWS Machine Learning Blog"
---

An AI assistant that reads a document and answers a question is easy to understand. One that investigates a hundred documents, runs programs, waits for corrections and remembers what it has already done presents a different engineering problem. Who runs the programs? Where is the history saved? What happens if the connection drops?

AWS addressed those questions in a [December 28 technical walkthrough](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/) of Amazon Bedrock Managed Agents for OpenAI (BMA). This is not a first-ever launch: a [September 29 announcement](https://aws.amazon.com/about-aws/whats-new/2026/09/bedrock-managed-agents-preview/) introduced the preview. The newer guide is useful because it shows precisely how the managed Codex machinery fits into a customer's infrastructure, including an invoice-checking example.

## Which parts does AWS actually manage?

The language model and the agent harness are different things. A model produces an answer or proposes an action. A harness runs the surrounding software: it obtains the result, supplies it to the model and continues the task. An engineer building that loop independently must also decide how to record failures, handle tool results and preserve enough context for the next step.

BMA operates OpenAI's Codex harness in Amazon Bedrock. It handles the conversation state and orchestration, including context compression and optional parallel subagents. Developers configure the model, instructions and available capabilities, rather than hosting the orchestration service themselves. This is particularly relevant to work that spans multiple requests over time.

<figure class="section-figure">
  <img src="/images/aws-bedrock-managed-codex-agents-section-01.svg" alt="Architecture diagram showing an application sending authenticated requests to Bedrock, which hosts the Codex harness and model, and a separate customer environment handling local tools." width="960" height="540" loading="lazy" decoding="async">
  <figcaption>The harness and execution environment are different layers, even when both belong to a cloud deployment. - Jurvix illustration.</figcaption>
</figure>

There are three ways to arrange execution, according to the [service documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai.html). With no execution environment, an agent can converse and use permitted remote tools through AgentCore Gateway, but cannot run a local command. A self-hosted environment puts commands on a machine the developer operates. The AgentCore Runtime option instead uses a managed container in the customer's AWS account. The local execution process connects outward to Bedrock.

This matters commercially because a team can build several agents around one common infrastructure without rewriting the plumbing each time. But a shared runtime architecture is not a guarantee of identical behavior, accuracy or reliability across models.

## A session can outlast a browser tab

Think of a software company investigating a customer support ticket. On day one, its agent retrieves logs from an authorized system, identifies a likely cause and requests clarification. A human replies the next day with the affected version. If the conversation belongs to the same BMA session, the agent can continue rather than repeat the entire investigation.

AWS distinguishes a reusable agent configuration from an individual session and the work performed for each message. Live events let the application follow progress; retained records allow it to inspect what happened after a turn. In contrast, a new session starts without the previous session's conversational history. The company's sample repository includes [reference implementations](https://github.com/openai-on-aws/bedrock-managed-agents).

<figure class="section-figure">
  <img src="/images/aws-bedrock-managed-codex-agents-section-02.svg" alt="Timeline for an illustrative support issue across two days: retrieve logs and record findings, pause for user information, continue in the same session, then export evidence." width="960" height="540" loading="lazy" decoding="async">
  <figcaption>Illustrative workflow: a user can supply the missing information in a later turn without deliberately rebuilding the previous context. - Jurvix illustration.</figcaption>
</figure>

Developers should assign independent jobs distinct session identifiers. Reusing a case identifier for an unrelated customer could mix confidential context. They should also separately manage exported artifacts and workspace cleanup: deleting the Bedrock conversation does not necessarily remove files written elsewhere.

## Permissions and costs are still the developer's responsibility

Authentication uses AWS role credentials and SigV4 request signing rather than a directly supplied OpenAI API key. AWS's [permission setup guide](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai-prerequisites.html) defines different identities for the calling application, Bedrock's session role and, where applicable, the execution environment. That creates useful permission boundaries, but those boundaries need intentional configuration.

<figure class="section-figure">
  <img src="/images/aws-bedrock-managed-codex-agents-section-03.svg" alt="Three separate identities for application, session and execution, illustrated alongside a read-only repository and a blocked deployment credential." width="960" height="540" loading="lazy" decoding="async">
  <figcaption>Grant capabilities at the relevant identity boundary; do not treat a model's instructions as an access-control system. - Jurvix illustration.</figcaption>
</figure>

For the support-ticket example, a reasonable setup is a read-only log query, a restricted case workspace and an approval requirement before updating production. Test what happens if a retrieved document contains misleading instructions. Check whether the event record is sufficient for a human to reproduce the findings. An agent that proposes a fix should not automatically acquire the credentials to deploy it.

The preview announcement initially named three US regions. As of December 30, current documentation also lists Asia Pacific (Mumbai), making it worth examining for Indian teams. AWS says there is no separate BMA service fee during preview; model inference and any supporting AWS resources remain billable. A project with a container running all day could cost money even if the agent spends much of that time waiting.

The next useful comparison is cost and completion quality per real support case, not tokens per second. A team evaluating BMA against its existing agent could measure how many cases finish, how many require intervention, how many tool calls fail and the total bill. Jurvix has not run that benchmark. AWS has taken over parts of the agent infrastructure; the customer still decides what the agent may do.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [AWS's December 28 technical walkthrough](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)
- [September 29 preview announcement](https://aws.amazon.com/about-aws/whats-new/2026/09/bedrock-managed-agents-preview/)
- [Amazon Bedrock Managed Agents documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai.html)
- [AWS IAM prerequisites](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai-prerequisites.html)
- [Official sample repository](https://github.com/openai-on-aws/bedrock-managed-agents)
