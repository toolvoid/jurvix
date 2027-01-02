---
title: "DINO.mp4 Runs a Tiny Vision Model Inside a Video Decoder"
date: "2027-01-02T09:16:00+05:30"
summary: "DINO.mp4 compiles a compact neural network into H.264 video instructions so standard FFmpeg can perform segmentation, depth estimation and tracking."
category: "research"
tags: ["Computer vision","DINO.mp4","H.264","FFmpeg","Model compression","Edge AI"]
draft: false
image: "/images/dino-mp4-h264-vision-model-cover.webp"
imageAlt: "An editorial illustration of a video film strip carrying image tiles through a compact neural network."
source: "https://github.com/dimentary/dino-mp4"
sourceName: "DINO.mp4 project repository"
---

An MP4 file usually stores moving pictures. But a small computer vision experiment called **DINO.mp4** turns part of the same video format into a calculation engine. It can extract image features, predict scene regions and relative depth, and follow an object using an ordinary installation of FFmpeg. The [project repository](https://github.com/dimentary/dino-mp4), discovered in the January 2 news scan, includes the compiled program and examples for reproduction.

The surprising part is not simply that a video contains model weights. The decoder performs the arithmetic of a neural network while reconstructing its specially arranged frames. It is a demonstration of unconventional computation, not a claim that normal MP4 recordings contain artificial intelligence.

## How video compression becomes a neural network

<figure class="section-figure">
  <img src="/images/dino-mp4-h264-vision-model-section-01.svg" alt="Two blocks of earlier pictures feed weighted arithmetic and a clipping operation, producing a new picture block that can be reused." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>H.264 weighted prediction can be composed into a sequence of small calculations. The diagram is conceptual, not an extracted model frame. - Jurvix illustration.</figcaption>
</figure>

H.264 is a standard for compressing video. Among its useful tricks, a decoder can reconstruct parts of a frame by borrowing information from other frames, reducing how much new image data must be sent. Such operations usually help reproduce the picture a camera recorded.

DINO.mp4 deliberately repurposes that mechanism. The [codec explanation](https://github.com/dimentary/dino-mp4/blob/main/docs/codec.md) describes how weighted prediction combines bytes from two reference blocks. The result is bounded between zero and 255. With a suitable choice of weights, the same operation can implement a simple calculation such as subtracting one pixel value from another and discarding negative results.

Link many of these operations together and they serve as building blocks for a network. The developer trained a small convolutional model separately, using a larger DINOv3 model as a teacher. This is called distillation: a compact model learns numerical representations produced by a bigger one. It contains 645,920 parameter positions, of which 198,944 are nonzero, and its quantized calculations are compiled into video instructions. Quantization simplifies numerical precision, a particularly important constraint here because decoded samples use bounded integer values.

This is not a copy of the full DINOv3 model, nor does FFmpeg automatically gain the ability to run arbitrary AI software.

## A still image can produce several different maps

<figure class="section-figure">
  <img src="/images/dino-mp4-h264-vision-model-section-02.svg" alt="An illustrative landscape image is transformed into a colored region map, a near-far depth map and compact feature values." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Different predictions from the same image answer different questions. None of these example maps is an actual DINO.mp4 output. - Jurvix illustration.</figcaption>
</figure>

The photo pipeline crops and resizes inputs to 224 by 112 pixels. Python handles the input preparation, launches the decoder and reads selected values from its output. It also converts numerical predictions into human-readable preview images. The network itself and the photo prediction heads execute inside FFmpeg.

Three possible outputs illustrate why the distinction matters:

- A feature map describes patterns in the picture as numbers that another program can use.
- Semantic segmentation assigns regions to a limited vocabulary of scene classes, instead of returning a single label for the entire photograph.
- Relative depth indicates which areas appear nearer than others. It does not measure their actual distance in metres.

DINO.mp4 takes advantage of a video storage arrangement that has four brightness samples for every pair of colour-difference samples within a small tile. Instead of treating those six positions as parts of one picture, the photo computation uses them for six separate inputs. The colour information for each input is stored in its own tiles, so it is not lost by that arrangement.

This batching technique explains why the reported speed is measured across groups of six images rather than as the time required for one live frame.

## The tracker learns from the first frame, not from every video

<figure class="section-figure">
  <img src="/images/dino-mp4-h264-vision-model-section-03.svg" alt="An annotated first frame feeds four classifier update steps; 32 learned weights are reused by a sequence of later tracking frames." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The frozen visual backbone and a small adjustable classifier perform different jobs. The tracker learns a target from the supplied outline. - Jurvix illustration.</figcaption>
</figure>

For the video demonstration, the user marks a subject with an outline on the first frame. The decoder fits a small classifier containing 32 weights from that annotation, using four successive update steps. It keeps the learned values inside reference pictures and uses them as the video progresses.

That lets the experiment follow a subject even though its appearance changes. The rest of the model is already trained. Python does not feed the updated classifier values back into the decoder; the [implementation notes](https://github.com/dimentary/dino-mp4/blob/main/docs/codec.md) explain how the frames themselves retain them.

Consider the cost of this trick. The author's 160-frame wolf example uses 259,441 coded pictures. Dividing 259,441 by 160 gives about 1,622 decoded pictures per input frame. These extra pictures are mostly calculation steps, not extra seconds of ordinary footage. The raw computation video can flash rapidly, so the developer explicitly warns against playing it. Use the generated preview instead, and do not re-encode the computational bitstream as a normal movie.

## What the speed numbers say about practical use

<figure class="section-figure">
  <img src="/images/dino-mp4-h264-vision-model-section-04.svg" alt="Author-reported feature extraction at 9.91 and scene labels at 7.73 images per second on Apple M4 Pro, with frozen representation scores of 55.9, 56.4 and 73.1 percent." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The left panel measures throughput for different requested outputs; the right measures transfer quality with separate linear classifiers. These are different experiments. - Jurvix illustration.</figcaption>
</figure>

The [results documentation](https://github.com/dimentary/dino-mp4/blob/main/docs/results.md) reports 9.91 images per second for features and 7.73 for scene labels on an Apple M4 Pro CPU, using FFmpeg 8.0 with eight threads and six-image batches. Outdoor relative depth ran at 5.33 images per second. Requesting features and all five photo heads together reduced throughput to 4.28. These include packing already-loaded images, decoding and extracting results, but not reading source files, compiling the model or saving previews.

The author's separate comparison uses frozen features and simple linear classifiers trained on the same 470 Stanford Background images. For 870 outdoor ADE20K images, the student scored 55.9% eight-class mean Intersection over Union (mIoU), compared with 56.4% for half-width MobileNetV1 and 73.1% for DINOv3 Small, using their selected input sizes. mIoU measures how much predicted regions overlap the known answers on average. These diagnostic classifiers ran outside the video decoder; the figures are not a direct evaluation of the compiled segmentation head.

The developer describes these evaluations as exploratory, and the model can lose fine details, mix up scene classes or drift when an object is hidden. It is not proof of GPU-free real-time AI on every computer. Still, it demonstrates a fascinating principle: a computation may be expressed using a system designed for an entirely different purpose.

## Sources

- [DINO.mp4 repository and reproduction guidance](https://github.com/dimentary/dino-mp4)
- [How the decoder calculations work](https://github.com/dimentary/dino-mp4/blob/main/docs/codec.md)
- [Evaluation methods, scores and limitations](https://github.com/dimentary/dino-mp4/blob/main/docs/results.md)
