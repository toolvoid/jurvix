---
title: "Apple FLiTo Turns a Photo Into 3D in One Step"
date: "2026-12-29T22:21:50+05:30"
summary: "Apple's research demo creates 3D objects from one image, with a reported 3.2-second generation time on M5 Max and important limits on speed and quality."
category: "research"
tags: ["3D generation","Computer vision","Apple"]
draft: false
image: "/images/apple-flito-image-to-3d-cover.webp"
imageAlt: "A photograph of a ceramic object transforming into a luminous three-dimensional wireframe model."
source: "https://github.com/apple-aiml-research/ml-flito"
sourceName: "Apple ML research repository"
---

Apple researchers have published FLiTo, a system that generates a three-dimensional object from a single image. On the team's M5 Max MacBook, the one-step model reportedly produces its 3D representation in 3.2 seconds. The [public research repository](https://github.com/apple-aiml-research/ml-flito) makes a demo and training recipes available.

The technology could help designers and game developers create a rough object to inspect from different angles. However, the timing is not the time required to create a finished, game-ready asset.

## From a photograph to an object you can rotate

A single photograph shows just one view of an item. To build a 3D representation, a system must infer the surfaces that were not visible from that angle. FLiTo works with a representation developed in Apple's earlier [LiTo research](https://machinelearning.apple.com/research/lito), which jointly represents object geometry and how its appearance changes as it is viewed.

The new approach distills a slower teacher model into a generator that can produce the internal 3D representation with fewer generation steps. Its decoder can represent the result with 3D Gaussians: soft, colored points in space that combine to render an image from a particular viewpoint.

<figure class="section-figure">
  <img src="/images/apple-flito-image-to-3d-section-01.svg" alt="A stylized photograph of a pottery object passes through a compact token representation and emerges as a 3D wireframe." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>FLiTo generates tokens that can be decoded into three-dimensional object representations. - Jurvix illustration.</figcaption>
</figure>

The demo also offers mesh export. A mesh represents an object as connected surfaces, a familiar format for 3D modeling applications. FLiTo's standard mesh option exports GLB files. Its optional physically based rendering mesh is an unfinished preview, and the team warns that difficult geometry may contain disconnected triangles.

## How fast is it, really?

Apple's benchmark averages generation times across 50 Objaverse objects. On the M5 Max, the one-step system is reported at 3.2 seconds, while the slower teacher is listed at 188 seconds. That is about a 59-fold difference in this particular stage. On NVIDIA's B200 hardware, the respective figures are 0.2 and 5.1 seconds.

<figure class="section-figure">
  <img src="/images/apple-flito-image-to-3d-section-02.svg" alt="FLiTo one-step versus teacher timings: M5 Max 3.2 versus 188 seconds, B200 0.2 versus 5.1 seconds." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The authors report substantially faster generation in one-step mode, while their teacher produces the highest quality. - Jurvix illustration.</figcaption>
</figure>

The authors characterize the fastest options as suitable for prototyping and describe the teacher as their highest-quality option. Speed and fidelity are different measures. The reported times also exclude background removal and saving the result, so it would be misleading to call the entire workflow a 3.2-second asset creation process.

The demo supports Apple silicon Macs with macOS 14 or later and Linux systems with suitable NVIDIA graphics hardware. The model was primarily trained on collections of generic objects; human and animal subjects are less represented, and the developers say those results are weaker. The repository also warns that its default background removal component is licensed for noncommercial use only. Check all the relevant terms before using this workflow in paid creative projects.

Jurvix has not run the demo or measured its outputs. For creators, FLiTo is best approached as a way to prototype props and explore shapes, not as a guaranteed substitute for hand-finished 3D work. Our earlier coverage of [AI evaluation on professional CAD workflows](/news/cadflow-professional-cad-ai-benchmark/) explains a related gap between an impressive demo and a reliable production asset.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [Apple's FLiTo code, setup guide and benchmarks](https://github.com/apple-aiml-research/ml-flito)
- [Apple's earlier LiTo research](https://machinelearning.apple.com/research/lito)
