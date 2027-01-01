---
title: "Uncraq Uses Browser AI to Remove Cracks From Old Paintings"
date: "2027-01-01T20:00:00+05:30"
summary: "Uncraq digitally reduces cracks on old paintings with a small image restoration model running locally in a browser, but the reconstructed details are estimates."
category: "tools"
tags: ["Uncraq","Image restoration","On-device AI","WebGPU","Digital art"]
draft: false
image: "/images/uncraq-browser-ai-painting-restoration-cover.webp"
imageAlt: "A fictional aged oil painting with a split view of fine surface cracks and a digitally restored region."
source: "https://omalled.com/projects/apps/uncraq/"
sourceName: "Daniel O'Malley, Uncraq project page"
---

A crack in a centuries-old painting may cross a single brushstroke, an embroidered collar or an entire face. Removing that crack from a digital image without repainting everything around it is a surprisingly difficult AI problem.

[Uncraq](https://omalled.com/projects/apps/uncraq/), a browser tool from developer Daniel O'Malley highlighted in late December, is an experiment aimed specifically at this problem. Instead of relying on a broad image generation model to produce a prettier portrait, it uses a small, specialized image restoration network to reduce the fine cracks and preserve as much neighbouring detail as possible. The processing runs on the user's device.

## Why old paintings develop cracks

<figure class="section-figure">
  <img src="/images/uncraq-browser-ai-painting-restoration-section-01.svg" alt="Illustrated cross-section of a fictional oil painting shows its protective surface, pigment, ground and canvas, with branching cracks visible in the painted surface." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix illustration, not a microscopic photograph or a depiction of damage to any specific museum painting.</figcaption>
</figure>

Art conservators call the pattern of fine fractures that appears as paintings age craquelure. Changes in a painting's materials over time can place stress on its paint layers. Cracks may run through different layers or take different shapes.

The Mauritshuis museum, home to Johannes Vermeer's Girl with a Pearl Earring, [explains](https://www.mauritshuis.nl/en/our-collection/restoration-and-research/closer-to-vermeer-and-the-girl/girl-with-a-blog/craquelure-cracks-girl-with-a-pearl-earring-vermeer) that some of the painting's cracks resulted from its ageing materials while past treatments have also contributed to its condition. Conservators study these patterns to understand the object's history and protect it against future damage.

A digital copy presents a different challenge. On a computer screen, the crack might be a dark line that resembles a painted hair, fold in a cloth or deliberately drawn outline. If software simply removes every dark line, it may erase the artist's work along with the signs of ageing.

Uncraq works on the photograph or scan, not the actual painting. It estimates which parts of the pixels belong to the crack network and reconstructs a cleaner-looking image. The physical artwork, its materials and its condition remain unchanged.

## Teaching AI to distinguish damage from brushwork

<figure class="section-figure">
  <img src="/images/uncraq-browser-ai-painting-restoration-section-02.svg" alt="Drawn training sequence: extract crack patterns from an aged image, overlay them on a modern clean artwork, and learn from the paired damaged input and clean target." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative training pipeline based on the developer's description; the sample patches are Jurvix vector drawings, not actual training images.</figcaption>
</figure>

Obtaining meaningful training examples is the difficult part. No one has a photograph of the Mona Lisa immediately after Leonardo da Vinci finished painting it. So a program cannot easily learn by comparing a complete library of genuine, damage-free images with modern scans of those same paintings.

O'Malley trained a version of [NAFNet](https://github.com/megvii-research/NAFNet), an image restoration network designed for tasks including noise and blur removal, with synthetic examples. He extracted the appearance of cracks from old paintings and imposed those patterns on newer artwork with little or no visible cracking. The newer artwork before the simulated damage became the reference image that the AI should try to reproduce.

This method allows the system to learn how cracks interact with colours, delicate lines and different textures. It can repeatedly encounter versions with damage where an undamaged counterpart is already available. As the developer added more varied crack patterns, he observed better performance on different kinds of image damage.

His published examples also show a trade-off when using unmodified NAFNet: it softens cracks but may blur small painted details. The adapted Uncraq model aims to remove those unwanted marks while retaining textures and embroidery. The examples are the developer's demonstrations, not a blind evaluation conducted by an independent museum.

## What happens to an image in your browser?

<figure class="section-figure">
  <img src="/images/uncraq-browser-ai-painting-restoration-section-03.svg" alt="A local image file enters a browser tab, the browser downloads model weights, WebGPU or WebAssembly runs inference on the device, and the edited result stays in the browser." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix illustration of the project's stated local processing. A pasted remote URL is requested directly from its host.</figcaption>
</figure>

The Uncraq page accepts JPEG, PNG and WebP files and includes examples readers can explore. The site says the restoration itself happens on the user's computer through ONNX Runtime Web. Model weights are downloaded in 16-bit representation and processed using 32-bit arithmetic on WebGPU or WebAssembly.

[ONNX Runtime Web](https://onnxruntime.ai/docs/tutorials/web/) is software that enables compatible machine learning models to execute within a web application. WebGPU lets applications use available graphics hardware, while WebAssembly can execute compiled code in a browser with support for computation on the device.

For people handling a personal photograph, local processing can reduce the need to upload the image to a remote editing service. This is a statement about where the advertised restoration operation takes place, not a verified guarantee about every web request the site might make. If a reader pastes a remote image URL, the browser requests it from its host, as the site itself notes.

The practical experience will depend on browser compatibility, available memory and image size. Jurvix has reviewed the published description, not measured restoration speed or inspected every network request.

## How do you tell if the restoration went too far?

<figure class="section-figure">
  <img src="/images/uncraq-browser-ai-painting-restoration-section-04.svg" alt="Illustrated side-by-side of a fictional painting patch: original texture with dark crack lines, a selective digital repair retaining brush marks, and an excessive smoothing example that loses texture." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual comparison only. These drawings are not measured outputs from Uncraq or another model.</figcaption>
</figure>

The developer compares Uncraq with two OpenAI image models and notes that even the stronger alternative in those examples makes changes beyond crack removal. That observation does not establish that Uncraq is better at image editing generally. Its comparatively narrow goal is the reason it may be a better match for this particular operation.

There is also a test-set caveat. The developer used patterns drawn from the Mona Lisa and Girl with a Pearl Earring during development. He separately shows results on three previously unused paintings and judges two to be successful, while the third remains a challenge. That is a useful candid example of what can go wrong, not a statistically established two-thirds success rate.

For a practical comparison, keep an untouched copy of the original. Compare an identical crop before and after processing at the same scale. Look for reduced fractures, but also check whether small brushstrokes away from the damage survived. If the appearance of those unaffected marks changes noticeably, the reconstruction may be too aggressive.

A digital restoration is an estimate of an earlier appearance, not direct evidence of it. Historical damage can itself be informative, and tools like Uncraq do not replace conservation research. They offer another reversible way to explore how a painting might look without some visible cracks, especially when the original scan remains available for comparison.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Uncraq project and creator's demonstrations](https://omalled.com/projects/apps/uncraq/)
- [Mauritshuis conservation research on craquelure](https://www.mauritshuis.nl/en/our-collection/restoration-and-research/closer-to-vermeer-and-the-girl/girl-with-a-blog/craquelure-cracks-girl-with-a-pearl-earring-vermeer)
- [NAFNet official repository](https://github.com/megvii-research/NAFNet)
- [ONNX Runtime Web documentation](https://onnxruntime.ai/docs/tutorials/web/)
