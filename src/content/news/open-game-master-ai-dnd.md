---
title: "Open Game Master Lets AI Run D&D Campaigns While the App Handles the Rules"
date: "2027-01-01T11:32:16+05:30"
summary: "An MIT-licensed virtual tabletop supports solo and multiplayer fifth-edition roleplaying with local AI, cloud APIs or supported command-line agents."
category: "tools"
tags: ["AI gaming","Dungeons & Dragons","Local AI","Open source","Roleplaying games"]
draft: false
image: "/images/open-game-master-ai-dnd-cover.webp"
imageAlt: "Fantasy tabletop dungeon tiles, dice, miniature adventurers and a laptop."
source: "https://opengamemaster.com/"
sourceName: "Open Game Master official site"
---

A fantasy adventure needs a narrator, but it also needs someone to remember whose turn it is, calculate dice rolls and keep the party's health correct. Language models can improvise a captivating scene and still lose track of whether a character has already used a spell. Open Game Master addresses those two jobs differently.

The [free and open-source project](https://opengamemaster.com/) is a virtual tabletop built for solo or multiplayer D&D 5e-style campaigns. It supports a human Game Master as well as AI narrators. Rather than trust the model to maintain numerical game state inside a conversation, the application provides its own rules implementation and lets the storyteller work within it. At the time of writing, the project's site lists version 0.39.1 for the Windows client and 0.48.1 for the optional server application.

## Let the model invent the adventure, not the dice result

<figure class="section-figure">
  <img src="/images/open-game-master-ai-dnd-section-01.svg" alt="A fictional turn shows a player describing an action, an AI narrator requesting a roll, the separate rules engine checking and resolving it, and the narrator describing the recorded outcome." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix conceptual diagram of the turn flow. The fictional example is not an actual session transcript.</figcaption>
</figure>

Imagine that a player attempts to climb a crumbling wall in a dungeon. The AI Game Master can decide that a check is appropriate and describe what the player finds. The game application, however, handles the mechanics of the roll and changes the relevant game state. This reduces opportunities for a storyteller to accidentally invent a favorable outcome or forget a resource that has already been spent.

The [project's source repository](https://github.com/Lebbitheplow/open-game-master) describes validated, audit-logged tools for modifying game state. Its backend works out dice, conditions, combat order, hit points and spell resources according to its implementation of the 5.1 System Reference Document. The model handles the narrative and requesting game actions, while the application's logic resolves the numerical consequences.

There is a similar split between the immediate scene and the longer campaign. The application maintains a private story structure and updates its planned developments as chapters progress. This is intended to reduce the drift often seen in long interactive stories without making every turn follow a rigid script. Campaign preparation also has its own workshop, where players can create encounters, characters, maps and lore for reuse.

Those features make the project interesting beyond games: a creative model can have flexibility over narrative choices without possessing unrestricted access to the authoritative state. That architecture does not guarantee that the story will always make sense or that every tabletop rule is implemented.

## Three routes to an AI storyteller

<figure class="section-figure">
  <img src="/images/open-game-master-ai-dnd-section-02.svg" alt="Three distinct storyteller routes connect to the tabletop: local model on a capable machine, hosted API with billed key, and supported signed-in command-line agent with plan limits." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Three narrator options described by the project. Human narration also remains available without using an AI provider.</figcaption>
</figure>

Open Game Master is not tied to a proprietary model service. The project documents local inference, compatible hosted APIs and supported command-line agents as choices for the narrator, in addition to a human-led game. The application itself is MIT licensed. A cloud model may still invoke a paid service; free software does not make its remote AI usage free.

The local option is appealing to people who prefer not to send the narrative to an external provider. But the project's [system requirements](https://opengamemaster.com/guide/start/system-requirements/) draw an important distinction between running the tabletop app and running the model. Windows support starts at a 64-bit Windows 10 or 11 system with 4 GB RAM, with 8 GB recommended for the app. Hosting the local AI storyteller requires substantially more memory.

The official guide gives 16 GB graphics memory as the supported minimum for local AI, with gpt-oss-20b as an example. It lists 24 GB unified system memory for the stated Mac minimum. Under the local-model minimum the project does not promise support. A laptop with integrated graphics and modest shared memory may instead be able to run the tabletop while its player or a remote service narrates the story.

For remote AI, the project documents compatible API keys and supported desktop or self-hosted CLI agents. The latter use the user's existing vendor plan if the required signed-in command-line program and plan support are available. Such turns and images count against the relevant plan limits; the application does not promise unlimited AI access.

## Solo quests, friends and the limits of the current app

<figure class="section-figure">
  <img src="/images/open-game-master-ai-dnd-section-03.svg" alt="A tabletop setup shows one host's campaign with three joining players on desktop, phone and browser; optional dedicated hosting is separate." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustration of one supported multiplayer arrangement. The specific hosting method determines the narrator and network dependencies.</figcaption>
</figure>

A solo player can create a campaign without organizing a full tabletop group. For multiplayer, the project describes a dedicated server option and the ability to host a world directly from the app, with supported connections by invite or room code. Friends can also join from a browser in the documented hosting workflow. Live voice chat, procedural battle maps, line of sight and optional scene art go beyond a conventional text-only chatbot.

A human-led group can still use the same tabletop for its maps and character sheets, without an AI narrator. Art generation is an additional capability with separate hardware or service implications. The project's rules use the openly licensed SRD 5.1 rather than a promise of full access to every commercial Dungeons & Dragons book or supplement. The project also states that it is unaffiliated with Wizards of the Coast.

It is sensible to check the installation notes, model requirements and provider usage terms before committing to a long campaign. Jurvix has not conducted a hands-on gameplay or performance test. Open Game Master stands out for combining roleplay with a comparatively structured game-state layer, while leaving the group free to choose which narrator is appropriate.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Open Game Master official website](https://opengamemaster.com/)
- [Project source and documentation](https://github.com/Lebbitheplow/open-game-master)
- [System requirements](https://opengamemaster.com/guide/start/system-requirements/)
- [Official releases](https://github.com/Lebbitheplow/open-game-master/releases)
