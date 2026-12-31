---
title: "PaperGlass: AI Turns Scientific PDFs Into Readable Web Pages Without Rewriting Every Word"
date: "2026-12-31T23:20:24+05:30"
summary: "PaperGlass separates AI document-layout decisions from source-grounded content reconstruction, recovering tables, equation markup and citation links in a small scientific PDF experiment."
category: "research"
tags: ["PaperGlass","PDF","Document AI","Scientific Research","Multimodal AI"]
draft: false
image: "/images/paperglass-scientific-pdf-reconstruction-cover.webp"
imageAlt: "A robotic hand separates paper equations, tables, and diagrams and reassembles them in a digital document."
source: "https://arxiv.org/abs/2612.48894v1"
sourceName: "arXiv research preprint"
---

Anyone who has tried to read a two-column scientific paper on a phone knows the routine: zoom in, scroll sideways, lose the next paragraph and repeat. Converting that PDF into a web page sounds easy until a table loses a digit, a paragraph changes position or a mathematical formula comes out incorrectly. The document may look polished while quietly changing what the scientist wrote.

In a [December 30 preprint](https://arxiv.org/abs/2612.48894v1), Brown University researcher Tangtangfang Fang presents PaperGlass, an agent-based system for reconstructing scientific documents as readable HTML. Instead of asking the model to generate an entire file character by character, PaperGlass assigns it the job of deciding how existing information fits together.

## Let the AI choose, not copy

Consider a three-column table that compares experiments. A multimodal model might correctly recognize its columns yet accidentally type a different number into a cell. The model has succeeded at understanding the layout but failed at reproducing the evidence.

PaperGlass attempts to reduce this burden by presenting the model with references to document components that the host software can retrieve. These include source text spans, extracted table grids, equation candidates and citation matches. The AI still has to decide which evidence belongs in each section, and can request inspections or propose corrections. The host, rather than the language model, performs the actual binding, rendering and structural validation.

<figure class="section-figure">
  <img src="/images/paperglass-scientific-pdf-reconstruction-section-01.svg" alt="A diagram shows source text and table extraction, AI selection of source references, host reconstruction, and browser checks leading to responsive HTML." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>PaperGlass divides semantic document decisions from copying and rendering the source content. Jurvix illustration.</figcaption>
</figure>

The software can reject an invalid change without discarding a valid previous draft. Citation candidates are tied to a particular revision, so a decision based on outdated content cannot simply be applied to a changed document. Layout checks are refreshed after an accepted edit. The final product is a self-contained HTML document intended to reflow to the available screen width.

## What improved in the PDF experiment

The [full paper](https://arxiv.org/html/2612.48894v1) evaluates a panel of 12 PDFs spanning 62 pages, including eight complete scientific articles and four individual test pages. Two locally run Qwen backends perform both an interactive PaperGlass workflow and a fixed single-pass comparison under matched page-scaled resource limits.

Both PaperGlass configurations delivered all eight entire articles. In the fixed comparison, neither completed an entire article, although each delivered some single-page inputs. Across the six papers with references, the interactive systems recorded citation-link F1 scores of 98.2% and 97.9%. Citation F1 balances how many required links were recovered against how many predicted links were wrong; the tests found no incorrect bibliographic links, but some required links were still missing.

<figure class="section-figure">
  <img src="/images/paperglass-scientific-pdf-reconstruction-section-02.svg" alt="Benchmark chart compares delivery of complete articles, citation F1, cross-page paragraph joins and table similarity for two PaperGlass backends." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Selected results from Table 1. Citation F1 is measured across six reference-bearing articles, and table TEDS across three computer science papers. Jurvix illustration.</figcaption>
</figure>

The system also scored 100% F1 for joining paragraphs that continued across pages. Table TEDS, a measure of table similarity, reached 96.8% and 97.8%. No page-level horizontal overflow appeared in 72 offline browser checks across three screen widths. These tests are promising for responsive reading, though they do not establish complete accessibility, mathematical equivalence or perfect extraction.

An important nuance is that specialist PDF parsers MinerU and Docling also completed all eight articles in this evaluation. PaperGlass mainly distinguished itself through its combination of linked bibliographies, clean paragraph joins, table fidelity and responsive HTML, rather than completion alone.

## Fewer formula tokens does not always mean faster documents

The author separately tested 34 formula renderings per backend. Models could either directly produce MathML or submit LaTeX that the host compiled through Pandoc. Host compilation reduced mean session output token counts by 61.4% and 66.1%, respectively.

That saving came with a trade-off: for Qwen3.8 Flash Next, normalized notation matches fell from 32 to 24 out of 34. Less frequent inspection accompanied the decline, but the experiment did not isolate the cause. At document scale, the interactive process took 143.3 and 181.6 minutes across the 62-page panel. MinerU took 4.4 minutes. A cheaper individual formula operation therefore did not make the whole workflow faster.

<figure class="section-figure">
  <img src="/images/paperglass-scientific-pdf-reconstruction-section-03.svg" alt="Formula token reductions and aggregate PDF conversion durations show that local efficiency gains do not guarantee a faster whole-document workflow." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Isolated formula efficiency versus complete-panel runtime, from Figure 2 and Table 2. These measure different tasks. Jurvix illustration.</figcaption>
</figure>

For universities, digital libraries and research assistants, this is a potentially useful direction. An article that preserves its tables and reference relationships can be easier to search, read and use as evidence. But the current experiment uses a small set of born-digital PDFs, not arbitrary scanned textbooks, handwritten notes or low-quality photographs. It tests two models from one family with one final run per setting.

A sensible deployment would compare the original PDF against the converted page wherever an equation, measurement or reference affects a conclusion. The larger insight is that reliable document AI may need less unconstrained generation and more carefully designed interfaces that let models choose among verifiable pieces of evidence.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [PaperGlass research paper and submission record](https://arxiv.org/abs/2612.48894v1)
- [Full experiment, results and limitations](https://arxiv.org/html/2612.48894v1)
- [PaperGlass project repository](https://github.com/xiaoran007/PaperGlass)
