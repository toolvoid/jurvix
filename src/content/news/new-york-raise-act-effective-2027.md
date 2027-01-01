---
title: "New York's RAISE Act Takes Effect: What Frontier AI Developers Must Disclose and Report"
date: "2027-01-01T11:32:18+05:30"
summary: "The amended New York AI safety law takes effect January 1, 2027, requiring qualifying frontier developers to disclose specified model details and swiftly report critical safety incidents. Larger developers face additional framework duties."
category: "industry"
tags: ["RAISE Act","New York","AI regulation","Frontier AI","AI safety","Transparency","AI governance"]
draft: false
image: "/images/new-york-raise-act-effective-2027-cover.webp"
imageAlt: "New York skyline with legal documents and an abstract AI computing circuit."
source: "https://www.nysenate.gov/legislation/laws/GBS/A44-B"
sourceName: "New York General Business Law Article 44-B"
---

A model launch has traditionally been accompanied by a technical report, a list of capabilities and an explanation of how the service can be used. New York's Responsible AI Safety and Education Act, known as RAISE, turns some of the corresponding transparency and safety practices into statutory requirements for qualifying frontier model developers.

The law's effective date is January 1, 2027, as specified in the [state's published General Business Law Article 44-B](https://www.nysenate.gov/legislation/laws/GBS/A44-B). The New York attorney general [previously highlighted the approaching effective date](https://ag.ny.gov/press-release/2026/industry-alert-attorney-general-james-urges-workers-knowledge-unsafe-ai) in September. The version taking effect incorporates the chapter amendment [S8828, signed March 27, 2026](https://www.nysenate.gov/legislation/bills/2025/S8828). This is the enacted regime, not a new bill introduced on New Year's Day.

## Which AI models fall within the regulation?

<figure class="section-figure">
  <img src="/images/new-york-raise-act-effective-2027-section-01.svg" alt="Scope diagram distinguishes foundation models above ten to the 26th operations, frontier developers and large frontier developers above $500 million in annual revenue, subject to New York scope." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The law uses training compute and revenue criteria, not a model's parameter count alone. - Jurvix illustration.</figcaption>
</figure>

The adopted [definitions in section 1420](https://www.nysenate.gov/legislation/laws/GBS/1420) set a training-compute threshold exceeding ten to the power of 26 integer or floating-point operations for a foundation model to qualify. That includes computation used for the original training run and subsequent qualifying modifications applied by the developer. It does not depend simply on how many billions of parameters a model has or how many people have installed an app.

The category of large frontier developer adds a separate financial threshold: annual gross revenues above $500 million in the previous calendar year, aggregated with affiliates. Some obligations apply across frontier developers, while additional obligations specifically apply to the large class. The [law's scope](https://www.nysenate.gov/legislation/laws/GBS/1425) concerns frontier models whose development, deployment or operation occurs at least partly in New York.

A small business building an application with an existing AI API should not assume it is a frontier developer merely because it uses a powerful model. Its particular activities, computing and the statutory definitions matter.

## What developers must publish

<figure class="section-figure">
  <img src="/images/new-york-raise-act-effective-2027-section-02.svg" alt="Two-track reporting structure: frontier model developers publish transparency information; large frontier developers publish and maintain safety frameworks and risk-assessment details." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Large frontier developers have additional responsibilities beyond the general model disclosures. - Jurvix illustration.</figcaption>
</figure>

Under [section 1421](https://www.nysenate.gov/legislation/laws/GBS/1421), frontier developers must provide a transparency report at or before deployment of a new model or substantially modified version, covering practical information such as supported languages, output types, intended purpose and applicable usage restrictions.

Large frontier model developers must also establish, follow and publish a framework that sets out how they handle catastrophic risks, including how they assess capabilities, implement mitigation measures, make deployment decisions, involve external assessors and protect unreleased model weights. The framework must be reviewed at least annually, with a published explanation within thirty days of a material change.

A compliant system or model card can contain the required report information. The law permits certain necessary redactions subject to conditions; this is not a demand to publish every detail of model weights, proprietary infrastructure or security controls. Conversely, a broad statement that an AI model has been tested is not equivalent to explaining the processes demanded by the framework.

## The incident-reporting deadline

<figure class="section-figure">
  <img src="/images/new-york-raise-act-effective-2027-section-03.svg" alt="Time diagram shows 72-hour critical safety incident reporting following determination or reasonable belief and 24-hour disclosure to an appropriate authority when imminent danger of death or serious injury exists." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The deadlines apply to qualifying incidents, not all software errors. - Jurvix illustration.</figcaption>
</figure>

A developer's ordinary reporting duty under [section 1422](https://www.nysenate.gov/legislation/laws/GBS/1422) begins when it determines a critical safety incident occurred or knows enough facts to reasonably believe one occurred. The report must be sent to the designated state office within seventy-two hours, subject to the law's provisions.

When such an incident poses an imminent danger of death or serious physical injury, the law specifies disclosure to an appropriate authority within twenty-four hours. The statutory definition limits what qualifies: for example, certain losses of control causing injury, or materially increased catastrophic risk arising from deceptive behavior outside a test specifically designed to elicit such behavior. Routine application bugs and every inaccurate chatbot answer do not automatically trigger these deadlines.

The section also sets out a framework for the office to recognize qualifying equivalent federal reporting standards, subject to specific conditions. A developer cannot simply assume any existing federal filing overrides the state requirements.

## Accountability beyond a model's release day

<figure class="section-figure">
  <img src="/images/new-york-raise-act-effective-2027-section-04.svg" alt="Timeline of enacted original law in 2025, signed amendment March 27, 2026, January 1, 2027 effective date and annual reporting beginning 2028; separate October proposal not enacted." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>The enacted provisions and further proposed changes must be kept distinct. - Jurvix illustration.</figcaption>
</figure>

The law places oversight within New York's Department of Financial Services, and the attorney general has enforcement authority. It also provides for aggregated annual incident reporting by the office starting in 2028, subject to confidentiality and related protections. A separate [September attorney general alert](https://ag.ny.gov/press-release/2026/industry-alert-attorney-general-james-urges-workers-knowledge-unsafe-ai) encourages workers with information about potentially illegal activity at AI companies to use the office's secure whistleblower channel.

A further [October 2026 legislative proposal, S10731](https://www.nysenate.gov/legislation/bills/2025/S10731), would amend this regime. New York's legislature lists it in committee, so its proposed additional obligations should not be conflated with today's effective law.

The broader significance is that transparency obligations can extend beyond the initial release to continuing safety assessment and incident response. The law does not certify that all frontier models are safe, prohibit AI development generally, or substitute a paperwork requirement for practical engineering scrutiny. For companies assessing compliance, the enacted text and regulatory developments, rather than the shorthand RAISE label, are the appropriate starting point.

*Cover: AI-generated editorial illustration by Jurvix, not an official government image.*

## Sources

- [New York General Business Law Article 44-B, effective date](https://www.nysenate.gov/legislation/laws/GBS/A44-B)
- [Section 1420: Definitions](https://www.nysenate.gov/legislation/laws/GBS/1420)
- [Section 1421: Transparency requirements](https://www.nysenate.gov/legislation/laws/GBS/1421)
- [Section 1422: Reporting](https://www.nysenate.gov/legislation/laws/GBS/1422)
- [Section 1425: Scope](https://www.nysenate.gov/legislation/laws/GBS/1425)
- [Signed 2026 chapter amendment S8828](https://www.nysenate.gov/legislation/bills/2025/S8828)
- [New York attorney general's September industry alert](https://ag.ny.gov/press-release/2026/industry-alert-attorney-general-james-urges-workers-knowledge-unsafe-ai)
- [S10731: proposed further amendments](https://www.nysenate.gov/legislation/bills/2025/S10731)
