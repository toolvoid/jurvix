---
title: "Hermes Agent 1.1 adds video tools and a Python plugin SDK"
date: 2026-12-27T09:38:13+05:30
summary: "Nous Research’s Hermes Agent 1.1 adds video controls and a beta Python SDK, with a follow-up mobile sign-in fix and an experimental December 26 build."
category: tools
image: /images/hermes-agent-marquee-video-plugin-sdk-cover-v2.webp
imageAlt: "Film frames connect a camera to a conceptual coding plug-in module."
draft: false
---

Nous Research released [Hermes Agent 1.1.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0) on December 23, 2026, naming it the Marquee Release. The update adds tools for creating and editing video, a Python toolkit for developers and changes to how the assistant operates a computer.

*Cover: AI-generated editorial illustration by Jurvix.*

A stable patch arrived the next day, followed by an experimental build on December 26. If you use AI video tools or want to build your own agent extensions, here is what is actually available.

## What can Hermes Agent 1.1 do with video?

The release supports workflows such as storyboards of up to six shots, changes to existing clips and avatars that combine a face image with recorded speech. Nous lists 49 video model options through FAL, compared with 21 previously. Not every model supports every kind of input or edit.

This does not mean Hermes has trained 49 video models of its own. It provides one place to use different tools from other providers.

> **What is an API key?** It is a private credential that allows an application to use another service on your account. An API provider can charge you for requests made using that key.

The release notes say the video tools require either a paid Nous subscription or your own FAL key. Check the selected provider's price before creating clips, and only upload images or recordings you are allowed to use.

![How a video request moves from a creator's references through Hermes to a supported video model, with a cost check before use](/images/hermes-agent-marquee-video-plugin-sdk-guide.svg)

*Diagram by Jurvix. Simplified workflow based on the Hermes release notes.*

## A six-shot storyboard you can check before rendering

<figure class="section-figure">
  <img src="/images/hermes-agent-marquee-video-plugin-sdk-explainer-v2.svg" alt="A six-panel proposed shot list for a library return video: entrance, return sign, slot, book goes in, confirmation, and exit." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A planning exercise from the article, not a generated video or a paid rendering result. - Jurvix illustration.</figcaption>
</figure>

Here’s a proposed workflow based on the release notes. Imagine a library needs a short guide to returning a book. Use footage you own and make a list of six shots. Show the entrance, the return sign, the slot, the book going in, the confirmation and the exit.

Ask Hermes to plan the shots before submitting anything to a video provider. Keep the same book colour and door position in adjacent shots. Check that the slot shown in the wide view matches the close-up. If the sign has to show exact opening hours, add that text from the library’s approved copy during editing.

For a plugin author, the useful test is what happens when one shot fails. Record the provider’s job reference for each accepted request and check whether you can retrieve the five completed clips before requesting another render. Repeating the whole job could incur charges for work you already have. Jurvix did not submit a paid render.

## What is new for plugin developers?

Hermes now ships a beta Python software development kit (SDK). An SDK supplies ready-made building blocks so developers do not have to construct every connection from scratch.

With the [Hermes SDK guide](https://hermesagent.com/docs/developer-guide/plugins/sdk-guide), a developer can turn a Python function into an agent tool. A plugin could, for example, format a set of notes into a report. The toolkit also supports extensions that react to events in the agent and includes an offline test host.

The SDK is still in beta, meaning its interfaces may change. Keep experiments separate from any agent with access to important files or accounts.

## Does the computer-use update make it faster?

Instead of asking its AI model to decide each individual click, Hermes can now plan a series of interactions and check controls along the way.

A drawing task in Nous Research’s Linux test took 132 seconds, down from 337. That saved three minutes and 25 seconds on that task. The team also reported that three office tasks ran 17% faster, with an estimated 19% reduction in API cost. These are reported test results, not guarantees for Windows, macOS or other workloads. Jurvix has not independently repeated those tests.

## Stable fixes and the experimental build

The [December 24 stable v1.1.1 patch](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1) fixes mobile login problems when Android or iOS apps connect to an agent server running v1.1.0. The release notes recommend updating that server (the gateway), rather than reinstalling the mobile app.

The [December 26 canary build](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261226T205946Z-v1.1.1) includes more changes to context management and reconnect handling. A canary is an early test release; it is not the same as a stable upgrade.

## Sources

- [Hermes Agent v1.1.0 release notes](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0)
- [Hermes Agent v1.1.1 release notes](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1)
- [December 26 canary release](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261226T205946Z-v1.1.1)
- [Official Python plugin SDK guide](https://hermesagent.com/docs/developer-guide/plugins/sdk-guide)
