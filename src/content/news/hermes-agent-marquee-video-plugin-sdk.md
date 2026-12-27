---
title: "Hermes Agent 1.1 adds video tools and a Python plugin SDK"
date: 2026-12-27T09:38:13+05:30
summary: "Nous Research’s Hermes Agent 1.1 adds video controls and a beta Python SDK, with a follow-up mobile sign-in fix and an experimental December 26 build."
category: tools
image: /images/hermes-agent-marquee-video-plugin-sdk-cover.png
imageAlt: "An illustrated film frame and camera controls linked to a glowing AI agent hub."
draft: false
---

Nous Research released [Hermes Agent 1.1.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0) on December 23, 2026, naming it the Marquee Release. The update adds tools for creating and editing video, a Python toolkit for developers and changes to how the assistant operates a computer.

*Cover illustration by Jurvix.*

A stable patch arrived the next day, followed by an experimental build on December 26. If you use AI video tools or want to build your own agent extensions, here is what is actually available.

## What can Hermes Agent 1.1 do with video?

Imagine a creator planning a short animation. You might start with a reference image for the scene, pick a camera movement and describe how the action should end. Hermes can organize those instructions and send them to a supported video model.

The release supports workflows such as storyboards of up to six shots, changes to existing clips and avatars that combine a face image with recorded speech. Nous lists 49 video model options through FAL, compared with 21 previously. Not every model supports every kind of input or edit.

This does not mean Hermes has trained 49 video models of its own. It provides one place to use different tools from other providers.

> **What is an API key?** It is a private credential that allows an application to use another service on your account. An API provider can charge you for requests made using that key.

The release notes say the video tools require either a paid Nous subscription or your own FAL key. Check the selected provider's price before creating clips, and only upload images or recordings you are allowed to use.

![How a video request moves from a creator's references through Hermes to a supported video model, with a cost check before use](/images/hermes-agent-marquee-video-plugin-sdk-guide.svg)

*Diagram by Jurvix. Simplified workflow based on the Hermes release notes.*

## What is new for plugin developers?

Hermes now ships a beta Python software development kit (SDK). An SDK supplies ready-made building blocks so developers do not have to construct every connection from scratch.

With the [Hermes SDK guide](https://hermesagent.com/docs/developer-guide/plugins/sdk-guide), a developer can turn a Python function into an agent tool. A plugin could, for example, format a set of notes into a report. The toolkit also supports extensions that react to events in the agent and includes an offline test host.

The SDK is still in beta, meaning its interfaces may change. Keep experiments separate from any agent with access to important files or accounts.

## Does the computer-use update make it faster?

Instead of asking its AI model to decide each individual click, Hermes can now plan a series of interactions and check controls along the way.

In Nous Research's own small Linux comparison, a drawing task took 132 seconds instead of 337 seconds. The team also reported that three office tasks ran 17% faster, with an estimated 19% reduction in API cost. These are reported test results, not guarantees for Windows, macOS or other workloads. Jurvix has not independently repeated those tests.

## Which version should you install?

The [December 24 stable v1.1.1 patch](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1) fixes mobile login problems when Android or iOS apps connect to an agent server running v1.1.0. The release notes recommend updating that server (the gateway), rather than reinstalling the mobile app.

The [December 26 canary build](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261226T205946Z-v1.1.1) includes more changes to context management and reconnect handling. A canary is an early test release; it is not the same as a stable upgrade.

For ordinary use, stick with the stable release and check each external tool's permissions and costs before enabling it.

## Sources

- [Hermes Agent v1.1.0 release notes](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0)
- [Hermes Agent v1.1.1 release notes](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1)
- [December 26 canary release](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261226T205946Z-v1.1.1)
- [Official Python plugin SDK guide](https://hermesagent.com/docs/developer-guide/plugins/sdk-guide)
