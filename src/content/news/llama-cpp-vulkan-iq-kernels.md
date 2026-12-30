---
title: "llama.cpp Vulkan Update: Faster Local AI for Some Compressed Models"
date: "2026-12-30T07:33:03+05:30"
summary: "New integer-dot-product kernels in pre-release b13729 produced 21–25% faster token generation in three RTX 3090 tests, though the merged change deliberately treats AMD hardware differently."
category: "tools"
tags: ["llama.cpp","Vulkan","Local AI","Quantization","GPU inference","GGUF"]
draft: false
image: "/images/llama-cpp-vulkan-iq-kernels-cover.webp"
imageAlt: "A graphics processor with compressed numerical blocks flowing into illuminated computation lanes."
source: "https://github.com/ggml-org/llama.cpp/releases/tag/b13729"
sourceName: "llama.cpp pre-release and contributor benchmarks"
---

A local AI model can fit inside a graphics card's memory and still respond frustratingly slowly. Quantization, which packs model weights into lower-precision formats, is one way to reduce memory pressure. The calculation method used to process those packed weights matters just as much.

The [llama.cpp b13729 pre-release](https://github.com/ggml-org/llama.cpp/releases/tag/b13729), published December 27, incorporates Vulkan compute improvements for six low-bit weight formats. In the contributor's tests, selected two-bit-class models generated text more than 20% faster on an NVIDIA RTX 3090. The change is especially interesting because it does not deliver the same improvement on every architecture.

Vulkan is one of llama.cpp's hardware backends. Instead of requiring a specific GPU vendor's computing stack, it uses a common graphics and compute API. How well it runs still depends on the GPU, driver, model and operation involved.

## Why small model files can still be slow

When a model predicts the next token, it repeatedly transforms an intermediate vector using learned weights. For one token at a time, much of that work resembles matrix-by-vector multiplication. In a compressed model, the stored values have to be unpacked or otherwise processed in a suitable numerical format before the arithmetic can produce the next set of activations.

The [merged pull request](https://github.com/ggml-org/llama.cpp/pull/34121) introduces integer-dot-product shaders for IQ2_XXS, IQ2_XS, IQ2_S, IQ3_XXS, IQ3_S and IQ4_NL, which previously used a floating-point dequantization route for these generation operations. The new implementation prepares groups of weights as signed eight-bit values so supported GPUs can use integer arithmetic.

<figure class="section-figure">
  <img src="/images/llama-cpp-vulkan-iq-kernels-section-01.svg" alt="Two calculation routes for compressed weights: unpacking into floating point followed by multiplication, or preparing signed integer values for integer dot products." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Changing the computation route avoids some work in favorable cases. The stored model weights do not need to change. - Jurvix illustration.</figcaption>
</figure>

This is an engine optimization, not a new model or a new quantization scheme. Existing compatible model files can benefit when the runtime selects the new kernels. Reducing the execution time of a calculation also does not change the amount of factual information a checkpoint encodes. Actual output quality and numerical behavior still deserve checks.

## Decode speed improves while prompt processing stays almost flat

The contributor ran repeated llama-bench tests using Qwen3.8-27B variants on an RTX 3090. The comparison included a 512-token input processing benchmark and a 128-token generation benchmark.

Generation for UD-IQ2_XXS rose from 41.47 to 50.35 tokens per second. UD-IQ2_XS moved from 39.42 to 47.97, while UD-IQ2_S changed from 38.54 to 47.98, increases of 21.4%, 21.7% and 24.5%. Prompt-processing results stayed within roughly one percent of the earlier build in these three measurements.

<figure class="section-figure">
  <img src="/images/llama-cpp-vulkan-iq-kernels-section-02.svg" alt="RTX 3090 generation speed before and after the change: IQ2_XXS 41.47 to 50.35, IQ2_XS 39.42 to 47.97 and IQ2_S 38.54 to 47.98 tokens per second." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Contributor-reported Qwen3.8-27B benchmarks, not independent Jurvix measurements. All figures are tokens per second for a 128-token generation. - Jurvix illustration.</figcaption>
</figure>

An illustrative calculation shows why the distinction matters. A 400-token answer at 41.47 tokens per second takes approximately 9.6 seconds to generate, ignoring prompt processing or other delays. At 50.35 tokens per second that falls to about 7.9 seconds. A developer sending a long document for summarization, however, could spend substantial time before generation even begins. The unchanged prompt processing figures mean the whole request will not necessarily finish 21% faster.

The reported benchmarks and validation tests are valuable evidence for the measured environment. They do not establish equivalent gains on all GGUF quantization variants or every laptop.

## Why AMD and Intel users should benchmark their own hardware

The same pull request documents an AMD RX 6800 XT regression during the development of the new path. That led to a revision in the final version: for single-token IQ2 and IQ3 operations on AMD, the runtime retains the previous route. Batched calculations can still use the integer method, and IQ4_NL has separate selection logic. The author also discusses different behavior depending on matrix dimensions on NVIDIA cards.

This is a practical lesson for local inference. A faster isolated operation is not automatically a faster model. Memory access, tensor dimensions and the sequence in which operations run can outweigh the theoretical advantage of a particular calculation. Intel integrated graphics users should likewise avoid extrapolating the dedicated RTX 3090 numbers to their own devices.

Anyone comparing the release against an earlier build should use identical model files, GPU offload, context configuration and batch sizes. Measure input and output speeds separately and record memory usage. Repeating the test with the same workload reduces the chance of mistaking ordinary variation for a genuine improvement. The project's [release page](https://github.com/ggml-org/llama.cpp/releases) supplies builds for testing; b13729 itself is explicitly a pre-release.

This is a useful improvement for some deeply compressed local AI configurations. It also demonstrates why backend-aware measurement is more informative than simply choosing the smallest GGUF file.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [llama.cpp build b13729 release](https://github.com/ggml-org/llama.cpp/releases/tag/b13729)
- [Merged Vulkan pull request, benchmark data and hardware discussion](https://github.com/ggml-org/llama.cpp/pull/34121)
