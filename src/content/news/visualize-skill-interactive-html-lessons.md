---
title: "How the Visualize skill turns a prompt into an HTML lesson"
date: 2026-12-26T10:03:59.561+05:30
summary: "The open-source Visualize skill lets a coding assistant make interactive lessons. A two-slot memory puzzle shows how to check what it teaches."
category: tools
image: /images/visualize-skill-interactive-html-lessons-cover-v2.webp
imageAlt: "Colorful puzzle blocks moving between two memory trays in front of a glass panel."
draft: false
---

A computer has room to remember two items. You ask for A, then B, then A again. When C arrives, which item should the computer forget?

The [Visualize skill](https://aaryan1524.github.io/Visualize/) gives a coding assistant instructions for turning questions like this into interactive lessons. You can step through an example, change a setting and see whether your prediction holds up.

The developer published the [version 5 beta](https://github.com/Aaryan1524/Visualize/releases/tag/v5.0.0-beta) on December 23.

## What does the Visualize skill make?

A skill is a set of instructions and supporting files that an AI assistant can use for a particular job. Here, the assistant can build an HTML file, the kind of document a browser opens as a web page. You can explore the finished lesson offline.

The project offers different views for different questions. Its [jet engine example](https://aaryan1524.github.io/Visualize/lessons/turbofan-studio.html) lets a reader explore a machine in three dimensions. For a rule about memory, a few tiles that move after each choice can tell you more than a detailed picture of a computer.

## Try predicting the next step

<figure class="section-figure">
  <img src="/images/visualize-skill-interactive-html-lessons-explainer-v2.svg" alt="Two cache sequences compare A,B,A,C where B is evicted and A remains, versus A,B,B,C where A is evicted and B remains." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Worked rule comparison from the article; not evidence that a generated lesson was run. - Jurvix illustration.</figcaption>
</figure>

A **cache** is a small space that keeps things handy so you can get them back quickly. One way to make room is to remove whatever you used least recently. Developers call this rule LRU, short for least recently used.

Here’s a prompt you could give a compatible coding assistant with the skill enabled.

> /visualize Show a two-slot LRU cache. Request A, B, A, C in that order. Let me advance one step at a time. Pause before C so I can guess what goes away. Then let me try three slots.

![A and B fill two slots. Reading A again makes B the least recently used item. C takes B’s place and A stays.](/images/visualize-skill-interactive-html-lessons-cache.svg)

**B should go.** A entered first, but you just used it again. B has waited longer since its last use. With three slots, C fits in the empty space and both earlier items stay.

Now change just the third request. Try A, B, **B**, C with two slots. This time A should go. If the lesson always removes the first item you put in, it’s teaching a different rule. That small change gives you a way to catch the mistake.

This is a worked example of the rule. Jurvix hasn’t run the prompt or tested the generated output.

## What do you need to use it?

You can explore the public examples in a browser. To make your own, the [project’s setup guide](https://github.com/Aaryan1524/Visualize#install) lists [Node.js 24 or later](https://nodejs.org/en/download) and a compatible coding assistant such as Claude Code or Codex. It recommends Chrome or Chromium for browser checks.

The project uses the MIT licence. Your assistant may have its own usage charges. If you’re preparing a lesson for class, check the explanation against your course material and try a case where you already know the answer.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Visualize repository, worked examples and licence](https://github.com/Aaryan1524/Visualize)
- [Visualize release history](https://github.com/Aaryan1524/Visualize/releases)
- [Visualize MIT licence](https://github.com/Aaryan1524/Visualize/blob/main/LICENSE)
