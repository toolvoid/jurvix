---
title: "Selective Undo for AI Agents: Reverse One Spreadsheet Edit Without Losing Later Work"
date: "2026-12-31T23:20:26+05:30"
summary: "A new research prototype tracks alternative meanings of edits and replays later operations, repairing 19 of 32 held-out synthetic workbook histories under its main policy."
category: "research"
tags: ["AI agents","Spreadsheet automation","Selective undo","AI reliability","Human-computer interaction"]
draft: false
image: "/images/ai-agent-selective-undo-cover.webp"
imageAlt: "A brass rewind arrow lifts one golden tile from a spreadsheet-like grid while other tiles remain aligned."
source: "https://arxiv.org/abs/2612.48887v1"
sourceName: "What Must an Agent Remember to Undo Its Work? (arXiv preprint)"
---

Imagine asking an AI assistant to change a monthly sales spreadsheet and then spending another hour refining its forecasts. You discover that one of the original changes was mistaken. Restoring an older version is straightforward, but that would discard every useful revision made afterward. Ideally, the assistant would remove just the mistaken decision while preserving what you did next.

A [December 30 preprint](https://arxiv.org/abs/2612.48887v1) by Tianyi Huang and colleagues investigates this problem for agents that edit workbooks. The approach does not rely on training a new language model that guesses what the user wanted. It tests a way of recording evidence about an edit and comparing the outcomes of different possible interpretations when a user later withdraws it.

## The hidden difference between the number and the operation

Consider an example from a small business inventory sheet. The stock level was originally 40 boxes. An adjustment brings it to 50, after which the assistant changes the visible quantity to 55. If the initial adjustment is reversed, what should the quantity become?

The second change might mean adding five boxes, which produces 45 after the reversal. Or it might mean setting the count to an absolute 55, which remains 55. Both interpretations generate the correct original workbook. Looking at that original cell cannot reveal which interpretation should survive the undo.

<figure class="section-figure">
  <img src="/images/ai-agent-selective-undo-section-01.svg" alt="An illustrative stock quantity changes from 40 to 50 to 55. Removing the first adjustment restores 40, so adding 5 gives 45 while assigning 55 gives 55." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Original Jurvix example of the selective undo problem. The same observed edit can reflect two operations that behave differently on a changed input.</figcaption>
</figure>

The problem becomes even less visible when a spreadsheet cell changes from a static value to a formula that evaluates to that same number. A record containing only visible values misses the edit even though the formula may behave differently after future updates.

The proposed journal preserves the original instructions and relevant before-and-after examples, as well as alternative executable operations consistent with them. A question may establish which interpretation matches the user's request, but the method does not demand a new clarification whenever multiple explanations exist.

## Replaying alternatives instead of guessing intent

After restoring the state before a withdrawn edit, the agent tests surviving edits against the possible operations it recorded. It retains distinct intermediate workbook states, merging equivalent states where possible. If all represented and completed sequences produce the same valid final workbook, the agent can return that repair. If operations produce conflicting answers, a requested operation becomes invalid, or enumeration becomes too large, it defers rather than selecting an arbitrary result.

For example, suppose a later instruction sets stock to exactly 60, overriding the previous value. Both 45 and 55 then become 60. The intermediate meaning of the earlier edit remains unknown, but the final result no longer depends on it. That is why requiring a single meaning for each individual instruction can be unnecessarily restrictive.

<figure class="section-figure">
  <img src="/images/ai-agent-selective-undo-section-03.svg" alt="Restoring 40 allows adding 5 to get 45 or setting 55, but a later absolute assignment to 60 makes both paths converge." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>An illustrative case where distinct intermediate workbook values cease to matter once a later request sets the final value.</figcaption>
</figure>

## How well does this work in a controlled test?

The researchers generated development histories and tested 32 separate workbook histories created by a language model with access to an operation grammar. Every original workbook change in this experiment was supplied as confirmed, allowing recovery quality to be measured independently of the agent's ordinary editing ability.

When the agent demanded a unique operation for every surviving edit, it repaired five histories exactly. Requiring intermediate workbooks to agree increased that count to 18. Allowing the alternatives to converge only at the final workbook raised it to 19. A variant applying explicit constraints extracted from the user's original request reached 21.

<figure class="section-figure">
  <img src="/images/ai-agent-selective-undo-section-02.svg" alt="Exact repairs out of 32 generated held-out histories: 5 unique operation, 18 intermediate workbook agreement, 19 final workbook agreement, and 21 with request constraints." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix chart of Table 1. In the tested histories, the first three policies used the same candidates and simulated sign-off replies; the last additionally constrained interpretations using original wording. They deferred the other cases.</figcaption>
</figure>

The 19 repairs are about 59% of the staged test histories, not a measure of all possible actions performed by AI agents. The other 13 cases were deferred by the main policy. The paper also makes the risk explicit: a verifier can return a false agreement if its journal omits the actual intended operation.

A separate workbook-transfer experiment compared recording displayed values with tracking underlying cell contents. Across 920 transfers drawn from SpreadsheetBench, content-aware recording produced 578 exact outputs compared with 541 when changes were detected through values alone. That illustrates why storing the visible output of an AI edit is not always sufficient.

## A useful direction for tools that work on real files

For developers building agents that handle budgets, schedules or reports, the idea suggests keeping structured records of edits alongside normal version history. Knowing what an instruction was meant to change can make recovery more precise than rolling back an entire file. It also lets an agent explain why it cannot safely recover a particular step.

The study remains a research prototype using controlled generated histories and other bounded benchmarks, not evidence of reliability in every business workbook. Candidate coverage, dependencies, external data and real-user intentions can be substantially harder to establish in production. Reversible records and explicit human review are still important when an ambiguity affects the result.

The central lesson is that an agent's successful original edit is not, by itself, proof that it understands how to undo it.

<figure class="section-figure">
  <img src="/images/ai-agent-selective-undo-section-04.svg" alt="Four components of a reliable edit journal are original wording, underlying cell contents, examples of before/after states and review for whether alternative interpretations converge." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative record-keeping checklist for file agents. It emphasizes preserving evidence, not promising automatic recovery in every case.</figcaption>
</figure>

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [Original research preprint](https://arxiv.org/abs/2612.48887v1)
- [Full paper, methodology and tables](https://arxiv.org/html/2612.48887v1)
