---
title: "Piece by Piece: How AI Reconstructs Sketches Hidden Beneath Paintings"
date: "2026-12-30T07:32:59+05:30"
summary: "An automatic imaging workflow combines infrared photographs with colour images of artworks, recovering every tile in three studied paintings without manual positioning."
category: "research"
tags: ["Computer vision","AI research","Cultural heritage","Image analysis"]
draft: false
image: "/images/ai-artwork-infrared-image-registration-cover.webp"
imageAlt: "An antique gilded painted portrait with a translucent infrared layer showing underlying charcoal sketch lines, in a fine-art conservation studio."
source: "https://arxiv.org/abs/2612.45350"
sourceName: "Piece by Piece research paper"
---

A painting can tell a different story when examined under infrared light. What appears to be a finished hand or face in a gallery can conceal the artist's earlier decisions: an initial drawing, altered contours or a change made before the final paint dried.

To compare those hidden details with the artwork's visible surface, conservators need to align the images precisely. A [December 28 research paper](https://arxiv.org/abs/2612.45350) by Alex Saraev, John K. Delaney, Martin C. Fischer and Shira Faigenbaum-Golovin presents a computer vision system designed to automate that laborious step, using real images supplied by the National Gallery of Art in Washington.

Unlike generative art, this method organises existing photographic evidence.

## Why an infrared photograph is not enough

Infrared reflectography relies on the fact that certain paint materials absorb and scatter infrared radiation differently from visible light. Under suitable conditions, this allows specialised imaging equipment to capture marks beneath the surface, including some carbon-containing underdrawings. The technique does not reveal every hidden detail through every paint layer.

A camera may have a restricted field of view, so the imaging team captures many overlapping fragments rather than a single image covering the whole artwork. Reconstructing these fragments is difficult because parts that look dark or light in the infrared image may look completely different in a colour photograph.

Imagine two maps of the same region, one showing buildings and another underground pipes. They share locations but not necessarily visible features. Similarly, conservators need to place concealed contours in the correct positions, not where a similar patch of texture happens to exist elsewhere.

<figure class="section-figure">
  <img src="/images/ai-artwork-infrared-image-registration-section-01.svg" alt="Original schematic of visible painting, overlapping infrared tiles, and an aligned mosaic with a highlighted drawing beneath paint." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A conceptual illustration of the imaging workflow, not an infrared scan of a real painting.</figcaption>
</figure>

## Matching hundreds of small image fragments

The system uses DINOv2, a pretrained vision model, to identify likely locations in the reference image. Detailed matching refines each candidate using eLoFTR. When a fragment cannot be placed confidently, information from the already positioned adjacent images helps recover it.

One noteworthy observation in the [paper's experimental section](https://arxiv.org/html/2612.45350v1#S4) is that intermediate DINOv2 layers were more useful for this placement task than the final layer in the tested configuration. The intermediate representation may preserve spatial details that matter for alignment, even when a more abstract final representation is useful for recognising an object in a photograph.

A shared lens model accounts for distortion, and joint optimisation uses image overlaps to refine positions. This addresses small mismatches that can become noticeable at the boundaries of a large mosaic.

## How well did it actually work?

The study evaluates The Lacemaker, an anonymous work dated around 1925; Christ among the Doctors by Bernard van Orley, around 1513; and Rembrandt's Joseph Accused by Potiphar's Wife, from 1655.

The researchers placed all 99, 148 and 150 tiles from these paintings, respectively, for a total of 397. They report complete registration times of 17, 12 and 34 minutes using a consumer laptop with an Intel Core i7-13620H, 16 GB of RAM and no GPU. These timings relate to photographic registration after acquisition; they do not represent the time required to examine and scan an entire painting in a museum.

<figure class="section-figure">
  <img src="/images/ai-artwork-infrared-image-registration-section-02.svg" alt="Three paintings' aligned tile counts and CPU runtimes: The Lacemaker 99 tiles in 17 minutes, Christ among the Doctors 148 tiles in 12 minutes, Joseph Accused by Potiphar's Wife 150 tiles in 34 minutes." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix chart of the researchers' reported tile counts and processing times. Successful placement does not by itself establish absolute accuracy.</figcaption>
</figure>

## Agreement is important, but not ground truth

One difficulty is that the exact correct position of every infrared pixel is not independently known. The authors tested alignment using regions withheld from the fitting process and also compared their output with previously produced mosaics. Following lens correction and global refinement, the median discrepancies against the colour image on held-out regions were approximately 0.20, 0.61 and 0.27 pixels for the three paintings.

<figure class="section-figure">
  <img src="/images/ai-artwork-infrared-image-registration-section-03.svg" alt="Held-out region median mismatch after lens correction: Lacemaker 0.20 pixels, Christ 0.61 pixels, Joseph 0.27 pixels." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported median agreement against the colour reference after lens calibration and joint refinement (Table 3). This is not independently measured absolute position error.</figcaption>
</figure>

For conservators, the practical advantage could be faster examination of a large digitised collection. A conservator comparing a visible outline with an underdrawing could spend less time positioning image tiles and more time studying the artist's decisions. It could also make precise follow-up measurements easier when the original scan and its transformation metadata are retained.

The paper is a preprint, not a demonstration that every collection can be processed automatically. Three paintings were evaluated in detail, and researchers acknowledge the need for independently annotated landmarks, additional works and other imaging modalities. Careful expert interpretation is still necessary. The system aligns the evidence; it cannot establish why the artist made a change.

That distinction captures one of the best uses of computer vision in art history. Rather than generating plausible details that were never present, it can help researchers see the evidence that was there all along.

*Cover: AI-generated editorial illustration by Jurvix; not an image of one of the studied paintings.*

## Sources

- [Piece by Piece: Automatic Multimodal Registration of Unplaced Image Tiles](https://arxiv.org/abs/2612.45350)
- [National Gallery of Art's research and conservation program](https://www.nga.gov/research/conservation)