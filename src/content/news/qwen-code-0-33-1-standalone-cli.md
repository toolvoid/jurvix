---
title: "Qwen Code 0.33.1 adds a standalone CLI and agent controls"
date: 2026-12-28T22:05:01+05:30
summary: "Qwen Code 0.33.1 adds single-file builds for Linux and Apple Silicon, plus clearer agent approvals, encrypted backups and model routing controls."
category: tools
draft: false
image: /images/qwen-code-0-33-1-standalone-cli-cover-v2.webp
imageAlt: "A luminous green terminal capsule glows on a developer desk."
---

Qwen Code released [version 0.33.1](https://github.com/QwenLM/qwen-code/releases/tag/v0.33.1) on December 28 with a change that could make its newer command-line application easier to run on repeatable development environments. The project has added a build process for a standalone executable, alongside improvements to browser-based sessions, model settings and approval controls.

The headline is about packaging, not a new language model. Qwen Code is a coding assistant that connects to a model, works with project files and can use development tools. This update changes the way that assistant can be delivered and controlled.

## What does the standalone Qwen Code executable change?

The [single-file build](https://github.com/QwenLM/qwen-code/pull/22463) targets Apple Silicon Macs and 64-bit Linux computers using either x86 or ARM processors with glibc. It bundles the application so that a separate installation of Node.js or Bun, two JavaScript runtimes, is unnecessary when executing the compiled binary.

Consider a developer who opens a fresh Linux environment for each experiment. Preparing the coding agent can involve setting up a runtime and then installing the application. A standalone distribution removes that first dependency for the agent itself. It does not remove dependencies belonging to the project being worked on. A React project, for example, still needs an appropriate JavaScript environment to build.

The release also includes support for starting the `serve` and daemon functions from the single executable. A daemon is a background service that can keep handling work even when a particular terminal prompt is no longer in use. Those pieces matter for teams managing multiple sessions through an interface other than the terminal.

The build targets are not a universal installer. The announced native executable targets do not include Windows or Intel Macs. Check the supported release assets and installation instructions before removing a working installation. A self-contained program is also not the same as a fully offline AI model: the selected model endpoint must still be reachable.

![A developer matches the operating system, runs the standalone CLI, connects to their chosen model service and reviews actions](/images/qwen-code-0-33-1-standalone-cli-guide.svg)

*Illustration: Qwen Code installation and execution stages, by Jurvix.*

## More visibility into an agent's work

A coding assistant may spend most of a session reading files, running tests, or waiting for a person's approval. In a browser-based interface, it is easy to lose track of which task needs attention.

This release improves the managed-session listings by exposing outstanding approvals and questions. It also provides an option for reviewing branches and file changes without writing to the repository. Model settings can be edited in place while references to the changed model identifier are migrated together, which helps prevent saved sessions from pointing to an obsolete name.

The [local Codex integration](https://github.com/QwenLM/qwen-code/pull/22299) adds another interesting route: Web Shell can invoke an installed local Codex assistant during a Qwen conversation and report its progress. This is not a new built-in Codex model, and it is not a promise of free OpenAI inference. The integration depends on a separately available and configured Codex environment.

## What happens to access and saved data?

A particularly important change is the way Qwen Code handles new permissions for remote Personal Worker workspaces. The [remote shell option](https://github.com/QwenLM/qwen-code/pull/22635) starts disabled; foreground commands in those workspaces require enabling the appropriate capability and obtaining the required approval. A workspace is simply the project directory and surrounding resources where an agent is allowed to operate.

The release adds a command-line route for backing up and restoring Qwen data using an encrypted directory repository. This is not evidence that every Qwen session is now automatically backed up. Check that a backup exists, that its recovery requirements are understood, and that a restore works in a separate test location.

## A useful upgrade test for a small coding team

Before replacing a shared development setup, try the new release on a disposable project with one file and one automated test. Ask the agent to read that file and describe the test without editing anything. Then request a small authorised change and look at the resulting Git diff. Check that cancellation, confirmation prompts, model selection and error reporting behave as intended.

If you want to measure the benefit of the standalone build, separate installation time from model response time. The number of steps needed to prepare the executable may fall, while the time taken by the AI model to answer the same prompt stays unchanged. Comparing those two measurements avoids attributing a faster installation to a smarter or faster model.

The project lists no known breaking changes in 0.33.1, but that is not a substitute for testing an existing workflow. Model providers, project permissions and custom integrations still need to work with the updated client.

*Cover: AI-generated editorial illustration by Jurvix.*

For context, see [the previous Qwen Code release and its serve and skill changes](/news/qwen-code-0-32-serve-skill-paths/).

## Sources

- [Qwen Code 0.33.1 release notes](https://github.com/QwenLM/qwen-code/releases/tag/v0.33.1)
- [Standalone executable implementation](https://github.com/QwenLM/qwen-code/pull/22463)
- [Local Codex Web Shell integration](https://github.com/QwenLM/qwen-code/pull/22299)
- [Remote workspace shell permission change](https://github.com/QwenLM/qwen-code/pull/22635)
