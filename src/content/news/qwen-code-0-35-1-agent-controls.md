---
title: "Qwen Code 0.35.1 Gives Developers More Control Over AI Coding Agents and Their Tasks"
date: "2026-12-31T23:20:27+05:30"
summary: "The December 31 Qwen Code update changes permission defaults for supported SDK sessions, makes routine local operations less interruptive in Auto mode, and adds workflow and task controls."
category: "tools"
tags: ["Qwen Code","Coding Agents","Developer Tools","AI Safety","Automation"]
draft: false
image: "/images/qwen-code-0-35-1-agent-controls-cover.webp"
imageAlt: "A hand touches a permission toggle beside coding windows and a padlocked archive."
source: "https://github.com/QwenLM/qwen-code/releases/tag/v0.35.1"
sourceName: "Qwen Code release notes"
---

A coding assistant can read a project's documentation, inspect a failing test and prepare a fix without involving the developer in every small step. But the same freedom becomes uncomfortable when the assistant decides to execute a command that writes to disk or contacts an external service. Managing these two situations differently is a central concern for anyone building software around an AI agent.

Released on December 31, **Qwen Code 0.35.1** focuses on that balance. The [official release notes](https://github.com/QwenLM/qwen-code/releases/tag/v0.35.1) describe permission changes, a new task overview, optional remote backups and improvements to running saved workflows. These are updates to the coding tool and its orchestration features, not a release of the Qwen language model itself.

## The approval default has changed for SDK sessions

The important distinction is between an interactive terminal and an agent run embedded in another program. Qwen Code can be integrated using software development kits (SDKs), including TypeScript and Python. A host application may use structured JSON messages to exchange requests, outputs and permission events with its agent.

The [SDK and CLI permission change](https://github.com/QwenLM/qwen-code/pull/23178) makes Ask Permissions the starting mode for the relevant stream-JSON sessions on supporting versions. When an operation needs authorization, it is referred to the SDK's host application. If that application has not registered the required callback to handle approval, the operation is refused. Explicit choices in options, CLI configuration or permission settings still take precedence.

<figure class="section-figure">
  <img src="/images/qwen-code-0-35-1-agent-controls-section-01.svg" alt="A stream-JSON SDK session sends an approval-required call to its host; a host callback can allow or decline it, while absent callback leads to refusal." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual permission flow for supporting TypeScript and Python SDK/CLI combinations using the new default. - Jurvix illustration.</figcaption>
</figure>

An existing automation that had relied on the former implicit Auto behavior may consequently stop at an authorization-required action after upgrading. This is a useful change for applications where developers want a policy boundary; it also means migration testing matters. It does not mean an ordinary file read or every harmless operation needs a human decision. Nor is a permission prompt a replacement for isolation or access controls.

Within Auto mode, a different [implementation](https://github.com/QwenLM/qwen-code/pull/23210) avoids the classifier and prompts for recognized routine local operations. Examples identified by the project include reading and looking up local files, listing directory contents and supported scratch-space operations. The intent is to avoid spending time on repeated low-risk judgments, while leaving other tool calls subject to the established rules. Auto is still a separate permission mode, not the new universal default for SDK use.

A practical example is a student building a local code-review assistant. The assistant can gather function definitions while preparing feedback, but requests for write actions and external calls may need approval under the chosen policy. The student should test this using a disposable repository and explicitly authorized test actions, not discover the boundaries in a production folder.

## See what an agent intends to run and what it is doing

When a long-running agent has several active tasks, a progress spinner does not tell the developer whether the agent is waiting for an answer, performing a command or working elsewhere.

The [running task view](https://github.com/QwenLM/qwen-code/pull/22994) adds oversight for trusted local daemon workspaces through Session Overview. It supports inspecting tasks, narrowing the list, refreshing it, entering a task's session and requesting a confirmed stop. Separately, [the Web Shell workflow update](https://github.com/QwenLM/qwen-code/pull/23172) exposes inputs and planned phases before execution and provides progress, token consumption, approvals and errors during runs.

<figure class="section-figure">
  <img src="/images/qwen-code-0-35-1-agent-controls-section-02.svg" alt="Conceptual coding-agent control desk with workflow preview, running task, waiting for approval and confirmed stop action." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Not a screenshot: illustrates new workflow preview and the trusted local workspace task overview. - Jurvix illustration.</figcaption>
</figure>

A maintainer with a recurring test-and-report workflow could review its intended phases before launching it, then inspect what is pending and stop work that is no longer needed. A workflow preview is a plan, not proof that the later commands will behave exactly as expected. Likewise, stopping an agent is not a guarantee of rollback for a file or service that was already modified. Use version control and explicit service-side permissions for those boundaries.

The project also adds a cross-workspace delegation path for starting work through another session and retrieving its turn result. This expands coordination, but does not establish that independently delegated work is safe to approve or merge without review.

## Optional encrypted backups, not automatic cloud uploads

A local daemon can now be configured to schedule encrypted backups to Alibaba Cloud Object Storage Service (OSS) as well as directory-based destinations. According to the [backup implementation](https://github.com/QwenLM/qwen-code/pull/22816), scheduling is off by default and the two destinations have independent retry behavior. This can help when a machine failure would otherwise destroy both the original and a backup stored on the same disk.

<figure class="section-figure">
  <img src="/images/qwen-code-0-35-1-agent-controls-section-03.svg" alt="Separate local-directory and Alibaba OSS backup routes, each with its own retry path; source snapshots encrypted before remote publication." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual optional backup setup. Credentials and repository recovery configuration must be supplied by the operator. - Jurvix illustration.</figcaption>
</figure>

This feature requires configured storage, scoped credentials and the appropriate repository recovery information. It is not evidence that Qwen Code now uploads every user's files by default. The implementation report describes simulated storage tests; it does not establish successful real-cloud operation on every platform. Teams should check retention and recovery requirements, understand any storage-related costs and verify that a backup actually restores before relying on it.

For existing installations, the strongest reason to examine 0.35.1 is the combination of more explicit approval boundaries and better task visibility. Upgrade a test copy first: exercise read-only operations, approval-required calls and a stopped workflow, while checking that the host application handles denied or unanswered requests correctly.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [Qwen Code 0.35.1 release notes](https://github.com/QwenLM/qwen-code/releases/tag/v0.35.1)
- [SDK permission default implementation](https://github.com/QwenLM/qwen-code/pull/23178)
- [Auto mode routine operation changes](https://github.com/QwenLM/qwen-code/pull/23210)
- [Session Overview running tasks](https://github.com/QwenLM/qwen-code/pull/22994)
- [Web Shell workflow previews](https://github.com/QwenLM/qwen-code/pull/23172)
- [Optional encrypted OSS and directory backup scheduling](https://github.com/QwenLM/qwen-code/pull/22816)
