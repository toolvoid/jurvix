---
title: "Claude 5.6 JSON Failures Can Still Cost You Money"
date: 2026-12-25T12:41:41+05:30
summary: "Claude 5.6 can return incomplete structured JSON and still bill developers. Learn how to catch the error before it reaches your app."
category: tools
image: /images/claude-5-6-json-billing-cover-v2.webp
imageAlt: "An incomplete structured-data document sits beside a symbolic billing coin."
source: https://claude.com/changelog/structured-outputs-v2
sourceName: "Anthropic structured outputs changelog"
draft: false
---

Anthropic's new [Claude 5.6 models](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) can fail to return the exact JSON format a developer asks for, even when the API says the request succeeded. You can still be charged for the response. If your app expects every AI answer to fit a fixed form, check before switching models.

The change was [announced on December 21](https://claude.com/changelog/structured-outputs-v2) for both Claude Opus 5.6 and Claude Sonnet 5.6. It is separate from the [research restrictions on Claude 5.6](/news/claude-5-6-what-is-blocked/) we covered earlier. Here, the issue is what your app receives, not what questions users can ask.

## What is structured JSON output?

> **JSON** is a common way for programs to exchange information in a predictable format. A **schema** is the rulebook that defines which fields and types are allowed.

Imagine a receipt-reading tool. Your app needs the shop name, spending amount and date. Instead of returning a paragraph, the AI sends a JSON object with those three fields. If the response is incomplete, your app might save the wrong amount, show a blank receipt or fail completely.

![Send a schema, check the stop reason, then use or discard the result](/images/claude-5-6-json-billing-flow.svg)

## What changed with Claude 5.6?

Anthropic calls the new feature Structured Outputs v2. According to its [troubleshooting guide](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting), an output can rarely fail to match a schema on models newer than 5.5. Instead of the expected data, your app may get incomplete JSON or no useful output.

The direct [Claude API](https://platform.claude.com/docs/en/api/overview) can return HTTP 200. This status normally signals that a server handled the request successfully. It does not mean the resulting data is complete.

Check the response's stop reason, a field that tells you why the model stopped generating. The new value is `schema_enforcement_failed`. That is your warning to reject the response rather than use it.

| What your software sees | What it actually means |
|---|---|
| HTTP 200 | The request was handled, not proof of usable data. |
| `stop_reason: end_turn` | A normal completion; still check the data. |
| `schema_enforcement_failed` | The output did not match its schema. Discard it. |
| Amazon Bedrock HTTP 400 or stream error | The failure currently appears differently there. |
| Successful batch result | Check each message's stop reason. |

A batch is a group of API requests processed together. A schema failure can be labelled successful at the outer batch level.

This does not mean every Claude 5.6 reply is invalid. Anthropic describes these failures as rare but does not give a percentage in its public guide. Jurvix has not measured the frequency.

## Will you be billed if the output fails?

Anthropic documents that a failed response is billed. That is the important distinction between a response your software can use and one the service charges for.

If your software needs one response and then retries, it can pay for both requests. The amount depends on the input and generated tokens. Tokens are small pieces of data a model processes. Do not estimate charges using only the visible text.

Standard API rates for Sonnet 5.6 are $2 input and $10 output per million tokens, and $4 input and $20 output for Opus 5.6. See the [platform release notes](https://platform.claude.com/docs/en/release-notes/overview). Other billing options or caching can change the total.

## What should developers change?

1. Read the stop reason before parsing. Treat an enforcement failure as invalid data.
2. Validate the fields and the real business rules your application needs.
3. Retry only when safe and set a limit. Some tools may already have run, so repeating a request could repeat an action.
4. Show a clear error when needed. Never substitute a made-up amount or date just to make a receipt look complete.
5. Monitor failure rates and token costs as you test.

Do not run tool calls from a failed response. Strict tool use is another way an app requests a precisely formatted action. See [Anthropic's strict tool use guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use).

## The missing currency in a receipt

<figure class="section-figure">
  <img src="/images/claude-5-6-json-billing-explainer-v2.svg" alt="A fictional receipt is converted into an extracted object containing a total but missing currency. The diagram routes the incomplete record to source review rather than assuming a currency or automatically posting a charge." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A business-rule validation example, not a measured rate of Claude schema failures. - Jurvix illustration.</figcaption>
</figure>

This is most relevant if you connect Claude to your software through the API. Ordinary users chatting for homework or writing do not have to change how they use the app because of this developer-facing schema change.

Suppose a receipt reader gets a valid response containing a total but no currency. A program that fills in its usual currency could silently enter the wrong amount. Keep the original receipt and send the incomplete record for checking before posting a charge. An automatic retry adds another billable request and may return the same gap.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Anthropic: Structured Outputs v2 changelog, December 21, 2026](https://claude.com/changelog/structured-outputs-v2)
- [Claude Platform: Troubleshooting structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting)
- [Claude Platform: Strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use)
- [Claude Platform: Release notes](https://platform.claude.com/docs/en/release-notes/overview)
- [Jurvix: Claude 5.6 research limits](/news/claude-5-6-what-is-blocked/)
