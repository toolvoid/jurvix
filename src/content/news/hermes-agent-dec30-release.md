---
title: "Hermes Agent's December 30 Canary Lets Each New Chat Start in the Right Project"
date: "2026-12-30T21:09:35+05:30"
summary: "A December 30 Hermes Agent v1.1.2 canary lets users choose or create a project before their first message, corrects cross-window draft handling and adds messaging reliability changes."
category: "tools"
tags: ["Hermes Agent","Nous Research","AI agents","Desktop app","Open source","Developer tools"]
draft: false
image: "/images/hermes-agent-dec30-release-cover.webp"
imageAlt: "A developer uses a desktop workspace connected to several project folders and branching task tracks."
source: "https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261230T064714Z-v1.1.2"
sourceName: "Nous Research canary release notes"
---

One of the least glamorous problems with an AI coding assistant can also be one of the most expensive: starting a task in the wrong folder. A developer may have a website in one workspace, an experimental application in another and an unfinished draft in another window. If the agent has the wrong project context, it may spend time inspecting the wrong copy of a file or generating a change that never reaches the actual application.

The [December 30 Hermes Agent build](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261230T064714Z-v1.1.2) makes new desktop chats more explicit about their intended project. It is a canary pre-release of v1.1.2, tagged `canary.20261230T064714Z-v1.1.2`, rather than a stable new major update. This distinction matters: the project's stable [v1.1.2 release](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2) is separate, with release notes dated December 27 and the GitHub release posted December 28.

## Start in the right project before work begins

The prominent desktop change adds a way to manage project selection directly from the new-chat composer. The [associated implementation](https://github.com/NousResearch/hermes-agent/commit/de271420a7a8e53d3c77d13fc628dd4fba1763b8) describes this in the advanced desktop interface. Users can search for an existing project, create one, open a folder or choose a new chat without a project. The selection is available while a chat is still a draft, and the change is not supposed to relocate a conversation already underway.

<figure class="section-figure">
  <img src="/images/hermes-agent-dec30-release-section-01.svg" alt="A pre-send chat draft flows through a project chooser into a matching project and folder, before the first message starts work." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The project decision occurs before work starts. This is a conceptual flow, not an application screenshot. - Jurvix illustration.</figcaption>
</figure>

The difference is meaningful for anyone who switches between repositories. Imagine a developer building a student dashboard in one folder and an unrelated class assignment in another. They write a request to update the dashboard's layout but have not sent it. Choosing the intended project first gives the application a clearer association between the request and the relevant workspace. They still need to verify what access the agent has; selecting a project is not a security guarantee or blanket approval to edit every file in it.

Several accompanying fixes target the edge cases that appear once more than one draft or window is open. The release notes address selections in another window affecting a draft, waiting for a new project's selection before sending, and older selections being retained when a fresh chat is created. These are small lifecycle problems individually, but the wrong draft receiving a late project choice is precisely the kind of error that could become confusing when a person is juggling multiple tasks.

## What else is changing in the canary?

The update adjusts how user prompts are displayed in narrow desktop layouts, addresses cases where text in chats was mistakenly treated like interactive controls, and brings a fullscreen shortcut to Windows and Linux desktop builds. The release also includes changes to how incomplete results and failed steering attempts from child agents are reported.

<figure class="section-figure">
  <img src="/images/hermes-agent-dec30-release-section-02.svg" alt="Two separate pending chat drafts are assigned their own projects and folders, with a first message sent only after the intended project selection resolves." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Separate draft state matters when people work in multiple chats. The example illustrates the fixes listed in today's canary. - Jurvix illustration.</figcaption>
</figure>

A separate change concerns the Matrix messaging integration. Matrix supports encrypted communications, and the [backend change](https://github.com/NousResearch/hermes-agent/commit/6bc992d137b6a48c5560948d1dbe04829414d3b3) introduced by this build adds a configuration option for its encryption implementation and a more defensive fallback to the older libolm backend. It also requires a backup before a one-way crypto-store migration. This is relevant to people already administering Matrix-connected agents, not evidence of a general security guarantee for every Hermes integration.

## Who should use the experimental build?

The release page lists macOS Apple Silicon desktop downloads plus Windows installers for both x64 and ARM64. It records successful basic installation and chat checks for those formats. However, those checks confirm a limited set of operations, not that every project transition, long-running conversation or external integration behaves reliably. Nor does the presence of a Windows installer establish the speed of a particular model on a low-powered laptop; that depends on the model and inference provider.

For someone who already relies on stable Hermes, the sensible experiment is to open a disposable sample project and keep an independent copy of any important configuration. Try making two new drafts targeting different folders, choose one project while the other draft remains open and verify which folder each session receives. Confirm the agent's proposed file changes before allowing any edits in a real workspace.

The most useful improvement here is not a higher intelligence benchmark. It is better software surrounding the model: clearer project selection, more predictable draft state and fewer opportunities for an AI assistant to begin useful work in the wrong place.

*Cover: AI-generated editorial illustration by Jurvix, not a screenshot of Hermes Agent.*

## Sources

- [Hermes Agent December 30 canary release](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261230T064714Z-v1.1.2)
- [Stable v1.1.2 release](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.2)
- [Project-selection feature commit](https://github.com/NousResearch/hermes-agent/commit/de271420a7a8e53d3c77d13fc628dd4fba1763b8)
- [Matrix encryption backend commit](https://github.com/NousResearch/hermes-agent/commit/6bc992d137b6a48c5560948d1dbe04829414d3b3)
