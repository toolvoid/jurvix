---
title: "ChatGPT Sound: What You Can and Can't Make"
date: 2026-12-25T12:41:41+05:30
summary: "OpenAI sound in ChatGPT and Codex makes effects, ambience, instrumental music and speech on paid plans, but not songs."
category: tools
draft: false
image: /images/openai-sound-chatgpt-codex-cover-v2.webp
imageAlt: "Illustration of a glass chamber displaying a glowing audio waveform, with a microphone, speaker and symbols for voice, ambience and sound effects."
---

OpenAI has added sound generation to [ChatGPT](https://chatgpt.com/) and [Codex](https://openai.com/codex/). If you use a paid plan, you can now describe a sound in words and get new audio for your video, game or animation.

For someone editing a video, the most useful starting point is a sound cue with a clear beginning and end.

*Disclosure: Claude helped draft this article; OpenAI technology checked the official sources. No audio was generated or tested.*

## Where to describe the sound

A new [model built to turn text into audio](https://deploymentsafety.openai.com/sound) launched on December 23, 2026. You can describe how something should sound and when it should happen.

It can make:

- sound effects
- ambience (background sound, such as rain or a busy street)
- instrumental background music
- speech from a script

![Chart of what OpenAI sound generation supports and does not support](/images/openai-sound-chatgpt-codex-support.svg)

## Who can use ChatGPT sound generation?

It is [rolling out worldwide to all paid ChatGPT plans](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) on web and desktop. "Rolling out" means you may not see it at the same moment as others.

- **In ChatGPT:** use Work with higher reasoning. It does not work in Instant.
- **In Codex:** ask for sound as part of your project.
- **In the API:** not available. An [API](https://en.wikipedia.org/wiki/API) is how developers plug a service into their own apps.

Usage limits apply.

## What it cannot do

According to OpenAI's [help page](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex), these are not supported:

- standalone songs, singing or lyrics
- imitating a specific artist
- voice cloning (copying a real person's voice)
- editing audio you upload

Claims circulating about a blanket ban on every way to compose music in Codex have not been independently established. The official Sound documentation describes the capabilities and limits of this feature.

## One original sound, two ways to use it

<figure class="section-figure">
  <img src="/images/openai-sound-chatgpt-codex-explainer-v2.svg" alt="A silent diagram of the proposed timer alert shows a wooden tap, softer click and trailing silence, plus a recommendation to test the alert at low volume and with the visual/mute settings." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual original sound brief, not a waveform from actual generated audio or a recorded clip. - Jurvix illustration.</figcaption>
</figure>

Imagine a timer that needs a clear signal when a break ends. In ChatGPT, try this original brief.

> Make a short, dry wooden tap followed by a softer click. Leave a little silence at the end. No voice or music.

Listen once through a laptop speaker and again at low volume on a phone. If the click disappears, ask for a clearer gap before increasing the volume. That tests whether the two events are distinguishable.

In Codex, the job can include the surrounding application. Ask it to connect an approved sound file to the timer’s completion event, honour the mute setting and show the same notification visually. Check that pausing and resuming the timer produces only one alert.

These are suggested steps based on the documented tools. Jurvix hasn’t generated the clip or tested a timer. A developer planning a public sound service should check API availability separately from access inside the two products.

## The hidden watermark

> **What is a watermark here?** It is a hidden mark inside the audio that software can check, even though you cannot hear it.

OpenAI says every clip from this model carries a [digital watermark](https://deploymentsafety.openai.com/sound/sound.pdf#page=5) made with Google DeepMind's [SynthID](https://deepmind.google/models/synthid/). It can be harder to detect in very short clips or when mixed with other sounds. You can check a file with OpenAI's [verification tool](https://openai.com/research/verify/).

Keep the prompt and the final export together so a client can trace which sound you generated and which you recorded.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [OpenAI: Sound System Card, December 23, 2026](https://deploymentsafety.openai.com/sound)
- [OpenAI Help: Generating sound in ChatGPT and Codex](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex)
- [OpenAI Help: ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
