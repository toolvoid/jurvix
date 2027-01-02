---
title: "Hermes Agent 1.1.3 Adds Ready-Made Agents and Local Dictation"
date: "2027-01-02T09:16:00+05:30"
summary: "Nous Research's January 1 Hermes Agent update offers a 13-agent marketplace, on-device TinyASR speech recognition and simpler recurring routines."
category: "tools"
tags: ["Hermes Agent","Nous Research","AI assistants","Offline speech recognition","TinyASR","AI agents"]
draft: false
image: "/images/hermes-agent-1-1-3-offline-speech-agents-cover.webp"
imageAlt: "An editorial illustration of a desktop workspace with specialist agent roles and a locally processed microphone waveform."
source: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.3"
sourceName: "Nous Research Hermes Agent v1.1.3 release notes"
---

A study coach, an inbox helper and a game studio can now be separate AI assistants inside Hermes Agent, instead of different instructions squeezed into the same conversation. Nous Research's [January 1 stable release of Hermes Agent 1.1.3](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.3) adds a marketplace with 13 ready-made agents and changes the default method of transcribing voice messages to a smaller engine running on your own computer.

For users interested in running more of their AI workflow locally, the important distinction is what gets downloaded, what receives access to private accounts, and which parts still require a remote model.

## One toolbox can contain several separate agents

<figure class="section-figure">
  <img src="/images/hermes-agent-1-1-3-offline-speech-agents-section-01.svg" alt="A catalog of thirteen specialist agents leads to three separately configured examples: a study coach, an inbox helper and a game studio." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Adding an agent creates a new profile with its own configuration and conversations. This is an illustration of the arrangement, not the Hermes application interface. - Jurvix illustration.</figcaption>
</figure>

The new Agents tab sits in the marketplace beside plugins and skills. A plugin extends what software can do, while a skill supplies guidance for a specific task. An agent combines configuration and instructions for a particular role.

