---
title: "SenseNova Decision 4B: How much space do Q4 and Q8 need?"
date: 2026-12-28T08:19:07+05:30
summary: "SenseNova\u2019s two GGUF downloads share a vision file. Counting it once changes the storage budget for comparing both versions of the decision model."
category: models
draft: false
image: /images/sensenova-decision-4b-gguf-q4-q8-cover.png
imageAlt: "Two blocks of different widths sharing a vision module."
---

[SenseNova released Decision 4B](https://huggingface.co/sensenova/SenseNova-Decision-4B) on December 23 and followed with two compressed GGUF versions on December 24. Anyone planning to compare both on a local machine can save about 672 MB of disk space by keeping a single copy of the shared vision file.

The model takes a question alongside context and candidate answers. It can also use images or video. A program reading the result gets structured values such as option probabilities, a location in an image or a time interval in a video.

## The two downloads have a file in common

The [Q4 package](https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q4) uses Q4_K_M compression and retains the original precision of the components that produce decisions. Its main file weighs 2,762,724,576 bytes. The [Q8 version](https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q8) uses Q8_0 and weighs 4,501,916,896 bytes before adding the vision component.

Both cards list the same F16 projector. This component connects visual information to the model. Add its 672,423,328 bytes to each set and the totals in decimal gigabytes are:

- **Q4 with projector** — 3.435 GB.
- **Q8 with projector** — 5.174 GB.
- **Both with one projector** — 7.937 GB.

![Download budget. Q4 pair: 3.435 GB. Q8 pair: 5.174 GB. Shared file: 672 MB](/images/sensenova-decision-4b-gguf-q4-q8-guide.svg)

*Download budget · Jurvix illustration*

The smaller pair saves about a third of the larger pair’s storage. Those are file sizes. Runtime memory also depends on the input, temporary buffers and the software loading the files.

## What would justify the extra 1.74 GB?

Imagine sorting photographs of library shelves into three groups, “label visible”, “label missing” and “unclear”. The last option lets the application deal with a photograph taken at an awkward angle.

For a comparison, keep the same images, wording and option order. Record where the two versions disagree and check those photographs against the actual shelf labels. A change from “unclear” to a confident wrong answer matters more to a librarian than a small difference in probability that leaves the decision unchanged.

That exercise would let the library put a value on the extra storage. The file listings alone cannot tell it how many photographs would need another look.

*Cover illustration by Jurvix.*

## Sources

- [SenseNova Decision 4B base model](https://huggingface.co/sensenova/SenseNova-Decision-4B)
- [Q4 model card](https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q4)
- [Q8 model card](https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q8)
- [Q4 download files](https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q4/tree/main)
