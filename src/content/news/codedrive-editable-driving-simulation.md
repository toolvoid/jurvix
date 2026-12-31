---
title: "CodeDrive Uses Editable 3D Scenes to Generate AI Driving Videos From New Viewpoints"
date: "2026-12-31T09:09:04+05:30"
summary: "Instead of treating a road as pixels alone, CodeDrive separates an editable 3D layout from a video renderer and reports better geometric consistency on driving datasets."
category: "research"
tags: ["Autonomous driving","World models","3D reconstruction","Video generation","Simulation"]
draft: false
image: "/images/codedrive-editable-driving-simulation-cover.webp"
imageAlt: "A realistic city street transitions into an editable blue wireframe road scene."
source: "https://arxiv.org/abs/2612.48247v1"
sourceName: "CodeDrive research paper"
---

A camera mounted on a car records one particular view of the world. The vehicle follows one route, the nearby traffic moves in one sequence and buildings come into view at specific moments. To study what the camera might have seen from another position, a research team needs more than a convincing video. It needs a way to edit the underlying scene without changing everything else by accident.

CodeDrive, a [December 30 preprint](https://arxiv.org/abs/2612.48247v1) by researchers affiliated with the University of Chinese Academy of Sciences, Horizon Robotics and Anyverse, combines editable three-dimensional scene descriptions with generative video rendering. The goal is to make driving simulations easier to alter while retaining visual coherence.

## Separate the scene from the image

Many video generation systems operate on image or video representations. They can create plausible clips, but moving a vehicle or changing the camera angle does not necessarily produce a coherent reconstruction of the same underlying location. Traditional three-dimensional simulation gives more direct control over the scene, but recreating a real intersection in sufficient detail can be expensive.

CodeDrive instead makes a simplified digital scene from executable code describing geometric objects and their placements. Road layout and annotated trajectories help define how the scene evolves. Buildings and trees can be represented by approximate assets rather than an exhaustive reconstruction of facade materials, window patterns and foliage.

A generative video model then uses rendered structural information as a guide for the final appearance. This approach lets developers edit objects in a spatial representation rather than asking the video model alone to interpret an instruction about what should change.

<figure class="section-figure">
  <img src="/images/codedrive-editable-driving-simulation-section-01.svg" alt="CodeDrive concept: multiple camera observations inform a simplified editable three-dimensional street scene, which guides a video renderer." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix conceptual schematic of CodeDrive's separation between geometry and appearance. This is not an actual captured or generated driving result.</figcaption>
</figure>

## Improve geometry by checking several views

The research system uses a multimodal language model to extract observations of roadside objects from recorded images. Instead of depending entirely on the model to guess new three-dimensional coordinates at every step, a geometric optimization stage estimates how the objects should be arranged so that their projections agree with multiple camera views.

If views disagree, the method can gather additional observations and revise the layout using that feedback. This matters because a building that looks reasonably placed from one viewpoint might be obviously misplaced after the camera moves. Combining several views constrains the reconstruction more tightly than asking the model to edit the layout directly.

The authors [evaluated both methods](https://arxiv.org/html/2612.48247v1) on 48 clips from each of nuScenes and Waymo. On nuScenes, the geometric method recorded 58.08% mean bounding-box intersection-over-union, compared with 50.65% for two rounds of direct model edits. On Waymo the comparison was 54.76% versus 46.21%. The metric measures overlap between projected object boxes, not a general accuracy score for autonomous vehicles.

<figure class="section-figure">
  <img src="/images/codedrive-editable-driving-simulation-section-02.svg" alt="Compared with two rounds of direct editing, CodeDrive raises mean projected box overlap from 50.65 to 58.08 percent on nuScenes and from 46.21 to 54.76 percent on Waymo." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Table 3 comparison across the two 48-clip datasets. Projection overlap measures one aspect of scene reconstruction.</figcaption>
</figure>

The method used around 78,000 model input and output tokens per clip in the comparison, against more than 142,000 for direct editing. This is a saving in model token use during geometric reconstruction, not a claim that the full simulator is equally faster.

## Does an editable scene produce better videos?

On 150 nuScenes validation clips, the version fine-tuned on public nuScenes data achieved a Fréchet Video Distance score of 69.538 in the six-second comparison, versus 96.033 for HorizonDrive. At ten seconds, CodeDrive reported 58.842 against HorizonDrive's 98.818. Lower values indicate a closer statistical resemblance to the reference video distribution according to this metric.

These results do not show that every generated frame is physically accurate. There are also differences in evaluation-window starting points noted by the authors, even though the duration is matched. Tests of new viewpoints and edited trajectories found lower camera-position errors than the evaluated alternatives, but those errors concern the generated video representation and the prescribed simulated motion.

## What developers should know before using it

Synthetic footage offers a way to vary test scenarios without recording every combination on a physical road. For example, a researcher could examine whether an object detector is sensitive to different camera perspectives of the same intersection. Such footage is useful only when the people interpreting it understand which properties the generator actually preserves.

The paper acknowledges that different real building shapes can produce similar projected boxes, that the approach's flat-ground assumption can introduce errors on slopes and that collision checks are limited to the approximations and annotated trajectories used. The authors plan further tests of temporal consistency for object-level edits. They also describe their code, weights and data as a future release.

CodeDrive therefore represents progress toward more controllable world models, not a validated vehicle safety system or a substitute for real-world tests. Separating spatial layout from generated appearance creates a useful foundation for editable simulations, while leaving the reliability of those simulations an open engineering question.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [CodeDrive paper and submission record](https://arxiv.org/abs/2612.48247v1)
- [Full paper, benchmark comparisons and limitations](https://arxiv.org/html/2612.48247v1)
- [CodeDrive official project page](https://wzm206.github.io/CodeDrive)
