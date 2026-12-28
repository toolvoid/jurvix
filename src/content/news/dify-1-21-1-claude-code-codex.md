---
title: "Dify 1.21.1 lets Claude Code and Codex edit draft apps"
date: 2026-12-26T22:00:00+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Dify’s new beta connects coding assistants to a workspace. Here’s how approvals work and why teams upgrading their own servers need to check paused jobs."
category: tools
image: /images/dify-1-21-1-claude-code-codex-cover-v2.webp
imageAlt: "Two conceptual coding assistants work on a draft application awaiting review."
draft: false
---

Dify’s [December 25, 2026 release](https://github.com/langgenius/dify/releases/tag/1.21.1) lets developers use Claude Code or Codex to build and test an app inside a connected workspace. People can review changes in a draft before approving publication.

*Cover: AI-generated editorial illustration by Jurvix.*

For teams running [Dify](https://github.com/langgenius/dify) on their own servers, version 1.21.1 also changes how the system saves unfinished work. The order in which you update machines matters.

## What can an assistant change?

Dify lets you arrange steps on a canvas. One step might read an enquiry, another could identify its subject and a third might prepare a reply. A new beta plugin lets a developer work on that app from a local coding session.

When you connect a client, you choose what it can do. Dify uses OAuth, a system that lets you grant another application permission to act on your behalf. An assistant explaining a branch might need permission to read it. Editing the branch requires more access.

![Reviewing a workflow. Choose permissions. Edit a draft. Test both routes. Approve publication](/images/dify-1-21-1-claude-code-codex-guide.svg)

*Diagram by Jurvix. Dify release notes and worker upgrade steps.*

## How would you check an edit?

Imagine a team handling delivery questions. You ask the assistant to request an order number when the customer leaves it out. Start with two made-up messages, one with a number and one without. Test both routes in the draft.

Then supply a phone number but no order number. If the workflow mistakes one for the other, you’ve spotted a problem that a successful demonstration might miss. This is a proposed check. Jurvix hasn’t tested the plugin.

Another feature called Point and Talk lets you point to a part of the canvas and describe an edit by voice or text.

## Why does upgrade order matter?

<figure class="section-figure">
  <img src="/images/dify-1-21-1-claude-code-codex-explainer-v2.svg" alt="Diagram shows an upgraded 1.21.1 worker writing a version 4 pause record that an old 1.21.0 worker cannot resume, with the documented drain-old-work recommendation." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The checkpoint compatibility issue affects paused workflows, regardless of whether the AI assistant integration is used. - Jurvix illustration.</figcaption>
</figure>

A workflow waiting for a reply saves its place in a record called a checkpoint. A background program called a worker picks up the job when the reply arrives.

The new software writes version 4 checkpoints when a task pauses. Workers still running 1.21.0 can’t read them. During a gradual upgrade an old worker could pick up a new job and fail to resume it.

Dify’s [upgrade instructions](https://github.com/langgenius/dify/releases/tag/1.21.1) say to let old workers finish their work before upgraded components can save a pause. If your app waits for human approval, include a pause and restart in your release checks.

## Editing rights are not publishing rights

An assistant connecting to a workflow builder can change more than the text of its prompts. It may modify the branch a customer follows, the model assigned to a task or the fields sent to another service. Those changes need a different review from a spelling correction.

Keep a dated copy of the published workflow and use test messages in the draft. A useful record for an approval contains the changed nodes, the results of the same inputs on the old and new drafts, and any external systems affected. The person approving the release can then distinguish a better answer from a new side effect.

The release's beta integration should also be considered separate from the background-worker compatibility change. A self-hosted team that does not want to connect a coding assistant still needs to read the checkpoint migration instructions. Upgrading the server and enrolling a new client are two different decisions.

## Sources

- [Dify release notes and worker upgrade steps](https://github.com/langgenius/dify/releases/tag/1.21.1)
- [Official Dify repository](https://github.com/langgenius/dify)
- [Dify version history](https://github.com/langgenius/dify/releases)
