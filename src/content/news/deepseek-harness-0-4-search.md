---
title: "DeepSeek Harness 0.4 Makes Your AI Agent's Past Work Searchable"
date: "2026-12-30T07:33:04+05:30"
summary: "DeepSeek Harness 0.4 release candidates add indexed session search and multi-folder workspaces. A December 29 fix also changes default file permissions, making upgrade checks important."
category: "tools"
tags: ["DeepSeek","Coding agents","Developer tools","Agent workflows","Session search","MCP"]
draft: false
image: "/images/deepseek-harness-0-4-search-cover.webp"
imageAlt: "An illustrated coding workstation with a search beam linking chat messages and tool actions."
source: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1"
sourceName: "DeepSeek Harness official release notes"
---

A coding agent may spend half an hour investigating a bug, reading files and testing possible repairs. A day later, finding the exact moment it changed its mind can be harder than finding the changed code. DeepSeek Harness is trying to address that gap by turning earlier sessions into searchable records of work.

The [0.4.0-rc.1 release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1), posted December 26, introduced session-wide text search. A [second candidate](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.2) arrived December 29 with two bug fixes. There is also a separate [0.4.1 alpha](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1), published the same day.

These are releases of the software surrounding an AI agent, not newly trained DeepSeek models. The candidates and alpha are flagged as pre-releases, an important distinction for developers managing dependable production workflows.

## Finding context beyond a chat message

The first release candidate's search feature covers session names, conversation text, reasoning material recorded by the application and tool activities. Its model-side search functions draw from that same index.

<figure class="section-figure">
  <img src="/images/deepseek-harness-0-4-search-section-01.svg" alt="Illustration showing a keyword query searching session titles, messages, recorded reasoning and tool activity, with a shared searchable index." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Session search can find more than the assistant's final message. The example illustrates the release notes, not a captured application screen. - Jurvix illustration.</figcaption>
</figure>

Imagine a frontend developer returning to a layout issue after several days. They remember that an AI assistant ran a particular test, but forget the session title. Searching for the test command or the component name could reveal where the investigation took place, which files were considered and whether an attempted solution was abandoned.

That can help a human decide whether a claim was checked, and can give a model a way to recover relevant context rather than starting over. Nevertheless, a search result does not automatically establish that an action succeeded or that the retrieved reasoning is correct. Someone reviewing a repair should still consult the changed code, compare the recorded tool output and reproduce important tests.

The searchable information is more extensive than a conventional final-message-only history. As with any development transcript, teams should consider access to session records, including accidental secrets or sensitive output that may appear in tool responses. The release notes alone do not establish what every model provider stores, or what happens under every workspace configuration. That needs a separate examination of the deployment and data-handling controls.

## Workspaces can span multiple directories

The candidate now supports workspaces configured with more than one local folder. This is relevant to projects with a separate web interface, API service and infrastructure directory. An assistant investigating an API response could need to trace a value between a browser component, server route and shared type declaration.

The useful test is whether the agent follows a dependency correctly without making unrelated changes. Start with a harmless read-only task covering two authorized project folders. Review whether the returned paths point to the intended copies. Only then allow edits, and verify each directory's version-control diff separately. A convenient workspace layout should not be treated as permission to expand access to unrelated data.

The candidate also supports assigning supporting AI models to individual application functions, including translation, title generation and automated review. Developers may prefer to reserve a more capable model for difficult reviews and use a smaller one for routine metadata. The resulting cost and quality depend on the chosen providers; the release itself does not report a savings figure.

## What changed in the December 29 builds?

<figure class="section-figure">
  <img src="/images/deepseek-harness-0-4-search-section-02.svg" alt="Release timeline: December 26 candidate adds search and multiple folders, December 29 second candidate fixes file modes and turn forking, and a separate alpha adds permissions review changes." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The release-candidate and later alpha tracks are both experimental builds. - Jurvix illustration based on the official release history.</figcaption>
</figure>

One subtle rc.2 change concerns new files generated by writing and patching tools. The recorded default changed from mode 0600 to 0644. On conventional Unix permissions, the former restricts access to the owner, whereas the latter also grants read access to group members and others, subject to directory and system permissions. The change may remove a collaboration obstacle where another authorized process cannot read a generated file. It also suggests reviewing how a workspace handles newly created sensitive files instead of assuming older permissions remain unchanged.

The second fix concerns a missing session-forking control after some turns end or are manually stopped. The separate alpha changes automatic permission review and simplifies how session modes are presented; these changes should not be attributed to rc.2.

For teams relying on DeepSeek Harness daily, the most useful upgrade test is a small sample of past sessions, including a long one with tool calls, a multi-folder task and a disposable new file. Confirm that the search returns relevant records and that approvals and access behave as expected. Keep the earlier setup available if a pre-release causes trouble. The update makes past work easier to find, but verification still matters more than a convenient history interface.

*Cover: AI-generated editorial illustration by Jurvix, not a screenshot of DeepSeek Harness.*

## Sources

- [DeepSeek Harness v0.4.0-rc.1 release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1)
- [DeepSeek Harness v0.4.0-rc.2 release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.2)
- [DeepSeek Harness v0.4.1-alpha.1 release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1)