The [marketplace implementation](https://github.com/NousResearch/hermes-agent/pull/178486) explains that the initial collection includes nine official agents and four community agents. Installing one creates an ordinary Hermes profile, a separate copy of its configuration. It does not automatically become a fully independent service running in the background.

For example, someone could add a study assistant that focuses on difficult exam concepts, while another agent organizes a personal project. Both can use a model already configured in Hermes. Their chats remain separate, so the two roles do not need to share all conversation history.

The marketplace page lists tools, routines and setup requirements. Some agents need connectors before they can use their intended features. A connector is a bridge to another app, such as an email service or calendar. Adding an inbox agent does not by itself grant access to your private email.

This gives the collection more potential than a library of copied prompts, but it also puts a responsibility on users to check what they enable.

## Speech recognition moves to the computer by default

<figure class="section-figure">
  <img src="/images/hermes-agent-1-1-3-offline-speech-agents-section-02.svg" alt="A waveform enters a local language detector, selects an approximately 35 MB language model, and produces editable text on the device." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>TinyASR processes supported speech locally after acquiring the needed language model. The resulting text is a separate input to the assistant. - Jurvix illustration.</figcaption>
</figure>

Voice input involves at least two distinct tasks: recognizing what a person said, then using a language model to answer or act on those words. Hermes now defaults to TinyASR for the transcription stage. This engine recognizes 75 languages and downloads the required group of model files when needed. The release notes describe these language downloads as approximately 35 MB.

The [TinyASR implementation](https://github.com/NousResearch/hermes-agent/pull/180057) reports about 40 MB for an initial download including the engine, compared with 237 MB for the old default Whisper base setup. The difference is approximately 197 MB, or an 83% reduction in initial download size. Additional language models still require storage; this is not the size of the full multilingual collection or of the Hermes application itself.

The same developer's small one-CPU-core benchmark reports processing an 11-second clip in 0.24 seconds instead of 2.2 seconds. English recognition error fell from 10.2% to 5.2% on the chosen samples. But for the tested meeting recordings TinyASR's error rate was 17.4%, versus 16.0% for Whisper base. These are developer-reported measurements, not a Jurvix performance test or a promise that every laptop or language will show a similar improvement.

A machine may recognize your spoken words without sending their original audio to a hosted speech service. That does not mean the resulting transcript, or the reply, necessarily remains offline: those depend on your configured model and tools.

## What happens to existing settings, keys and schedules

<figure class="section-figure">
  <img src="/images/hermes-agent-1-1-3-offline-speech-agents-section-03.svg" alt="Three branches show copied agent permissions: model key copy requires choice; outside tools start off; imported routines start paused." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Installing a profile and enabling access or scheduled work are separate operations, according to the marketplace implementation. - Jurvix illustration.</figcaption>
</figure>

Hermes 1.1.3 is designed to leave credentials in their original locations unless the user chooses to copy the selected model's key into the new profile. Incoming routines (timed or recurring tasks) start paused. External tools provided by a marketplace agent start disabled, and updates offer a description of changes before application.

The speech update contains its own migration rules. People who selected another supported provider or a different Whisper model keep their settings. The [migration details](https://github.com/NousResearch/hermes-agent/pull/181372) reveal an exception: earlier Hermes versions could set the default Nous cloud speech route using whisper-1 without the user's involvement. The settings cannot always distinguish that automatic choice from someone deliberately choosing the same default. Eligible users on that route are migrated once; they are notified and can return to Nous.

Unsupported languages and systems where TinyASR cannot run may still use another engine. Short recordings present a particular challenge for language detection. The earlier TinyASR implementation describes how clips containing only a few words are classified from a smaller language set and notes that users can specify their intended language.

A safer approach for anyone adding a new profile is to inspect which service it uses, where its credentials are stored and whether its imported routines stay off until they have been reviewed.

## Turning instructions into recurring work

<figure class="section-figure">
  <img src="/images/hermes-agent-1-1-3-offline-speech-agents-section-04.svg" alt="An example instruction for a weekly task becomes a proposed routine with its schedule and an approval step before activation." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A natural-language request becomes a proposed routine rather than an automatically activated outside task. This example is conceptual. - Jurvix illustration.</figcaption>
</figure>

The release also offers a simpler way to create recurring work with a written instruction. Instead of filling out a schedule form first, a user can describe the desired task. According to the [routine feature implementation](https://github.com/NousResearch/hermes-agent/pull/180614), Hermes displays a proposal for review before the user authorizes it.

An imaginary example would be a weekly note reminding someone to review their unfinished project every Friday afternoon. The proposal needs to identify the intended schedule and destination. The underlying routine form remains available if the model misunderstands the text.

The stable version ships for Windows, macOS and Linux desktops, as well as the command line, Docker and Hermes Cloud. It consolidates work undertaken after v1.1.2; Nous Research says it includes 1,691 merged pull requests, though fuller curated release notes will arrive with v1.2.0.

It is worth reading the release caveats before updating a working setup. The release page reports waivers for seven Linux desktop end-to-end test partitions and one Python end-to-end test partition. It also describes a temporary issue when the same chat is open in two windows: a message or reply can briefly appear out of order or twice. The project says this corrects itself and is addressed in the next release.

The update makes Hermes more approachable, especially when users want to separate several assistant roles and use speech without paying for each transcription. Whether its agents can reliably execute recurring work still depends on the model, access permissions and how carefully those routines are configured.

## Sources

- [Hermes Agent v1.1.3 release notes](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.3)
- [Agent marketplace implementation](https://github.com/NousResearch/hermes-agent/pull/178486)
- [TinyASR implementation and benchmarks](https://github.com/NousResearch/hermes-agent/pull/180057)
- [Speech-provider migration rules](https://github.com/NousResearch/hermes-agent/pull/181372)
- [Routine creation implementation](https://github.com/NousResearch/hermes-agent/pull/180614)
