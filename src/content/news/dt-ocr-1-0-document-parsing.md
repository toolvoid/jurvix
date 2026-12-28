---
title: "Ant's DT-OCR 1.0 reads tables, text and formulas"
date: 2026-12-28T22:05:00+05:30
summary: "Ant releases a compact 0.8B OCR model and PDF parser. Its benchmark results are strong, but layouts, hardware and source checks still matter."
category: models
tags: ["Multimodal AI", "Open-weight AI", "AI evaluation", "Local AI", "Model optimization"]
draft: false
image: /images/dt-ocr-1-0-document-parsing-cover-v2.webp
imageAlt: "A glowing scanner extracts tables, equations and other information from a paper document."
---

Ant Digital Technologies published the [DT-OCR-1.0 model weights](https://huggingface.co/inclusionAI/DT-OCR-1.0) and companion code on December 28. The recogniser is described by its developers as a 0.8-billion-parameter model adapted from Qwen3.5. It reads printed text, handles mathematical notation and reconstructs tables. That makes it relevant to anyone trying to turn scanned invoices, research papers or reports into usable digital records.

The distinction is important: reading the letters on a page is not the same as understanding where those letters belong. A wrong table row can be much more costly than a spelling mistake.

## What does DT-OCR actually do?

<figure class="section-figure">
  <img src="/images/dt-ocr-1-0-document-parsing-section-01.svg" alt="A sample scanned page is separated into text, a table and an equation; each region is recognised and assembled into structured Markdown or JSON." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Distinguishing page regions allows the parser to preserve layout and structure. - Jurvix illustration.</figcaption>
</figure>

OCR stands for optical character recognition, the process of converting visible writing into machine-readable characters. A simple OCR system might extract the words in a photograph of a price list. A document parser must also keep each price attached to its item, maintain column boundaries and preserve the original order.

DT-OCR offers two ways to work. The small recogniser can process an already-cropped text region, table or formula. For a whole document, the [companion DT-OCR pipeline](https://github.com/ant-research/DT-OCR) adds a separate layout detector called PP-DocLayoutV4. It locates regions of the page, identifies their types, then sends each one to the recogniser. The pipeline combines their results into Markdown (editable, lightweight formatted text) or JSON (structured data a program can read).

HTML preserves table structure for display, while LaTeX is a notation system that lets software reproduce mathematical expressions. A separate layout stage is especially useful when multiple columns, footnotes or merged table cells share a page.

## A strong score, but what was measured?

<figure class="section-figure">
  <img src="/images/dt-ocr-1-0-document-parsing-section-02.svg" alt="Bar chart comparing developer-reported scores of 97.83 on OmniDocBench v1.6 and 94.07 on Real5-OmniDocBench, using a common zero-to-100 scale." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The published benchmark scores evaluate the pipeline. They do not establish accuracy on an individual document. - Jurvix illustration.</figcaption>
</figure>

The team's published results report 97.83 overall on [OmniDocBench v1.6](https://github.com/opendatalab/OmniDocBench), a benchmark with 1,651 annotated pages. DT-OCR leads the comparison shown by its developers. They also report 94.07 on Real5-OmniDocBench, second in an 18-model comparison. Neither result should be read as a promise that 97.83 percent of the text in your own documents will always be correct.

The benchmark checks different aspects of parsing, including text differences, equations, table layout and reading order. The DT-OCR documentation makes clear that these results use its two-stage pipeline, not just the recognition checkpoint on its own.

Throughput is also encouraging, with 4.09 pages a second at concurrency 160 reported for one NVIDIA A800 GPU. A further serving configuration reaches 6.77 pages a second. These are developer measurements, not results from a Jurvix test, and they are not laptop speed estimates. Concurrency means processing several requests with overlap rather than waiting for one to finish before starting the next.

## Can you run it on a smaller computer?

<figure class="section-figure">
  <img src="/images/dt-ocr-1-0-document-parsing-section-03.svg" alt="A memory strip shows approximately 1.7 GiB model weights, a 6 GiB example cache and additional unspecified overhead. Below are the cropped-region CPU fallback and whole-document GPU pipeline." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The example cache is a serving setting, not a universal minimum; image and layout processing add memory. - Jurvix illustration.</figcaption>
</figure>

The model uses BF16 weights, a 16-bit numerical representation. The model card estimates the weights occupy roughly 1.7 GiB, but this does not describe the memory requirement of a complete document-processing server. Working memory is also needed for image features, generated tokens and the layout detector. The card gives a GPU serving example that reserves another 6 GiB for cached calculations.

If you only want to read a cropped receipt or equation, the model card provides a direct Transformers example with CPU fallback. For larger batches, its server instructions use vLLM and the pipeline supplies a command-line program, Python interface and HTTP API. The official quick-start environment is Linux with an NVIDIA GPU, so check your hardware and library compatibility before committing to a setup.

## Test a document the way your business uses it

<figure class="section-figure">
  <img src="/images/dt-ocr-1-0-document-parsing-section-04.svg" alt="Two invented invoice tables show Notebook with quantity 3 in both, but Pen and Folder quantities 2 and 4 swapped in the extracted table despite all numbers being present." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative example: an OCR QA check must match each quantity with its original item. - Jurvix illustration.</figcaption>
</figure>

Consider an example invoice with three products, each with a quantity, unit price and tax amount. Even if all the numbers appear in the extracted file, assigning the quantity from row two to row three produces an incorrect record.

A small trial should therefore save the original image, the extracted table and a manually checked reference. Examine exact totals and decimal separators, not simply whether the sheet looks convincing. Include at least one blurry scan, a page with two columns and a table spanning two pages. Measure how often a human has to fix the output; that may matter more commercially than the number of pages processed per second.

## What remains uncertain

<figure class="section-figure">
  <img src="/images/dt-ocr-1-0-document-parsing-section-05.svg" alt="Four illustrative pitfalls: a missed character, a number split in two, a table continued across separate pages, and a chart question outside the documented capabilities." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Examples show documented limitations, not observed errors in a Jurvix run. - Jurvix illustration.</figcaption>
</figure>

The published model tags cover English and Chinese. Do not presume reliable Hindi, Punjabi or handwriting recognition without testing those inputs. The project lists limitations including characters being missed or numbers being split; it does not join a single table across multiple pages or answer questions about charts. Its technical report is still marked as forthcoming, and the available documentation does not describe the full training dataset.

The weights and project are listed under Apache 2.0, while dependencies have separate terms. For sensitive documents, test with non-confidential samples first and review where files and outputs are stored.

DT-OCR is a useful new candidate for a document-processing workflow. It becomes a reliable part of that workflow only when the extracted data survives the same checks you would apply to data entered by a person.

*Cover: AI-generated editorial illustration by Jurvix.*

Related: the distinction between visible output and usable structured files also appears in [CADFlow's test of editable engineering deliverables](/news/cadflow-professional-cad-ai-benchmark/).

## Sources

- [Official DT-OCR model card and measurements](https://huggingface.co/inclusionAI/DT-OCR-1.0)
- [Official implementation and reproduction guide](https://github.com/ant-research/DT-OCR)
- [OmniDocBench evaluation project](https://github.com/opendatalab/OmniDocBench)
