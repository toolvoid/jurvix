---
title: "Microsoft TRELLIS.3: One AI for Building and Editing Detailed 3D Models"
date: "2027-01-02T09:16:00+05:30"
summary: "Microsoft's TRELLIS.3 research combines 3D generation and targeted geometry editing in one model. The inference code is public, but weights await approval."
category: "models"
tags: ["Microsoft","TRELLIS.3","3D generation","Game development","Geometry"]
draft: false
image: "/images/microsoft-trellis-3-3d-generation-cover.webp"
imageAlt: "Clay and wireframe representations of a detailed three-dimensional object on a digital sculpting workbench."
source: "https://github.com/microsoft/TRELLIS.3"
sourceName: "Microsoft Research"
---

A 3D artist does not usually finish a model in one attempt. Making a prop for a game might involve building its basic form, looking at it from behind, repairing an unwanted gap and adding details without disturbing the rest of the asset. Microsoft Research's TRELLIS.3 is designed around that process.

The [technical report submitted on December 30](https://arxiv.org/abs/2612.49085) describes a single AI model that can create and modify 3D geometry. Microsoft's public repository provides the code to generate shapes at resolutions up to 2048 cubed. The necessary trained model weights, however, have not been released as of this report, so this is a research milestone rather than a ready-to-download asset generator.

## Why 3D editing is harder than generating a new object

<figure class="section-figure">
  <img src="/images/microsoft-trellis-3-3d-generation-section-01.svg" alt="An original 3D chair concept with a marked side region becomes a revised chair while its other geometry remains unchanged." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A local design change should not require the entire object to be regenerated. The illustration is conceptual, not a TRELLIS.3 output. - Jurvix illustration.</figcaption>
</figure>

A designer may be happy with a chair's frame and seat but want to change its arms. Starting again risks losing the parts that already work. Earlier approaches often hand an intermediate model between separate systems for initial shape creation, surface refinement or editing.

Some encode geometry into a smaller numerical representation using a variational autoencoder (VAE). Repeatedly compressing and reconstructing a shape may introduce changes outside the intended edit.

TRELLIS.3 instead works on a field describing surfaces directly. A field is a collection of values associated with positions in space. In this system those values describe information about the object's surface, rather than storing an opaque compressed shape. The model uses a diffusion transformer, a neural network that iteratively transforms noise into a structured result.

The [research report](https://arxiv.org/html/2612.49085v1) says the same model can operate over different parts of a 3D space. An edit at a fixed resolution leaves the underlying field outside the chosen region intact. That is a stronger property than simply asking an image generator to redraw a similar-looking object. It does not mean every conversion to a rendered mesh will preserve every pixel or that the edited region will always meet the designer's intentions.

## From a few viewpoints to finer geometry

<figure class="section-figure">
  <img src="/images/microsoft-trellis-3-3d-generation-section-02.svg" alt="Three illustrated viewpoints of an object flow into a coarse voxel shape followed by a finer wireframe mesh." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>References guide generation, and multiple refinement passes can increase geometric detail. - Jurvix illustration.</figcaption>
</figure>

The [published shape-generation interface](https://github.com/microsoft/TRELLIS.3) accepts text, images, or both. You can supply as many as eight pictures of one object, including different viewpoints or close-ups of details. Supplying another angle can help the model infer surfaces that are invisible in the first photograph, although an inferred surface is not necessarily a faithful scan.

The documented demo offers geometric resolution settings of 512, 1024 and 2048 along each dimension. These are three-dimensional sampling grids, not image widths, polygon counts or file sizes.

Here is why the distinction matters. Doubling the grid from 1024 to 2048 positions along each axis makes its full volume eight times as large: 2 × 2 × 2. A hypothetical dense 2048³ grid would have more than 8.5 billion positions. The research uses sparse processing of selected spatial blocks, so that calculation is not a prediction of its memory usage or the number of points it will generate.

A rough shape can be refined where finer detail is useful. This may make a small handle, thin railing or folded material easier to represent. The paper also discusses composing operations across different resolutions and extending larger scenes; those demonstrations should not be confused with features already available through the public shape-generation code.

## What the image-to-3D comparisons show

<figure class="section-figure">
  <img src="/images/microsoft-trellis-3-3d-generation-section-03.svg" alt="A stacked horizontal bar represents 599 wins, 66 losses and 35 ties across 700 human geometry comparisons." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The authors counted ties in the denominator of their 85.6% overall preference rate. - Jurvix illustration.</figcaption>
</figure>

In the paper, the researchers compare their image-to-3D pipeline with four alternatives: TRELLIS.2, Pixal3D, Hi3D 1.0 and UltraShape. They use 210 cases for automated evaluation, comparing image-to-shape alignment and properties of detailed surfaces. The new model does not lead every metric.

They also report a separate human preference experiment. Fourteen questionnaires with 50 comparisons each produced 700 judgments. Participants saw the source image and multiple views of two candidate shapes.

TRELLIS.3 was preferred in 599 comparisons. The remaining results were 66 losses and 35 ties. Its 85.6% preference share counts all 700 judgments, including ties. These are the research team's own evaluations and not an independently reproduced test by Jurvix.

An important limitation is the output itself: the model currently produces geometry without textures. The researchers also report that mesh extraction can smooth some sharp features. A high-quality shape is consequently only part of a production-ready game asset, which may also need materials, animation preparation, collision geometry and optimization.

## Can developers actually run TRELLIS.3 yet?

<figure class="section-figure">
  <img src="/images/microsoft-trellis-3-3d-generation-section-04.svg" alt="A deployment checklist separates the released inference code, unavailable model checkpoint, Linux and NVIDIA requirements, and auxiliary model terms." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The software is available for inspection, but running it requires the missing trained checkpoint and suitable dependencies. - Jurvix illustration.</figcaption>
</figure>

The current GitHub repository contains inference code under the MIT license. Microsoft says releasing the pretrained parameters depends on approval; the configuration describing the model's structure is not the trained model itself. Training code remains on the roadmap.

The documented setup calls for Linux, Python 3.12, a compatible NVIDIA GPU with brain floating-point 16 support (BF16), CUDA, and compilation of a mesh-processing extension. The repository also references Qwen3-VL, DINOv3 and RMBG-2.0. These auxiliary models have separate terms, and the background-removal model's open weights are non-commercial under its license.

For game developers looking for locally generated props, that means even the MIT code license cannot settle whether the whole pipeline may be used commercially. Verify every model license, weight availability and measured graphics-memory requirements after an actual checkpoint release. No independent runtime or asset-quality test is possible with the repository alone.

The interesting promise is that one geometric model may let an AI assistant revise an existing design in stages rather than discard it and begin again. The practical question for creators is whether that promise survives real production workloads once complete, runnable weights are released.

## Sources

- [TRELLIS.3 public repository and setup requirements](https://github.com/microsoft/TRELLIS.3)
- [A Unified 3D Generation Model for the Agent Era, research preprint](https://arxiv.org/abs/2612.49085)
- [Full paper, including comparisons and limitations](https://arxiv.org/html/2612.49085v1)
- [Microsoft Research project page](https://microsoft.github.io/TRELLIS.3/)
