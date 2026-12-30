---
title: "MiniCPM-o 5.5: The Open AI Model That Can Watch, Listen and Act at Once"
date: "2026-12-30T07:33:09+05:30"
summary: "OpenBMB released the 35B mixture-of-experts model's weights on December 29. Its simultaneous perception, speech and tool use could change how live assistants are built."
category: "models"
tags: ["MiniCPM","Multimodal AI","AI agents","Local AI","Open weights"]
draft: false
image: "/images/minicpm-o-5-5-open-weights-cover.webp"
imageAlt: "A tablet camera watching an active workstation while multiple channels of sound, video and tool activity run in parallel."
source: "https://github.com/OpenBMB/MiniCPM-o"
sourceName: "OpenBMB"
---

A typical voice assistant sounds interactive until the conversation changes direction. Ask it to check something, interrupt it halfway through an answer, or move an object in front of the camera while it is busy, and the familiar exchange of turns becomes a bottleneck. OpenBMB is trying to remove that bottleneck with MiniCPM-o 5.5, whose model weights and deployment resources became publicly available on December 29.

The [official repository](https://github.com/OpenBMB/MiniCPM-o) records an earlier API launch on December 23. The weight release, under Apache 2.0 according to the [model card](https://huggingface.co/openbmb/MiniCPM-o-5_5), is the important new development: researchers can examine and deploy a model designed for ongoing interaction instead of being limited to its hosted API.

## What happens when the model stops waiting for its turn?

The conventional assistant workflow separates listening, reasoning, acting and speaking. It waits for an apparent end to the input, performs whatever work it needs to do, and delivers a response. Connecting the individual services to handle interruptions is possible, but it introduces synchronization work.

MiniCPM-o 5.5 approaches this as one coordinated process. Its OmniAgent-Flow architecture allocates moments on a shared timeline to incoming audio and images, internal reasoning, generated speech and requests to external tools. The model can process new inputs before a previous tool finishes.

Consider a student repairing a computer with a live camera feed. They ask the assistant where a disconnected cable belongs. While a document search runs, the student rotates the case and clarifies that a different connector is at issue. A system that retains the ongoing perceptual context can revise its advice before the search returns. The example is an intended application, not a demonstrated result from Jurvix.

<figure class="section-figure">
  <img src="/images/minicpm-o-5-5-open-weights-section-01.svg" alt="Four parallel timeline lanes: changing camera and microphone input, reasoning, speech and a tool request, with an interruption midway." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative full-duplex interaction: external work continues while a new user instruction is received. - Jurvix illustration.</figcaption>
</figure>

It is an especially useful design for situations where silence is a deliberate response. A model should not narrate every movement or launch a tool simply because it receives another video frame. OpenBMB describes a configurable interaction layer called DuFlex, intended to let developers control when the model speaks, observes or requests an action.

## Three billion active parameters are not three billion stored weights

This is a 35-billion-parameter mixture-of-experts (MoE) model, with approximately three billion parameters active for an input token. Most expert weights therefore do not participate in each token's calculation. Experts still need to be available when they are selected, so this should not be confused with a dense 3B model's download size.

OpenBMB publishes a [GGUF edition](https://huggingface.co/openbmb/MiniCPM-o-5_5-gguf) alongside BF16, GPTQ, AWQ and INT4 variants. Format choice and the inference engine matter. The repository points to llama.cpp-omni for on-device use; an ordinary text-model runner may not expose all the live speech and tool functionality.

The developers describe an M4 iPad setup in which expert scheduling and other memory optimizations reduce memory use from 42.4 GiB to 7.58 GiB. Their 95th-percentile frame-level decision delay falls from 2.28 to 0.88 seconds. Those are measurements of their specific optimized configuration, not general hardware requirements or independent results.

<figure class="section-figure">
  <img src="/images/minicpm-o-5-5-open-weights-section-02.svg" alt="Developer-reported memory falls from 42.4 to 7.58 GiB and 95th percentile frame decision delay falls from 2.28 to 0.88 seconds." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The authors' optimized configuration saves about 82% memory and about 61% decision latency relative to its own baseline. - Jurvix illustration.</figcaption>
</figure>

A laptop with 12 GB of shared system memory has to accommodate an operating system, video processing, audio, and a runtime as well as the model. A nominal model-memory figure cannot establish that a particular laptop will sustain live interaction without swapping or lag.

## How useful are the reported benchmark gains?

The published evaluation includes Omni-StreamingEval, Full-Duplex-Bench v1.5 and Full-Duplex-Bench v3. MiniCPM-o 5.5 reports scores of 76.6, 86.4 and 60.0, respectively. In the v3 comparison, Gemini 4 Live scores 59.0. That one-point difference is far less dramatic than the improvement over some other baselines. Nor does it establish superiority on coding, general reasoning or all forms of speech interaction.

For a practical evaluation, test the specific work the assistant needs to do. Change a packaging label while it is reading the previous one, interrupt with a correction, and measure how often it acknowledges the correction rather than finishing an obsolete action. Track the time until the correct response, not just first-token speed. Include background noise and a change in language if those occur in the intended setting.

## More capable interaction needs narrower permissions

An assistant that keeps perceiving while acting introduces a separate engineering concern. A change in intent, or text that appears unexpectedly on a screen, must not automatically authorize a consequential tool call. Developers should separate the live interpretation layer from the authorization layer, record what was approved and make cancellation of pending actions reliable. Local deployment helps control where data is processed, but does not automatically guarantee privacy if external tools or services are enabled.

The release is worth following because it makes the interruption problem an explicit part of model design. Whether a self-hosted assistant is actually preferable to a hosted one depends on hardware, application controls, reliability and integration effort, not the model card alone.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [OpenBMB's release history and architecture notes](https://github.com/OpenBMB/MiniCPM-o)
- [MiniCPM-o 5.5 release documentation](https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5_en.md)
- [BF16 model card and license](https://huggingface.co/openbmb/MiniCPM-o-5_5)
- [GGUF model card and deployment guidance](https://huggingface.co/openbmb/MiniCPM-o-5_5-gguf)
