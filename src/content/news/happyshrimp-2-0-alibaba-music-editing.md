---
title: "HappyShrimp 2.0 adds music editing in Alibaba Cloud"
date: 2026-12-26T22:00:00+05:30
summary: "Alibaba Cloud lists HappyShrimp 2.0 in Beijing. Here’s how reference clips work, what files the model accepts and what to check before uploading."
category: models
image: /images/happyshrimp-2-0-alibaba-music-editing-cover-v2.webp
imageAlt: "A reference waveform is transformed into a revised waveform in an illustrated music workspace."
draft: false
---

Alibaba Cloud added HappyShrimp 2.0 to its [Beijing region model list](https://help.aliyun.com/en/model-studio/newly-released-models) on December 25, 2026. You can describe a new piece of music, give the system examples or ask it to edit a recording.

*Cover: AI-generated editorial illustration by Jurvix.*

Which option you choose affects what you need to upload. For a student film with original music, it’s worth deciding how much of the existing work you want to keep.

## Choosing between a prompt and a recording

If you’re starting from scratch, describe the scene in words. For example, you could ask for a quiet instrumental opening with room for dialogue and a brighter section after the speaker leaves.

If your band owns a rehearsal recording, a reference clip can help communicate a mood that’s difficult to put into words. The [official guide](https://help.aliyun.com/en/model-studio/happyshrimp-guide) allows up to three clips for reference-based creation or editing. You can tell the system which aspect of each clip matters to you.

Editing makes sense when you have a piece and want to revise part of it. Keep the original file so you can compare what happened outside the section you wanted to change.

![Choose a starting point. New piece: describe it. Reference: supply examples. Edit: specify the change](/images/happyshrimp-2-0-alibaba-music-editing-guide.svg)

*Diagram by Jurvix. Alibaba Cloud release log.*

## What files can you supply?

Alibaba accepts MP3 or WAV reference clips lasting ten seconds to ten minutes each. Its documentation specifies 320 KB to 25 MB per file. Check each source recording before starting a job.

The guide lists stereo output at 44.1 kHz, meaning each of the two audio channels has 44,100 samples per second. You can get MP3 or WAV output. The format won’t tell you how the track fits the scene. Listen closely to the transition where the dialogue begins.

## Can you use it from India?

<figure class="section-figure">
  <img src="/images/happyshrimp-2-0-alibaba-music-editing-explainer-v2.svg" alt="Two schematic waveforms of a 30-second original instrumental cue mark a requested edit and the dialogue start, with unchanged areas retained for comparison." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A visual checklist from the article for comparing an owned source recording with an edited version, not an actual audio result. - Jurvix illustration.</figcaption>
</figure>

Alibaba lists China’s Beijing region for this service. The guide requires access and an API key there. A key lets software identify your account when it sends a request. This listing alone doesn’t establish that an Indian account can activate the service or use a nearby server.

Before you send a recording, check that you control both the composition and the recording and have permission from everyone involved. An original instrumental piece avoids the extra question of who can authorise use of a singer’s voice.

For a 30-second film cue, keep two copies of the timeline. Mark the exact second the dialogue begins. Compare the original and edited versions at the same playback volume and listen for changes outside the requested section. That catches a track that sounds fine on its own but covers the first word of a scene.

## Sources

- [Alibaba Cloud release log](https://help.aliyun.com/en/model-studio/newly-released-models)
- [Official music generation and file requirements](https://help.aliyun.com/en/model-studio/happyshrimp-guide)
- [Model Studio API key setup](https://help.aliyun.com/en/model-studio/get-api-key)
