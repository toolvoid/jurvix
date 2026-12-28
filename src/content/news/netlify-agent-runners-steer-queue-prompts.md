---
title: "Netlify Agent Runners adds live steering and task queues"
date: 2026-12-28T22:05:02+05:30
summary: "Netlify now lets developers redirect an active AI coding task or queue three follow-ups, with separate controls for reviewing and publishing changes."
category: tools
tags: ["AI agents", "Developer tools"]
draft: false
image: /images/netlify-agent-runners-steer-queue-prompts-cover-v2.webp
imageAlt: "An illustrated coding assistant redirects a task along one route while queued tasks proceed along another."
---

Netlify has added steering and queued follow-ups to Agent Runners, its AI coding tools for building and maintaining websites. Developers can now correct an agent while it is working or schedule additional tasks without waiting for the current one to finish.

The company's [December 28 documentation update](https://docs.netlify.com/build/build-with-ai/agent-runners/make-changes-with-agent-runners/) confirms the new workflow. It addresses a practical frustration for people building websites with AI: what happens when you notice a mistake halfway through a long coding task?

Previously, the simplest response might have been to wait until the work finished and request another round of changes. Now you can choose between interrupting the current direction and letting a separate piece of work wait its turn.

## Steering versus queueing: which should you use?

<figure class="section-figure">
  <img src="/images/netlify-agent-runners-steer-queue-prompts-section-01.svg" alt="Two lanes show immediate correction of an active task versus three tasks waiting for later execution." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Enter steers the current work; Ctrl or Cmd plus Enter queues separate work. Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

Steering is intended for corrections and additions to work that is already underway. Queueing is for independent follow-up tasks.

Imagine you have asked an agent to build a pricing page. Halfway through, you realise that the agent is using the wrong colour palette. That is a good reason to steer it.

If you want it to create a contact page afterwards, that is better suited to a queued follow-up.

| Action | Keyboard shortcut | Purpose |
| --- | --- | --- |
| Steer | Enter | Redirect the current task |
| Queue | Ctrl+Enter on Windows/Linux; Cmd+Enter on Mac | Schedule the next task |

A steering instruction normally joins the active task without discarding its previous work. A queued instruction waits until the preceding task completes.

Netlify permits up to three pending follow-ups in a run. They continue in sequence even if you leave the browser tab, provided the run can proceed.

## A practical workflow for a small website

<figure class="section-figure">
  <img src="/images/netlify-agent-runners-steer-queue-prompts-section-02.svg" alt="Three illustrated browser panels represent a gallery, mobile navigation and contact details." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>An example of splitting related website work into individually verifiable tasks. Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

Consider a developer maintaining an online portfolio. They want to add a project gallery, improve mobile navigation and fix outdated contact details.

Instead of describing all three tasks in one large prompt, they could give the agent a smaller first assignment:

> Build a project gallery using the existing website's design. Each project needs a title, image and description. Leave the contact page and navigation unchanged.

If the gallery starts to look too crowded, the developer could steer the agent with a correction:

> Use two columns on desktop and one on mobile. Keep the existing project images.

Once the gallery is underway, the developer could queue a navigation task and a contact-page update separately.

Why split the work in this way? Each task has a clearer definition of success. It becomes easier to inspect what changed and identify which instruction caused a problem.

A queue is especially helpful for tasks that are well defined. It is less suitable for work that depends on decisions you have not yet made. For example, if a redesigned navigation system changes how pages are organised, you might want to inspect it before requesting changes that rely on the new layout.

## Does queueing automatically publish your website?

<figure class="section-figure">
  <img src="/images/netlify-agent-runners-steer-queue-prompts-section-03.svg" alt="Three illustrated panels show code changes, deploy preview and a verification checklist before publishing." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Preview site changes and check real behaviour before shipping them. Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

No. The queue controls when work is carried out, not whether incomplete changes should appear on the production website.

Netlify's [Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) provide a separate version of the website where proposed changes can be reviewed. Teams can inspect the page and its behaviour before publishing.

There is another reason to retain a review step: the AI can misunderstand a prompt while still producing a page that looks polished.

For a contact form, try submitting valid and invalid information. For navigation, test keyboard controls and mobile layouts. For a pricing section, make sure the displayed numbers and payment links are correct.

Treat a completed task as the beginning of verification, rather than proof that everything works.

## What happens if the agent gets stuck?

<figure class="section-figure">
  <img src="/images/netlify-agent-runners-steer-queue-prompts-section-04.svg" alt="An active task reaches a blocked step; queued tasks wait while the user reviews status." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>A stopped or failed run can pause the queue until the situation is resolved. Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

Not every step can be interrupted. A steering message may have to wait while the agent performs an operation that cannot safely be stopped. A failed or stopped run can also pause its queued follow-ups.

The feature is not available during the initial run when creating a new project. Check the documentation before assuming these controls will appear in every situation.

The [Agent Runners overview](https://docs.netlify.com/build/build-with-ai/agent-runners/overview/) also explains the platform's credit-based operation and supported coding agents. Queuing work is not a guarantee of unlimited usage. Available credits, permissions and account limits still matter.

## Make your follow-up prompts easier to verify

<figure class="section-figure">
  <img src="/images/netlify-agent-runners-steer-queue-prompts-section-05.svg" alt="A vague instruction is contrasted with a specific prompt defining change, homepage scope and unchanged elements." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Effective prompts state the intended change, the affected area and the boundaries. Jurvix illustration. - Jurvix illustration.</figcaption>
</figure>

As a general rule, describe the behaviour you want, the part of the website that should change and anything that must remain untouched.

For example, “make my website more professional” gives an agent considerable freedom. “Improve spacing on the homepage without changing the navigation, colours or content” provides a much more testable assignment.

Netlify publishes [prompt examples for Agent Runners](https://docs.netlify.com/build/build-with-ai/agent-runners/prompt-examples-for-agent-runners/) if you want to explore the workflow.

The real improvement here is not simply being able to send more messages. It is being able to separate immediate corrections from future assignments while retaining a clear opportunity to review the results.

*Cover: AI-generated editorial illustration by Jurvix.*

Related reading on controlling coding agents: [Qwen Code's new agent controls](/news/qwen-code-0-33-1-standalone-cli/).

## Sources

- [Netlify Agent Runners usage and steering documentation, updated December 28](https://docs.netlify.com/build/build-with-ai/agent-runners/make-changes-with-agent-runners/)
- [Netlify Agent Runners overview](https://docs.netlify.com/build/build-with-ai/agent-runners/overview/)
- [Netlify Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/)
- [Netlify Agent Runners prompt examples](https://docs.netlify.com/build/build-with-ai/agent-runners/prompt-examples-for-agent-runners/)
