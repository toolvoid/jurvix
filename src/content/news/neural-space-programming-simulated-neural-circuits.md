---
title: "Neural Space Programming Turns Plain English Into Editable Simulated Neural Circuits"
date: "2027-01-01T20:00:00+05:30"
summary: "A study uses GPT and Gemini to design simulated neural networks without gradient training, then edits individual behaviors without rebuilding them."
category: "research"
tags: ["Neural networks","Neural Space Programming","AI research","Interpretability","Simulation"]
draft: false
image: "/images/neural-space-programming-simulated-neural-circuits-cover.webp"
imageAlt: "Illustration of a bright neural circuit forming from lines of written instructions."
source: "https://arxiv.org/abs/2612.50985"
sourceName: "Neural Space Programming research preprint"
---

Imagine asking an AI to design a neural circuit that can remember a particular smell, change its preference when the reward changes, and keep its other memories intact. Instead of training thousands of connections by trial and error, what if the AI could write the wiring directly?

That is the idea behind Neural Space Programming (NSP), introduced in a [research preprint](https://arxiv.org/html/2612.50985v1) dated December 31, 2026. The authors test language models as circuit designers in three virtual environments. Their work is not a way to grow biological brains, and it does not create a new language model. What makes it interesting is the ability to inspect and alter small parts of a working, simulated neural system.

## What happens after the AI writes the circuit?

<figure class="section-figure">
  <img src="/images/neural-space-programming-simulated-neural-circuits-section-01.svg" alt="A behavioral specification goes to an LLM, then deterministic wiring code is validated and compiled into a standalone network that connects sensory input and actions through recurrent neural activity." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix schematic: synthesis happens before the independent simulation runs.</figcaption>
</figure>

In a typical machine-learning workflow, a designer defines a network, presents examples or rewards and uses an optimization procedure to adjust its weights. A weight describes how strongly one part of a network influences another. The resulting network might behave correctly without anyone knowing which particular connections implement each rule.

NSP gives the builder a written specification, predefined neuron models and a sensory and action interface. It asks the language model to produce Python wiring code describing the connections and properties of the simulated neurons. A restricted execution environment converts this design into numerical parameters and checks constraints such as which connections may excite or inhibit other cells.

Then the builder and its code are removed from the loop. The resulting network receives inputs and responds according to its own evolving internal activity. It can retain a memory through feedback connections even though its connection weights remain fixed. If later input reverses a reward, the changing activity can express a different preference; the underlying weights do not need to be updated by gradient descent.

This distinction matters: the language model designs the controller, but it is not the controller making decisions during each run.

## Three virtual environments put the idea to the test

<figure class="section-figure">
  <img src="/images/neural-space-programming-simulated-neural-circuits-section-02.svg" alt="Task accuracy in the odor, navigation and walking simulations: GPT 89.0%, 97.3%, 75.3%; Gemini 100%, 97.0%, 30.0%; optimization baselines 42.4%, 0%, 11.0%." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Author-reported main task accuracies from Table 1; not the share passing every requirement.</figcaption>
</figure>

The odor experiment asks a rate-based neural network to form and reverse preferences. The navigation test requires retaining a target from a brief cue, then coping with touch events in a two-dimensional virtual arena. The most complicated experiment places a hybrid network of simulated spiking and graded neurons in control of a six-legged simulated creature.

The authors report that GPT-built designs averaged 87.2% across main tasks, versus 75.7% for Gemini-built designs and 17.8% for their selected optimization baselines. These are averages of task-specific accuracy measurements, not a universal intelligence score.

The tougher measure is whether a design satisfies every behavior and control test. GPT designs fully passed in 14 of 16 odor runs, 19 of 30 navigation runs and 8 of 20 walking runs. Gemini designs passed in 16 of 16, 6 of 10 and 2 of 10 respectively. The matched optimization approaches passed no complete specification in those panels.

Odor synthesis involved no simulator feedback. The other domains allowed revisions, with limited development feedback and a separate final evaluation. This is not evidence that a single prompt always produces a flawless network.

## Can you repair a neural circuit without rebuilding it?

<figure class="section-figure">
  <img src="/images/neural-space-programming-simulated-neural-circuits-section-03.svg" alt="A highlighted subcircuit can be edited inside a larger network. Forty of forty edits passed the seven combined navigation behaviors, compared with eight of forty first-attempt rebuilds and twenty-two of forty rebuilds with up to three attempts." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported direct editing versus rebuilding results, Table 5; not a general guarantee.</figcaption>
</figure>

The authors asked a separate language model to identify memory and behavior-related connections from compiled numerical parameters and fixed interface labels, without giving it the builder's source code. They then intervened in the actual simulation to test whether the selected edit changed the intended behavior rather than simply damaging the whole system. Both targeted interventions succeeded in 81 out of 88 passing networks, approximately 92%. The denominator is important: it excludes networks that did not initially pass.

A particularly helpful experiment tested 20 existing navigators with two different editors. The new requirement was to ignore very short contradictory target cues but accept sustained ones, without losing six existing abilities. Direct edits passed both requirements in all 40 trials. Fresh rebuilding passed them in 8 of 40 first attempts or 22 of 40 with up to three attempts. This is a 45-percentage-point advantage over the multi-attempt rebuild result. The median direct edit touched 18 out of 302 neurons.

The result suggests a practical design advantage: when a change is small, maintaining an inspectable circuit can be easier than asking a model to reinvent the whole design.

## Why this is not a replacement for training AI

<figure class="section-figure">
  <img src="/images/neural-space-programming-simulated-neural-circuits-section-04.svg" alt="A scope illustration contrasts controlled virtual odor, navigation and walking experiments with untested living neural systems, real hardware and larger sensory tasks; simulator workload is not total compute." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>What the paper tests and what remains open; hosted builder computation is excluded from simulation counts.</figcaption>
</figure>

The reported simulation efficiency needs careful interpretation. For the walking task, the trained baselines used about 4.73 million simulated seconds per run, whereas the NSP runs used roughly 12.6 to 13.8 thousand. Those numbers describe how much simulation occurred, not total computational cost. Hosted model inference and its upstream training are not included on the NSP side.

The preprint explicitly limits its evidence to virtual environments and specified biophysical neuron models. It also notes that a handwritten circuit can pass the walking test and that direct interpretability comparisons on trained networks were not performed.

The strongest contribution is therefore a different workflow for small, constrained neural controllers. Researchers could specify a behavior, examine how a generated circuit implements it and modify selected connections. Whether that approach remains practical for larger systems, more complex perceptions or real-world hardware still requires evidence.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Research preprint and abstract](https://arxiv.org/abs/2612.50985)
- [Full paper: methods, Table 1, Table 3, Table 5 and Appendix E](https://arxiv.org/html/2612.50985v1)
