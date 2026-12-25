---
title: "Claude 5.6: What Is Blocked and Should You Care?"
date: 2026-12-24T09:33:55+05:30
summary: "Claude Opus 5.6 and Sonnet 5.6 are out with new limits. Here is what gets blocked and whether students and app builders are affected."
category: models
image: /images/claude-5-6-what-is-blocked-cover.webp
imageAlt: "Claude 5.6: What gets blocked? Labels read Allowed and Switched."
draft: false
---

Claude 5.6 is here, with two new models and new limits. If you use [Claude](https://claude.com/) to study or build apps, most of your work should be fine. If you are trying to build your own AI model from the ground up, parts of it may now be blocked.

*Note: this article was drafted with help from Claude, which is made by Anthropic, the company covered here.*

## What launched

Anthropic [released both models](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) on December 21, 2026 (US time).

- **Sonnet 5.6** is the everyday model. It is now the default on the free plan.
- **Opus 5.6** is the stronger model. You need a paid plan.

Prices for developers have not changed. Per million tokens (small pieces of text), Sonnet 5.6 costs $2 for input and $10 for output. Opus 5.6 costs $4 and $20.

## What is new in these models?

Here is what Anthropic says has improved. These are the company's own claims and tests.

- **Better checking.** One outside tester gave Sonnet 5.6 a set of company documents, 540 pages long, with mistakes planted in them. It found 94% of them. Sonnet 5.5 found 65%.
- **Better eyes.** Opus 5.6 is better at reading dense charts and understanding space. In one test it solved a jigsaw puzzle on a computer screen in all five tries. Opus 5.5 did not finish any.
- **3D models.** A new feature called Claude 3D Builds lets you describe an object and get a 3D model you can refine and export.
- **Thinking is always on.** Developers cannot switch it off for these models. If your app does that today, the request will return an error.

Paid users on eligible plans also get up to double usage limits until January 3 (4 p.m. US Pacific time).

## What gets blocked?

An automatic filter, called a classifier, checks requests. Think of it as a security guard at a gate. If a request looks risky, Claude usually hands it to an older model and tells you.

![How a Claude request is checked: normal requests stay on the new model, flagged ones move to an older model](/images/claude-5-6-what-is-blocked-routing.svg)

These four areas can trigger the switch:

- **Cybersecurity:** things like writing attack code or testing how to break into systems.
- **Biology:** some advanced research. Everyday health questions should work.
- **Cryptography and advanced maths:** most research on code-breaking related topics. Maths coursework should work.
- **AI pretraining:** explained below.

There is also a separate filter for some harmful images. The filters are strict for now. Anthropic admits that some harmless work will be caught.

## Which older model answers you?

| Topic | On Opus 5.6 | On Sonnet 5.6 | Share of sessions affected |
|---|---|---|---|
| Biology | Opus 5 | Sonnet 5.5 | Under 0.5% |
| Cryptography and maths | Opus 5.5 | Sonnet 5.5 | Under 0.1% |
| AI pretraining | Opus 5.5 | No pretraining filter | Under 0.1% |

Cybersecurity requests can also be switched, in under 0.5% of sessions. These numbers are Anthropic's estimates from testing. A small share overall can still be a big share for you if your work is in one of these fields.

Why is biology so strict? Anthropic says that without safeguards, Opus 5.6 could give the rare expert knowledge needed to build a new biological or chemical weapon.

## What is pretraining, and why block it?

> **What is pretraining?** It is the first big stage of building a [large language model](https://en.wikipedia.org/wiki/Large_language_model), where it learns language from huge amounts of text. It is like a child learning to read before choosing a job.

A later step is often [fine-tuning](https://en.wikipedia.org/wiki/Fine-tuning_(deep_learning)): giving a ready model extra training for one task.

![Pretraining builds a base model and is blocked on Opus 5.6; fine-tuning an existing model is not the target](/images/claude-5-6-what-is-blocked-pretraining.svg)

Opus 5.6 blocks work on pretraining data, tokenizers (tools that cut text into pieces), model designs, optimizers (the method that adjusts a model while it learns) and scaling (making models bigger). This applies even to small models. Sonnet 5.6 does not have this pretraining filter. But both models were trained to know less about pretraining research, model design and writing kernels (low-level code that runs on AI chips).

Anthropic [says](https://www.anthropic.com/news/expanding-safeguards-ai-research) AI is getting good at finding shortcuts that build stronger AI with fewer chips. It fears unsafe models, progress moving faster than people can control, and China catching up.

## How we got here

- **June 2026:** Anthropic added a safeguard that made answers weaker without telling users. It later made the switch visible, and now says the hidden version was the wrong choice.
- **December 18:** It announced the pretraining block.
- **December 21:** Opus 5.6 and Sonnet 5.6 launched with it.

## Why are people angry?

Critics say the rule holds back rivals and independent researchers. Anthropic's own internal research models do not have these limits.

- Nvidia's AI account [posted](https://thenextweb.com/news/nvidia-anthropic-research-block-musk-no-claude-licence): "Trying to restrict research confuses us."
- Elon Musk, who runs a rival AI company, and Hugging Face's chief also [criticised the move](https://qz.com/things-to-know-about-what-claude-opus-5-6-and-sonnet-5-6-limit).
- A group of developers published a licence called "MIT + NO CLAUDE", which lets everyone except Anthropic use their code.

Anthropic says it has delayed its own next big training run by at least six weeks. It also says it supports laws that would apply to all top AI companies.

## Both sides in simple words

**Anthropic's case:** a new trick for training AI is just an idea. Once shared, nobody can take it back. A chip factory can be controlled, but an idea cannot.

**The critics' case:** research moves forward when people share it. If one company keeps the strongest tool for itself and limits it for others, it gains an edge.

Both can be worried about something real. The open question is who gets to decide, and Anthropic itself says laws should cover every top AI company.

## What does this mean for Indian students and builders?

- You can try Sonnet 5.6 on the free plan.
- A college project that uses a ready model in an app should not be affected.
- A project on training a language model from zero may be switched to an older model on Opus 5.6. Plan your tools before your deadline.
- Do not depend on only one AI tool. Keep a second option ready, such as an open model you can run yourself.

## Does it affect you?

| What you are doing | What to expect |
|---|---|
| Homework, everyday coding, websites and apps | Should work as usual |
| Fine-tuning an existing model | Not the target |
| Machine learning that is not a language model | Not the target |
| Training your own language model from zero | Likely switched on Opus 5.6 |
| Security, biology or cryptography research | May be switched to an older model |

"Not the target" is not a promise. Filters make mistakes.

## Common questions

**Is Claude 5.6 free?**
Sonnet 5.6 is available on the free plan. Opus 5.6 needs a paid plan.

**Is Opus 5.6 the best model at everything?**
No. In Anthropic's own table, Google's Gemini 4 Neon scores higher on a business workflow test: 71% against 63%. Test scores also do not tell you how a model will do on your work.

**What can you do if you are blocked by mistake?**
Report it. Security and life science teams can also apply to Anthropic's verification programmes.

Have these filters ever stopped your normal work? Tell us what you were doing.

## Sources

- [Anthropic: Claude Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Anthropic: Expanding our safeguards on AI research](https://www.anthropic.com/news/expanding-safeguards-ai-research)
- [Quartz: limits and criticism](https://qz.com/things-to-know-about-what-claude-opus-5-6-and-sonnet-5-6-limit)
- [The Next Web: Nvidia joins the backlash](https://thenextweb.com/news/nvidia-anthropic-research-block-musk-no-claude-licence)
