---
title: "Step Code Desktop 1.1.3 improves search and English UI"
date: "2026-12-29T11:30:17+05:30"
summary: "StepFun's December 28 update improves desktop search and English localization, following releases that added customizable agents and remote projects."
category: "tools"
tags: ["Developer tools", "AI agents"]
draft: false
image: "/images/step-code-desktop-v1-1-3-cover-v3.webp"
imageAlt: "A developer workstation with a conceptual coding interface and colored branching task flows."
source: "https://platform.stepfun.ai/docs/en/step-code/desktop/release-notes"
sourceName: "StepFun release notes"
---

StepFun published version 1.1.3 of its Step Code desktop application on December 28. The newest version focuses on search presentation and fixing untranslated parts of the English interface. The official release history also shows how the tool has been changing through December.

The initial desktop release was on December 1. Calling the entire desktop product a brand-new release today would therefore be misleading. The latest notes provide a more precise picture of what has changed.

## What is new in the current version?

The [release notes](https://platform.stepfun.ai/docs/en/step-code/desktop/release-notes) describe refinements to global search results and fixes for interface language. Earlier December releases introduced remote projects over SSH, conversation export, completion notices and support for setting up custom subagents.

A subagent is another assistant assigned a narrower job within a larger task. For example, one agent could work on testing a function while the main conversation concentrates on the planned feature. Step Code's configurable subagents let users set a model and allowed tools, among other options. Assign separate responsibilities carefully: two agents changing the same files can create conflicts.

<figure class="section-figure">
  <img src="/images/step-code-desktop-v1-1-3-section-01.svg" alt="An illustrative workflow for keeping coding-agent work separate." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>An illustrative workflow for keeping coding-agent work separate. - Jurvix illustration.</figcaption>
</figure>

## What should new users check first?

StepFun's [quickstart](https://platform.stepfun.ai/docs/en/step-code/desktop/quickstart) and installation guide list macOS and Windows support. The desktop tool supports service sign-in or configuring a custom model provider. A custom provider still needs suitable access credentials, and the associated model usage may have separate costs.

For a first experiment, a small test project is more useful than handing the application a large production repository. Choose the appropriate permission scope, request one clearly specified change, inspect the resulting file diff and run the project's tests. The December update reduces friction in navigating the tool; it does not establish that the underlying models produce better code. Jurvix has not measured either quality or performance.

<figure class="section-figure">
  <img src="/images/step-code-desktop-v1-1-3-section-02.svg" alt="A cautious first-session checklist for an AI coding workspace." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A cautious first-session checklist for an AI coding workspace. - Jurvix illustration.</figcaption>
</figure>

*Cover: AI-generated editorial illustration by Jurvix; not a documentary image.*

## Sources

- [StepFun release notes](https://platform.stepfun.ai/docs/en/step-code/desktop/release-notes)
- [Desktop quickstart](https://platform.stepfun.ai/docs/en/step-code/desktop/quickstart)
- [Installation guide](https://platform.stepfun.ai/docs/en/step-code/desktop/installation)
- [Related coding tool updates](/news/qwen-code-0-33-1-standalone-cli/)
