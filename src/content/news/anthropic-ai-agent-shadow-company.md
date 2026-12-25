---
title: "Anthropic's AI agent 'shadow company' is not a headcount"
date: 2026-12-25T12:41:41+05:30
summary: "An Anthropic lead compared its AI agents to a company ten times bigger than its staff. Here is what that number does and does not mean."
category: industry
draft: false
image: /images/anthropic-ai-agent-shadow-company-cover.png
imageAlt: "Illustration of a small group of people overseeing a much larger network of connected AI agents"
---

[Anthropic](https://www.anthropic.com/)'s Samuel Marks says the company now has a "shadow company" of AI agents about 10 times larger than its human staff. That does not mean 10 times more employees, or that people have been replaced. It is a picture of how much work now runs through software, and why someone still has to manage it.

> **What is an AI agent?** It is an AI program that takes a goal and works through the steps, such as writing code and running it. A chatbot answers you; an [agent](https://en.wikipedia.org/wiki/Software_agent) goes and does the task.

*Disclosure: Claude, made by Anthropic, helped draft this article. The reporting and company metrics are attributed to their original sources.*

## What did Samuel Marks actually say?

Marks leads scalable oversight at Anthropic, which means working out how people can check AI that does more than they can read. In a [December 22 post on X](https://x.com/saprmarks/status/2135505055453478912), [reported by The Decoder](https://the-decoder.com/anthropics-shadow-company-of-ai-agents-shows-just-how-weird-the-future-of-work-could-get/) on December 23, he described thousands of people trying to manage a "10x larger 'shadow company' of AI agents" that also work much faster than humans.

He said employees mostly chat with an agent, which then writes code and runs experiments. Agents talk to other agents, and can create their own jargon and rules that are hard to follow. He also said it had been a few months since he saw a coworker reading or writing code.

That last point is one person's experience. It is not a company-wide survey.

## Is it really 10 times the staff?

The company's own count is a separate thing. Anthropic's [December 15 report](https://www.anthropic.com/institute/scaling-agents) says its most-used internal agent platform had about 43,000 agents running at any one time in October. It had about 5,300 employees that fall.

Divide them and you get roughly 8 to 1. This is our calculation, from a different time and a narrower measure than Marks's informal "10x".

"Running at any one time" is like counting the apps open on a phone at one moment. It does not tell you how much useful work each one finishes. An agent is not one full-time worker, so 43,000 agents are not 43,000 people.

The same report says about three-quarters of agents worked in teams of 10 or more. Anthropic also warns that message and code volume almost certainly overstate how much more productive agents are.

![Three separate measures: Marks's informal 10 times comparison on December 22, about 43,000 concurrent agents and 5,300 employees in October, and research published December 21](/images/anthropic-ai-agent-shadow-company-three-measures.svg)

## Are humans still in charge of the work?

Anthropic's [December 21 research](https://www.anthropic.com/research/ai-changing-ai-research) looks at its AI research and development, not every job in the company.

> **What is Automation Level 4?** A person gives the goal, AI completes most of the task, and the person supervises, corrects and approves. It uses a [scale defined by Epoch AI](https://epochai.substack.com/p/toward-an-onet-for-ai-r-and-d).

- In October, about 75% of analysis and building tasks were at Level 4 or above.
- Only 14% of deciding tasks, such as choosing what to work on next, reached that level.
- By late November, about half of AI R&D work on a separate index was at Level 4.
- No area of research was fully autonomous.
- People still decided whether most agent work was used in production, though they delegated more decisions than in January.

These are Anthropic's own estimates. The company calls the work-trace analysis approximate, and it has not been checked against human raters.

## Why should Indian developers and students care?

This is one AI company with its own models and very large computing budget. Your college project or office will not look like this tomorrow.

The useful lesson is about skills. When agents do more of the building, someone has to say clearly what is needed, check the result and decide whether to use it. Try it on a small task: write down what "correct" means before you ask an agent, then test the output against that list.

Nothing here tells us how many programming jobs will be gained or lost.

## What about safety?

Managing this many agents is hard. The independent evaluator METR published assessments on December 22 that found serious gaps in Anthropic's oversight. We covered that separately in our [METR audit explainer](https://jurvix.com/news/anthropic-ai-agent-audit-metr/).

## Quick recap

- "10x shadow company" is Marks's informal comparison, not a staff count.
- About 43,000 agents and 5,300 employees are October figures from one platform and the company.
- In research, AI does much of the building, while people still hold most decisions about direction and release.

## Sources

- [Samuel Marks, post on X, December 22, 2026](https://x.com/saprmarks/status/2135505055453478912)
- [The Decoder: coverage of Marks's post, December 23](https://the-decoder.com/anthropics-shadow-company-of-ai-agents-shows-just-how-weird-the-future-of-work-could-get/)
- [TechCrunch, December 23](https://techcrunch.com/2026/12/23/inside-anthropic-ai-agents-run-the-show-and-humans-try-to-catch-up/)
- [Anthropic Institute: Evidence from scaling agents, December 15](https://www.anthropic.com/institute/scaling-agents)
- [Anthropic: How AI is changing AI research, December 21](https://www.anthropic.com/research/ai-changing-ai-research)
- [METR: agent control and monitoring assessment, December 22](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)
