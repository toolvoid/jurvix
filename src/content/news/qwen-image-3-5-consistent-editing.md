---
title: "Qwen-Image-3.5: Alibaba's New AI Model Aims to Keep Images Consistent Through Repeated Edits"
date: "2026-12-30T21:09:41+05:30"
summary: "Qwen's December 30 launch combines generation, ten-image references, native transparency and repeated edits. The most interesting claim is preserving an image through more than 100 revisions."
category: "models"
tags: ["Qwen","Image Generation","Image Editing","Generative AI","Alibaba Cloud"]
draft: false
image: "/images/qwen-image-3-5-consistent-editing-cover.webp"
imageAlt: "A designer compares multiple edits of the same red camera, including a transparent cutout, on a studio display."
source: "https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
sourceName: "Alibaba Cloud Model Studio"
---

A generated image can look perfect on its first attempt, then lose the very detail a designer wanted to retain on the second. Change a jacket's color and its zipper shifts. Move a product into a different background and the logo changes. Try five refinements and its original identity can disappear. Alibaba's Qwen team is addressing that problem with **Qwen-Image-3.5**, announced on December 30 and listed in the [official Model Studio release notes](https://www.alibabacloud.com/help/en/model-studio/newly-released-models).

The new model unifies generation from text, editing from images, and repeated revisions. Alibaba claims that its new approach can retain pixel-level consistency over more than 100 editing rounds. That is a vendor claim, not an independent finding that every image survives 100 arbitrary edits unchanged. Still, it identifies a relevant challenge: dependable editing, rather than just another attractive first-generation result.

## How an image edit becomes a repeatable workflow

The release accepts as many as ten reference images at once. Instead of squeezing the desired subject, visual identity, layout, colors and setting into one long prompt, creators can provide separate assets covering those requirements. The model also supports selecting regions, drawing masks and adding brush annotations to indicate where changes belong.

Imagine an online seller preparing a launch campaign. A reference photograph defines the product, a second asset gives the desired palette, and a third provides a layout reference. The seller first creates a promotional image, then asks for a seasonal background, adjusts a headline, and finally removes the background for use in a storefront. The most important test is whether the product retains the same identity and shape throughout those operations. This is an illustrative scenario, not a Jurvix product test.

<figure class="section-figure">
  <img src="/images/qwen-image-3-5-consistent-editing-section-01.svg" alt="Four kinds of possible reference input, a targeted-edit model and a sequence of three bottle images retaining product shape while their background changes." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Qwen-Image-3.5 is designed to accept multiple references and targeted changes; the example shown is a conceptual workflow, not an output from the model. - Jurvix illustration.</figcaption>
</figure>

For production work, retain the first accepted image as a permanent reference. Run the same edits in different orders, and check unedited areas against the original. A visual difference map can spot pixels changed outside an intended mask. Even if an image passes that test, a designer should verify product proportions, lettering and identity separately: small incorrect pixels can make a large commercial difference.

## Why transparency and multilingual text matter

Qwen-Image-3.5 also supports four-channel RGBA output. Alongside red, green and blue, the alpha channel controls the opacity of each pixel. That matters because generating an object on white and then removing its background is different from generating genuinely transparent pixels. A cut-out accessory for a game, a sticker or a product logo can be placed over another image without first extracting the subject.

<figure class="section-figure">
  <img src="/images/qwen-image-3-5-consistent-editing-section-02.svg" alt="An RGB image with an opaque background beside a conceptual RGBA image on a checkerboard and composite on a colored banner." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Native alpha output makes assets compositable without a separate background-removal pass; edge quality still needs checking. - Jurvix illustration.</figcaption>
</figure>

A practical quality check is to place the asset over both black and white backgrounds. Thin outlines, hair and semitransparent shadows reveal halos and other artifacts that may be hidden against the original preview. Check whether the downloaded format actually preserves the alpha channel rather than just displaying a checkerboard.

Alibaba also describes text rendering across dozens of languages. For an Indian campaign that could make it easier to produce multilingual layouts, but the release notes do not establish error-free Hindi, Punjabi or every requested script. Local-language reviewers should check exact spelling, letter joining and legibility before an image becomes an advertisement. Information with contractual or safety consequences should remain editable text rather than unverified lettering embedded in a generated image.

## The price of an iterative editing session

The [English pricing documentation](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/model-pricing) lists different deployment scopes. At its International rate, an input image costs $0.008, while successful output images cost $0.012 at 1K or $0.024 at 2K. The Global rate is listed separately and differs. Many requests reuse earlier outputs as new inputs, so counting only the final generated image understates the cost of a workflow.

<figure class="section-figure">
  <img src="/images/qwen-image-3-5-consistent-editing-section-03.svg" alt="Illustrative International pricing: one input and one output costs 2 cents at 1K and 3.2 cents at 2K; ten such requests cost 20 and 32 cents respectively." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Calculated costs from Alibaba Cloud's listed International prices, assuming one input and one successful output per request; excludes discounts and taxes. - Jurvix illustration.</figcaption>
</figure>

A ten-step, one-input and one-output editing session would therefore cost $0.20 at 1K or $0.32 at 2K at those rates. Sending additional reference images increases the input charge. The pricing page also describes a limited Singapore free quota of ten images across input and output, not an unlimited trial. Actual costs depend on region, usage and billing terms.

These features are available through the announced service; the launch documentation does not establish a downloadable open-weight checkpoint. The decisive comparison for a designer is the cost and time to reach an approved, consistent asset, not the price of one impressive sample. A model that needs fewer manual corrections might win even against a cheaper single-image generator.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [official Model Studio release notes](https://www.alibabacloud.com/help/en/model-studio/newly-released-models)
- [English pricing documentation](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/model-pricing)
- [official Qwen announcement](https://www.youtube.com/watch?v=7kE-64gBz9A)
