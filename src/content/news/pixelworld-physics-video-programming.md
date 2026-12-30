---
title: "PixelWorld Writes Python to Generate AI Videos That Better Follow Physics"
date: "2026-12-30T21:09:40+05:30"
summary: "A December 29 preprint explores direct pixel programming: a language model produces executable video frames rather than relying on a diffusion renderer to invent motion."
category: "research"
tags: ["PixelWorld","Video Generation","Physical AI","Computer Vision","AI Research"]
draft: false
image: "/images/pixelworld-physics-video-programming-cover.webp"
imageAlt: "An orange ball traces a curved trajectory above a splash of water as colorful pixel fragments resolve into the scene."
source: "https://arxiv.org/abs/2612.47147v1"
sourceName: "PixelWorld research team"
---

Imagine a video of a ball rolling toward the edge of a table. The background looks convincing, but after the ball reaches the edge it continues straight across empty space. That is one reason visual realism and physical accuracy need to be evaluated separately. A study posted to arXiv on December 29, **PixelWorld: Physically Consistent Video Generation with Pixel Programming**, tries a very different route to generating motion.

Instead of passing a text prompt to a dedicated video generator, the framework asks a general-purpose language model to produce Python code that computes the scene and creates the individual RGB frames. The researchers [describe their findings in a 33-page preprint](https://arxiv.org/html/2612.47147v1), with a [project page](https://spherelab.ai/PixelWorld/) and [public GitHub repository](https://github.com/Sphere-AI-Lab/PixelWorld). The paper is preliminary research, not a demonstrated general-purpose movie-making product.

## Starting from a program instead of a sequence of denoising steps

A PixelWorld job starts with a description, an optional reference image or video, and output specifications. The language model creates and runs a Python program that can segment an object from an image, store its motion as numerical state, update its position, and composite the resulting pixels. It can inspect the frames, modify the program and try again.

The isolated Python environment includes numerical and image-processing packages such as NumPy, SciPy, OpenCV and Pillow, but excludes external simulation engines, 3D renderers and pretrained visual generation models. If the input image already shows a red ball on a blue tabletop, the program can retain that appearance and move the observed ball texture rather than repainting everything for each frame.

<figure class="section-figure">
  <img src="/images/pixelworld-physics-video-programming-section-01.svg" alt="Input frame and instruction become an executable pixel program that updates object state and paints successive RGB frames, with inspection feeding back into the program." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual PixelWorld workflow: the same program computes motion and generates visual frames rather than sending a rough 3D animation through another model. - Jurvix illustration.</figcaption>
</figure>

An explicit motion program can hold a ball at table height until the edge, then apply downward acceleration. But simply using mathematical code does not guarantee correct physics. A program may estimate the table's edge incorrectly, infer the wrong initial speed, omit a governing law or layer an object behind the wrong surface. PixelWorld makes such errors easier to diagnose because its intermediate program is inspectable.

## How much better was the result on physical benchmarks?

The team evaluated 14 language model backbones and nine benchmarks, covering physical video and image generation, editing, and embodied video tasks. Using GPT-6.3-Astra as its backbone, PixelWorld scored 60.46 on the Physics-IQ Verified metric, which compares video continuations with observed motion. In the same published table, FLUX 3 Large scores 51.11, Cosmos 3 Super scores 42.68 and MiniMax H3 scores 39.79.

The controlled comparison uses GPT-6.2-Sol rather than Astra across three pipeline variants. PixelWorld scores 52.71 on Physics-IQ, while the Blender-based and Blender plus MiniMax H3 Turbo pipelines score 42.36 and 47.16 respectively. The latter two do not include the frame-zero pixel-fidelity gate, a methodological difference important to interpreting the comparison.

<figure class="section-figure">
  <img src="/images/pixelworld-physics-video-programming-section-02.svg" alt="Physics-IQ Verified scores: PixelWorld with GPT-6.3-Astra 60.46, FLUX 3 Large 51.11, Cosmos 3 Super 42.68, MiniMax H3 39.79." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Authors' reported scores in Table 1 of the December 29 PixelWorld paper. Higher is better on this specific physical-continuation metric; not a measure of overall video quality. - Jurvix illustration.</figcaption>
</figure>

The study also reports an interesting limitation: video models preserve photographic detail better when generated from text alone. With reference images, pixel programs can preserve actual surface texture. Without that material, the system must recreate appearance, shadows and geometry entirely in code, and the paper's comparisons acknowledge weaker realism than a diffusion model in that setting.

## What it takes to generate a usable clip

PixelWorld's default protocol specifies 720p output at 24 frames per second and high reasoning effort. It allows up to five attempts per video and a maximum of one million output tokens per attempt; generation failures score zero. The authors find that some lighter configurations beat commercial video APIs on physical accuracy at lower modeled generation cost, but additional revisions after a valid draft tended to add cost without much aggregate improvement.

<figure class="section-figure">
  <img src="/images/pixelworld-physics-video-programming-section-03.svg" alt="Comparison of one recorded-like ball trajectory falling under gravity after the edge and two illustrative program failure modes: slow rollout and missing gravity." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative diagnosis based on the paper's ball-off-table case: estimating the wrong speed and missing gravity are distinct problems visible in the generated program. Trajectories shown are explanatory sketches, not measured data. - Jurvix illustration.</figcaption>
</figure>

A creator animating a simple physics demonstration could benefit from an inspectable workflow, checking that collisions, object contact and the ordering of foreground layers remain correct. Running code still has costs, and a chaotic scene with multiple characters, an evolving camera angle or large areas hidden behind moving objects poses much harder problems.

The next question is whether a hybrid system can preserve a program's motion while using learned visual detail to increase realism, without undoing the physical constraints. PixelWorld is promising because it shows that visual generation need not always be a black box. It does not demonstrate that a general-purpose language model can replace animation software, physics simulation or a dedicated video generator in every use case.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [describe their findings in a 33-page preprint](https://arxiv.org/html/2612.47147v1)
- [project page](https://spherelab.ai/PixelWorld/)
- [public GitHub repository](https://github.com/Sphere-AI-Lab/PixelWorld)
- [PixelWorld preprint](https://arxiv.org/abs/2612.47147v1)
