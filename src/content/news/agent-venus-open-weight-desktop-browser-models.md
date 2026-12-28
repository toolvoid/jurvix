---
title: "Agent-Venus brings open-weight AI to desktop and browser"
date: 2026-12-28T22:05:01+05:30
summary: "Ant Group's Agent-Venus models combine computer-use tools and permission-aware training. Their published checkpoints are far larger than active counts."
category: models
tags: ["AI agents", "Multimodal AI", "Open-weight AI", "AI evaluation", "Model architecture", "Local AI"]
draft: false
image: /images/agent-venus-open-weight-desktop-browser-models-cover-v2.webp
imageAlt: "A translucent virtual assistant interacts with a computer screen showing a permission lock."
---

Ant Group's inclusionAI team has published two Agent-Venus AI models for tasks that go beyond answering a question in a chat window. These models are designed to interact with software, browse websites, work with files and call other tools. A December 25 update to the [Agent-Venus project](https://github.com/inclusionAI/Agent-Venus) also introduced a computer-use skill with checks for desktop tools and an example of a mouse click on macOS.

If you are interested in running your own AI assistant, this is worth studying. But the model, the hardware required to host it and the software that actually gives it access to your computer are three different things.

## How does Agent-Venus work?

<figure class="section-figure">
  <img src="/images/agent-venus-open-weight-desktop-browser-models-section-01.svg" alt="Five visual stages show a user request, screen observation, permitted tool choice, application action, and verification." width="960" height="520" loading="lazy" decoding="async">
  <figcaption>The model proposes a tool call, but a separate application must check permissions, perform the action and verify the result. - Jurvix illustration.</figcaption>
</figure>

An AI agent can choose an action based on what it sees, such as opening a document or reading a spreadsheet. It then receives the result and decides what to do next. Agent-Venus is multimodal, meaning it processes more than one kind of input, including text and images.

The computer-use interface defines 19 desktop tools. The model predicts an action using the available tool descriptions, but the surrounding application must implement that action, decide whether it is allowed and return the result. The downloadable weights themselves are not a remote-control application.

Imagine asking it to locate duplicate entries in a spreadsheet. The system could inspect the document, compare invoice identifiers and produce a list of rows that need review. Removing those rows is a different action that should only happen with the user's authorization. A well-designed agent needs to distinguish the two rather than treating all available actions as permitted.

## Which Agent-Venus model can you run?

<figure class="section-figure">
  <img src="/images/agent-venus-open-weight-desktop-browser-models-section-02.svg" alt="Agent-Venus file sizes are shown as proportional bars, alongside authors’ total and active parameters and Hugging Face metadata counts." width="960" height="520" loading="lazy" decoding="async">
  <figcaption>The published file inventories are about 114 GB and 360 GB despite the models activating far fewer parameters for a token. - Jurvix illustration.</figcaption>
</figure>

The [December 23 technical report](https://arxiv.org/abs/2612.39625) describes the smaller architecture as having 35 billion parameters, with approximately 3 billion active for a token. The larger model is described as 125 billion total and 6 billion active.

They use a mixture-of-experts architecture, or MoE. Think of a library with many specialist reference books: you do not open all of them to answer every question, but you still need access to the full collection. Similarly, activating only some experts reduces computation without making the whole downloadable model equally small.

The repository file inventories tell an especially important story. As checked on December 28, the [35BA3B files](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B/tree/main) total approximately 114 GB, and the [125BA6B files](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B/tree/main) total approximately 360 GB. Hugging Face's Safetensors metadata lists 57 billion and 180 billion parameters respectively. Those metadata figures differ from the architecture counts supplied by the authors. The reason for the difference should not be assumed from the names alone.

A student with a typical 12 GB laptop should not plan to run the original full-precision checkpoints. Smaller numerical representations, known as quantization, can reduce the storage and memory requirement when a supported conversion exists. Check the exact file, runtime support and available memory instead of budgeting for just the active parameters.

The team's vLLM configuration examples use 16-bit weights and a context window of 262,144 tokens, with one GPU for the smaller model and four for the larger. The project explicitly says that these examples have passed configuration checks but have not undergone complete GPU inference verification. The GPU count is therefore an example configuration, not a claim that any graphics card will suffice.

## What do the safety and performance results show?

<figure class="section-figure">
  <img src="/images/agent-venus-open-weight-desktop-browser-models-section-03.svg" alt="Scaled paired bars compare OSWorld-Verified and behavioral-safety average scores for each Agent-Venus model." width="960" height="520" loading="lazy" decoding="async">
  <figcaption>Agent-Venus developers reported these benchmark results; they do not establish safety on every real-world task. - Jurvix illustration.</figcaption>
</figure>

The developers report a score of 85.9 for the larger model and 83.1 for the smaller one on OSWorld-Verified, a benchmark for tasks in a desktop computing environment. In their own comparison, both improve on their respective base models. The larger model leads outright on 17 of 20 capability benchmarks and shares the lead on one more.

The team trains the models using paired tasks with differing authorization or evidence, so the agent can learn when to complete legitimate work and when to stop or ask a question. Its reported average behavioral-safety scores are 85.6 and 81.6 for the larger and smaller models, respectively. These are developer-reported results under particular test conditions, not proof that either system can safely operate any computer without supervision.

## Start with a controlled task

<figure class="section-figure">
  <img src="/images/agent-venus-open-weight-desktop-browser-models-section-04.svg" alt="An isolated sample folder sends a read-only inventory to a proposed edit, followed by a permission gate and result verification." width="960" height="520" loading="lazy" decoding="async">
  <figcaption>Start in an isolated folder and require a review before any file modification. - Jurvix illustration.</figcaption>
</figure>

If you have suitable hardware or authorized access to a hosted instance, start with an isolated folder of sample files. Request a read-only inventory. Compare the reported file count with the actual folder, then ask it to draft a change without applying it. Review the proposed action before allowing writes. Track completion, incorrect clicks, permission requests and unintended changes, not just response quality.

The smaller [Agent-Venus model card](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B) lists Apache 2.0, while the [larger model card](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B) lists the Qwen Community 1.0 licence. Review each checkpoint's terms for your intended use. Open weights give developers more control over deployment, but responsible execution still depends on robust permission checks, isolation and verification.

*Cover: AI-generated editorial illustration by Jurvix.*

For a different approach to browser tasks, read [Obscura's approach to headless browser agents](/news/obscura-headless-browser-ai-agents/).

## Sources

- [Agent-Venus project and benchmark tables](https://github.com/inclusionAI/Agent-Venus)
- [Technical report](https://arxiv.org/abs/2612.39625)
- [Agent-Venus-35BA3B model card and files](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B)
- [Agent-Venus-125BA6B model card and files](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B)
- [Smaller checkpoint inventory](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B/tree/main)
- [Larger checkpoint inventory](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B/tree/main)
