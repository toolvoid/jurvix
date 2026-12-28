---
title: "How Google used ADK and MCP to spot a cooling shortage"
date: 2026-12-26T10:11:25.970+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Google says its internal supply chain tool spotted a chiller shortage when delivered units still appeared available for a future data centre."
category: tools
image: /images/google-adk-mcp-data-centre-chillers-cover-v2.webp
imageAlt: "A data-centre cooling plant with pipes and a glowing outline marking an absent chiller."
draft: false
---

A cooling unit can arrive exactly where it belongs and still cause a planning problem. If it also appears on a list of spares, a second data centre may be counting on equipment it will never receive.

In a [December 22, 2026 engineering report](https://developers.googleblog.com/en/how-google-builds-a-data-center-supply-chain-ai-platform-with-adk-and-mcp/), Google explained how its supply chain team uncovered that kind of error. The company says the team caught a shortage of several chillers months before a new campus needed them.

## Why did the spare chillers disappear?

Chillers help remove heat from a data centre. Google had placed a bulk order and assigned some units to sites. When one planning system updated another, rows for direct deliveries went missing from the forecast. Dozens of machines already delivered still counted towards the reserve.

A supply chain manager and a planner used an AI assistant to compare orders, supplier receipts, delivery tickets and plans. The assistant listed the units that had gone straight to sites. Staff could check them individually. Management then changed the purchase order and reassigned spare units, according to Google.

![An order and delivery record point to the same unit. Checking its destination prevents a planner from counting it again.](/images/google-adk-mcp-data-centre-chillers-guide.svg)

## How did Google use ADK and MCP?

Google used its [Agent Development Kit](https://google.github.io/adk-docs/), or ADK, to organise the steps an assistant follows when someone asks a question. A shared catalogue tells the software which records to consult and what each field means.

Google also made those tools available through the [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro), or MCP. This gives different assistants a common way to ask for data. An engineer building a dashboard can use the same rules as a planner asking a question in chat. Both have to pass access checks.

The distinction matters when a word like “available” has two meanings. A supplier might have delivered a unit, but that doesn’t tell the next campus whether it can have it. Sharing a definition lets both teams check the same question.

## Who gets to change an order?

<figure class="section-figure">
  <img src="/images/google-adk-mcp-data-centre-chillers-explainer-v2.svg" alt="A simplified warehouse example starts with ten pumps, four assigned and six remaining. After one of the remaining pumps is delivered elsewhere, the available count must drop to five." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Hypothetical example of reconciliation and staff review, not Google’s actual pump or chiller inventory. - Jurvix illustration.</figcaption>
</figure>

Google says its internal system checks records and flags differences for people to review. It leaves the decision to change a plan with staff. The team also describes using AI to read messy notes and contracts while conventional code handles exact sums.

Here’s a way to check a similar tool at work. Imagine a sheet with ten pumps, four already assigned. Ask for the six remaining units by serial number. Then mark one as delivered to another building. If the tool still offers six, you have a specific record to investigate.

Google describes a system it built for its own operations. The account gives readers a worked example but no independent estimate of savings for another business.

## The architectural lesson is shared business rules

Google says its planning data spans more than 100 sources across over a dozen systems. The company also describes manufacturing lead times of nine to twelve months or longer for some heavy infrastructure. A duplicate count can therefore become a construction problem long before a server is due to arrive.

Its technical account describes a shared catalogue that specifies authoritative tables, required filters and the order in which sources take precedence. Queries against structured records are checked before reaching BigQuery or Spanner. A separate path retrieves relevant contracts and extracts information into structured fields, which ordinary code can then aggregate.

A smaller company does not need Google's infrastructure to apply the underlying principle. A warehouse with two tracking systems can define one rule for when a product counts as allocated, retain the unique serial number, and record the date of each data snapshot. A useful reconciliation report must show the records that disagree, not just an AI-generated total.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Google’s internal platform design and chiller case study](https://developers.googleblog.com/en/how-google-builds-a-data-center-supply-chain-ai-platform-with-adk-and-mcp/)
- [Official ADK documentation](https://google.github.io/adk-docs/)
