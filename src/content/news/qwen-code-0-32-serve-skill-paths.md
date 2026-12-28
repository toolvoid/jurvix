---
title: "Qwen Code changes where Serve runs installed skills"
date: 2026-12-28T08:19:07+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "Qwen Code 0.32.0 runs skills from their installed directories. A relative file path explains what changes for teams maintaining shared tools."
category: tools
draft: false
image: /images/qwen-code-0-32-serve-skill-paths-cover-v2.webp
imageAlt: "Nested file folders and a terminal illustrate where coding skills run."
---

[Qwen Code 0.32.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0) changes where Serve runs a skill. From the December 26 release, Serve uses the installed directory directly instead of making a copy on every turn. The maintainers mark this as a breaking change.

A skill is a set of instructions that can travel with helper files. If your team maintains one of those packages, the quickest way to understand the change is to follow a reference from the instructions to a neighbouring file.

## Where a missing template might be

Imagine an installed release-writing skill containing a guide and a folder called `templates`. The guide refers to `./templates/release.md`. That short address only works when the program starts looking in the right directory.

The [Serve change](https://github.com/QwenLM/qwen-code/pull/22323) preserves relative imports and the usual discovery, permissions and hooks. A team that worked around the earlier copying behaviour by hard-coding a temporary directory should check that assumption before rolling out the upgrade.

![Serve in 0.32.0. Find installed skill. Use its own directory. Resolve nearby files](/images/qwen-code-0-32-serve-skill-paths-guide.svg)

*Serve in 0.32.0 · Jurvix illustration*

A practical check would be to open two separate projects and have the same skill read a harmless template with an identifiable heading. Compare the resolved location and the heading in both sessions. That isolates a path problem from a second issue, such as two projects containing different files of the same name. This is a suggested migration check.

## Other changes affect what a session can see

Managed agents gain session worktrees on `SSH_LOCAL` storage. A worktree gives a session its own working copy of the files. That separation serves a different purpose from sharing an installed skill across sessions.

The [Web Shell update](https://github.com/QwenLM/qwen-code/pull/22155) also lets users select table content in chat. Its preview explains that analysis covers only the rows shown and leaves formulas as they are. If a preview contains ten orders out of a hundred, a question about the largest order can establish a maximum among those ten alone. For a monthly high, the missing ninety rows still matter.

## Installed skills and project state are different things

<figure class="section-figure">
  <img src="/images/qwen-code-0-32-serve-skill-paths-explainer-v2.svg" alt="One shared skill package containing instructions and a template connects to separate project A and project B worktrees. Outputs are directed to their own project, not the shared package." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The installed directory resolves shared resources; a worktree isolates project state. - Jurvix illustration.</figcaption>
</figure>

A package that reads a template has different requirements from one that writes a report. A skill's installed folder is a natural place for shared instructions, examples and helpers. The requested output belongs in the project or an explicitly selected destination. A relative path used for reading bundled resources should not automatically become the location where generated reports are saved.

For example, a shared release-note skill might contain a Markdown template and a small formatting script. Two projects can use that same template without mixing their generated changelogs. If the script instead writes its output beside the template, both sessions could target the same filename. That is a potential design issue in a skill, not evidence that Qwen Code will overwrite anyone's work.

This also explains why a project worktree cannot substitute for a review of a skill's paths. The first isolates project files. The second controls where the helper finds its own resources. The [versioned release notes](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0) give maintainers an explicit release boundary for reviewing those assumptions.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Qwen Code 0.32.0 notes](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0)
- [Installed skill paths](https://github.com/QwenLM/qwen-code/pull/22323)
- [Web Shell table previews](https://github.com/QwenLM/qwen-code/pull/22155)
- [Qwen Code repository](https://github.com/QwenLM/qwen-code)
