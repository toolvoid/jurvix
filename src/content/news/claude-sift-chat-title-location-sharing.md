---
title: "Claude Sent Chat Titles and Some Location Data to Fraud Vendor Sift: Who Was Affected?"
date: "2027-01-01T11:32:20+05:30"
summary: "Anthropic says titles, certain page addresses and limited mobile location data were unintentionally shared with Sift. Full conversations were not shared; the company says fixes and vendor deletion are underway."
category: "industry"
tags: ["Anthropic","Claude","Sift","AI privacy","Fraud prevention","Data protection"]
draft: false
image: "/images/claude-sift-chat-title-location-sharing-cover.webp"
imageAlt: "Abstract chat title cards and a location pin flow toward a separate screening service."
source: "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider"
sourceName: "Anthropic Help Center"
---

A chat title might look like an innocuous label in a sidebar. But when an assistant generates that title from a conversation, it can contain details the user never intended to send to an outside service. Anthropic has disclosed that some such labels and other information were sent to Sift, a fraud-prevention supplier, in error.

In its [official help-center notice](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider), Anthropic says it unintentionally supplied chat, project and artifact titles, certain page addresses and, under limited circumstances, mobile location information. The company says that Sift did not require all these details and that it is correcting the problem. This is an additional disclosure, distinct from the device-information test [Jurvix previously covered](/news/anthropic-claude-device-check-removed/).

## What information could Sift receive?

<figure class="section-figure">
  <img src="/images/claude-sift-chat-title-location-sharing-section-01.svg" alt="Conceptual diagrams of chat, project and artifact titles, page addresses, and limited permitted mobile location passing to Sift; full conversations and API requests or responses excluded according to Anthropic." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Data categories in Anthropic's new disclosure; not a reconstruction of the vendor's systems. - Jurvix illustration.</figcaption>
</figure>

According to Anthropic, titles are normally generated as short descriptions of Claude conversations. They can nevertheless contain verbatim portions of a prompt or text entered by the user who renamed the conversation. Think of a student naming a chat after a specific research subject or a manager including a confidential project name. Even if the underlying messages remain private, the label can reveal meaningful context.

Some URLs could also contain information from the page itself. The notice explains that a link used to open Claude with an already-filled prompt can embed that prompt in its address. Claude Console addresses could include search text, usage filter information or the beginning of an example prompt from a shared Playground link. These are different pathways from transmitting a complete transcript.

The company also reports that Sift may have obtained location information in limited instances where a user allowed location access in Claude's mobile application. Anthropic has not stated in the notice a total number of impacted accounts, or described the exact location precision or frequency in those cases.

Anthropic says whole conversations were not transferred under this incident and that API request and response contents were not shared. Sift has also told Anthropic that it does not train its models on the received title information. These are the companies' statements, not findings from a separate Jurvix investigation.

## Which Claude products and dates are listed?

<figure class="section-figure">
  <img src="/images/claude-sift-chat-title-location-sharing-section-02.svg" alt="Timeline of affected Claude product surfaces: web and Desktop June 2024 to December 2026; Code web January to May 2026; Code Desktop January to December 2026; Duet September to December 2026; location on eligible mobile releases September 2025 to July 2026." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The reported windows vary across product surfaces. Mobile location also required permission. - Jurvix illustration.</figcaption>
</figure>

The disclosure covers title data from Claude on the web and in Claude Desktop across all subscription plans between June 2024 and December 2026. The stated period for Claude Code on the web is January through May 2026; for Claude Code within the desktop app, it is January through December. Claude Duet on the web or desktop is listed from September through December 2026.

For the limited location issue, the notice identifies mobile app releases from September 2025 to July 2026, provided the user had granted location access.

Anthropic says titles were not supplied from its Claude API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry, terminal-based Claude Code, Claude Desktop configured for third-party services or Claude for Government. That exclusion specifically concerns title transfers; it should not be expanded into a broader claim about all data processing across those products.

The date ranges describe affected product surfaces, not an assurance that every account or every single title within a range was transmitted.

## Is the data deletion complete?

<figure class="section-figure">
  <img src="/images/claude-sift-chat-title-location-sharing-section-03.svg" alt="A remediation flow shows Anthropic's correction, vendor data deletion and audit of other vendors; all are reported as underway, not complete." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Anthropic reports corrections and deletion work; the notice does not establish completion. - Jurvix illustration.</figcaption>
</figure>

Anthropic describes its correction as ongoing and reports that Sift is cooperating on removing the relevant information from its systems. The notice does not yet confirm completion of either the entire remediation or the deletion process, or provide independent proof of which records were removed.

It also says it is auditing information passed to other suppliers and will amend the disclosure if it discovers more unintended sharing with Sift. That is a commitment to review rather than evidence of other vendors receiving the same data.

The earlier fraud-prevention device test concerned details about devices and systems. This notice concerns information transmitted to the external fraud vendor, including account-related conversational labels and, in particular circumstances, location information. The distinction matters because the dates, product scope and kinds of data differ.

## What can users do now?

<figure class="section-figure">
  <img src="/images/claude-sift-chat-title-location-sharing-section-04.svg" alt="Three recommended update steps show upgrading mobile to at least 1.260709, refreshing browser tabs and restarting Claude Desktop." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The notice's user-side refresh and update steps cannot erase data already transferred. - Jurvix illustration.</figcaption>
</figure>

Anthropic recommends checking that the mobile app is at least version 1.260709, refreshing open Claude or Duet browser tabs, and restarting Claude Desktop. Those steps are intended to pick up the updated protections; they cannot themselves remove data that already reached a third party.

Users handling sensitive tasks can consider what appears in chat titles or shared prompt URLs, review unnecessary mobile permissions and, where relevant, follow their workplace's incident reporting process. That is useful irrespective of the model or service being used.

For developers designing assistants, the larger lesson is to evaluate the complete data trail. A privacy review that focuses only on model inputs and outputs may overlook metadata generated from those messages. Fraud screening can be legitimate, but its integration should receive only the information required for its stated function.

*Cover: AI-generated editorial illustration by Jurvix, not a screenshot.*

## Sources

- [Anthropic Help Center: chat titles and location disclosure](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)
- [Anthropic's separate earlier device-test notice](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)
