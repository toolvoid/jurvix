---
title: "Picgrep Brings AI-Powered Search for Photos and Screenshots to Your Own Computer"
date: "2026-12-31T23:20:30+05:30"
summary: "A local command-line tool searches image collections by object counts, spatial relationships, visible text and visual similarity, with support for coding agents."
category: "tools"
tags: ["Computer Vision","Image Search","OCR","CLIP","Open Source"]
draft: false
image: "/images/picgrep-local-image-search-cover.webp"
imageAlt: "A magnifying glass highlights a cat photo, landscape, and screenshot among a scattered collection of photographs."
source: "https://github.com/sunmodza/picgrep"
sourceName: "Picgrep project"
---

A folder containing a thousand screenshots might have exactly the evidence a developer needs to investigate a bug. But filenames such as screenshot-147.png offer little information about what is actually on the screen. Sending every image to a remote multimodal AI would be expensive and could expose information the developer never intended to share. **Picgrep** is an alternative: a Rust command-line utility that lets people search the contents of images rather than their filenames.

The [project's December 31 v0.3.4 release](https://github.com/sunmodza/picgrep/releases/tag/v0.3.4) contains packaging and query-resolution fixes. The broader project already supports image filtering, visual indexing and integration with AI agents. Its releases support Windows, macOS and Linux. The practical question is not whether a computer can describe an image, but whether it can cheaply narrow a large collection to relevant candidates.

## Search for objects, positions and text

Picgrep's query language lets a user combine multiple conditions. A photographer can ask for exactly two cats on a sofa and exclude dogs. A different query can find a light-mode webpage screenshot with an error message near the top. In both cases, the results depend on the visual evidence extracted by different components instead of filenames alone.

<figure class="section-figure">
  <img src="/images/picgrep-local-image-search-section-01.svg" alt="Three illustrated sofa photographs show two cats matching, one cat rejected, and two cats with a dog rejected." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A combined object-count and exclusion query narrows the gallery. The thumbnails are fictional examples, not tool outputs. - Jurvix illustration.</figcaption>
</figure>

There are several ways the system looks for evidence. Object detectors estimate the locations and categories of visible things. Optical character recognition (OCR) converts rendered text into searchable strings. CLIP-style embeddings place images and text in a shared representation to retrieve pictures matching a concept. A user can also filter images using color and quality checks or find visually similar files.

These approaches are complementary. A semantic search for crowded streets returns plausible images but does not reliably count exactly how many people appear. A detector can enforce a count when its categories fit the problem, although occlusion and unusual camera angles can cause missed objects. OCR is particularly useful for UI testing because a displayed error code may be a stronger signal than the general appearance of a window. It can still misread small or blurred text.

## Give coding agents fewer images to examine

The tool offers a command-line interface and a local Model Context Protocol (MCP) server. Instead of presenting dozens of thumbnails to a coding agent, the agent can query a designated folder and obtain a set of matching paths or structured results. Picgrep can also produce a contact sheet, placing selected images into a single reviewable grid.

Consider a hypothetical game-development workflow: a developer has exported screenshots of fifteen levels. They want to review the levels with a character near a doorway, but exclude images where the screen is almost entirely black. Searching the relevant exported folder first would narrow down which frames need an actual visual inspection. It would not automatically decide whether gameplay is correct, whether the UI is readable, or whether the animation clips through a wall.

The software prioritizes inexpensive checks and can stop evaluating an image once a condition rules it out. It also stores visual detections locally for repeat queries. Those features may reduce repeated processing, but first-time indexing still takes resources. Exact speed and memory use depend on the model, hardware and size of the collection.

<figure class="section-figure">
  <img src="/images/picgrep-local-image-search-section-02.svg" alt="Four stages show selected files, quick color and quality filters, selected model checks and paths or a contact sheet." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Local processing can reduce the images an agent needs to inspect; the workflow is conceptual. - Jurvix illustration.</figcaption>
</figure>

## Local processing is not the same as unrestricted access

The [project's privacy statement](https://github.com/sunmodza/picgrep/blob/main/PRIVACY.md) says that standard image decoding, model inference and matching happen locally. It describes the program as read-only toward the target images, with writes to its own state and explicitly designated result files. That is useful for private collections, but it should not be treated as permission to search every folder.

Model weights may be downloaded during setup or first use. For offline work, the project documents a preloading workflow and a flag to prevent automatic installation. A developer should also be careful about connecting third-party vision backends or importing untrusted models. Once an AI agent receives filenames, OCR text or a contact sheet, that output becomes subject to the agent service's own privacy policy.

<figure class="section-figure">
  <img src="/images/picgrep-local-image-search-section-03.svg" alt="A chosen folder feeds local read-only visual search; other folders remain out of scope. Optional model downloads and sharing results with an AI agent are separate connections." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Local scanning, setup downloads and optional sharing of search results are different privacy boundaries. - Jurvix illustration.</figcaption>
</figure>

The core program uses the MIT license, while individual model packs can have different conditions. Its [pack documentation](https://github.com/sunmodza/picgrep/blob/main/docs/PACKS.md) lists detectors, OCR models, embedding systems and their licenses. Commercial projects should check each selected pack rather than infer permissions from the tool's license alone.

A sensible first test is a folder of non-sensitive, deliberately labeled screenshots. Compare returned files against a small manual checklist, including examples with tiny text and ambiguous objects. Useful results should reduce review time without quietly discarding relevant evidence. Picgrep illustrates why a narrow, task-specific computer vision tool can sometimes be more practical than asking a large AI model to inspect everything.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [Picgrep official project repository](https://github.com/sunmodza/picgrep)
- [Picgrep v0.3.4 release](https://github.com/sunmodza/picgrep/releases/tag/v0.3.4)
- [Picgrep privacy and data handling](https://github.com/sunmodza/picgrep/blob/main/PRIVACY.md)
- [Picgrep model pack documentation](https://github.com/sunmodza/picgrep/blob/main/docs/PACKS.md)
