---
title: "Perplexity session load time fell 37% when switching chats"
date: 2026-12-25T22:35:45+05:30
summary: "Perplexity says switching chats on the web took 315 milliseconds less at the median. Here’s what it measured and why answer speed is a separate question."
category: tools
image: /images/perplexity-session-load-time-cover-v2.webp
imageAlt: "Abstract chat panels flip between sessions beside a clock."
draft: false
---

Say you open yesterday’s [Perplexity](https://www.perplexity.ai/) chat to find a citation. You want to read something the app already has. You haven’t asked the AI a new question.

That’s the wait Perplexity worked on. In a [December 23, 2026 engineering report](https://www.perplexity.ai/en-GB/hub/blog/how-perplexity-made-sessions-faster), the company said the median time to switch sessions inside its web app fell from **860 to 545 milliseconds** for signed-in users. The two medians differ by 315 milliseconds, about a third of a second.

## What does Perplexity session load time measure?

The clock starts when you open a session and runs until the first content appears. In [Search](https://www.perplexity.ai/en-GB/hub/products/search), that might be a question and its sources. In [Computer](https://www.perplexity.ai/en-GB/hub/products/computer), the same workspace can also contain files and results from several AI agents working on a task.

Perplexity reported three changes for signed-in web users since early September.

- **Opening a session overall** took 1.14 seconds at the median, down from 1.34 seconds (15% lower).
- **Switching sessions inside the app** took 545 milliseconds at the median, down from 860 milliseconds (37% lower).
- **Blocking after opening** fell from 3.35 to 2.65 seconds at the 95th percentile (21% lower). This counts time when the browser’s main processing thread was tied up during the next ten seconds.

> **How to read those numbers:** Sort 100 timings from shortest to longest. The median sits in the middle. The 95th percentile is near the slow end, around the 95th reading.

![Two timing comparisons show 200 milliseconds saved on overall session load and 315 milliseconds saved when switching sessions. Both use the same scale.](/images/perplexity-session-load-time-timings.svg)

The first two figures overlap. If you switch chats, don’t add the 200 milliseconds saved overall to the 315 milliseconds saved on that specific route. The blocking figure measures a different part of the experience. You can already see text while the browser is busy.

## Why fetch a chat before you click?

Imagine a long conversation about your exams. You only need the timetable at the bottom. Previously, the app could keep downloading older messages in batches even if you never scrolled up. Now it gets the first batch and remembers where to continue. Scrolling up to the edge of that batch asks for more.

The team also gave the browser a head start. Rest your pointer over a chat in the sidebar for about a tenth of a second and the app can begin fetching it before you click. That trick depends on a pointer hovering, so it doesn’t describe a tap on a phone.

## Who checks the fixes?

<figure class="section-figure">
  <img src="/images/perplexity-session-load-time-explainer-v2.svg" alt="Bars compare median browser blocking of 560 milliseconds with 100 history entries on the first page and 198 milliseconds with 20 entries, based on a controlled fake-history test." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The reported comparison used six fresh loads for each setting; it does not predict the wait on your own machine. - Jurvix illustration.</figcaption>
</figure>

Perplexity uses [Teammates](https://www.perplexity.ai/en-GB/hub/academy/how-to-set-up-a-teammate), AI agents that can repeat a task. An engineer picks what to measure. An agent recreates a slow session, tries one change at a time and checks that the output stays the same. Engineers review and merge fixes. They can switch a change on for one group and compare results with another group still using the earlier version. An agent watches for slowdowns after rollout.

In one **controlled browser test**, Perplexity built a fake history of 1,000 entries. Showing 20 entries on the first page instead of 100 cut median blocking from 560 to 198 milliseconds over six fresh loads per setting. Those figures come from the lab. They describe one test setup, so they can’t predict the wait on your laptop.

## Will a new answer arrive sooner?

The report doesn’t measure that. To see the difference yourself, open an old chat and watch for the first line you can read. Then send a new question and watch for the first word of the reply. The second clock measures how long you wait for a fresh response to start.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Perplexity engineering report on session performance, web measurements and browser tests](https://www.perplexity.ai/en-GB/hub/blog/how-perplexity-made-sessions-faster)
- [Perplexity’s blog index, which dates the report to December 23, 2026](https://www.perplexity.ai/en-GB/hub/blog)

*Perplexity supplied the measurements. Jurvix has not independently reproduced them.*
