---
title: "OpenETA-RL learns robot tasks in a simulated workspace"
date: 2026-12-26T22:00:00+05:30
updated: 2026-12-28T12:29:46+05:30
summary: "OpenMOSS reports a 76% success rate on 50 unfamiliar simulation tasks. A smaller robot experiment shows what the team has checked on physical hardware."
category: research
image: /images/openeta-rl-simulated-robot-learning-cover-v2.webp
imageAlt: "A conceptual robot gripper practices arranging colored blocks."
draft: false
---

The [OpenMOSS team](https://github.com/OpenMOSS) has released OpenETA-RL, a research project that teaches software to control robots by rewarding successful attempts in simulation. The team reports a 76% success rate on one set of 50 unfamiliar virtual tasks.

*Cover: AI-generated editorial illustration by Jurvix.*

The [December 25, 2026 project log](https://github.com/OpenMOSS/OpenETA) points to a separate release for the learning system. Its physical robot tests cover a much smaller set of jobs. That difference matters if you’re wondering how close the software is to handling a kitchen full of unfamiliar objects.

## How does a simulated robot learn?

Think of a virtual table with a cup and a tray. A program can check whether the cup finishes on the tray. A researcher doesn’t have to show the robot every movement in advance if the simulator can tell it whether each attempt met the goal.

This is a simple example of reinforcement learning. The system tries actions and uses feedback to adjust its future choices. A reward is a score for an outcome.

The [OpenETA-RL repository](https://github.com/OpenMOSS/OpenETA-RL) says the team started with Qwen3.8-27B. The team used simulated tasks with outcomes that software could check. It reports using no human demonstrations for this stage of training. The starting model already had knowledge from earlier training.

![How the simulator teaches. Try an action. Check the outcome. Assign a reward. Adjust the next attempt](/images/openeta-rl-simulated-robot-learning-guide.svg)

*Diagram by Jurvix. OpenETA December 25 project log.*

## What do the two simulation scores mean?

On VLABench the team reports 76% on 50 unfamiliar tasks. In a separate evaluation called LIBERO-Pro it reports 82.2% across 200 variations. A variation changes part of a task to see whether the system can still handle it when conditions shift.

You can’t read the larger percentage as a six-point improvement from one version to the next. The tasks and scoring conditions changed between the tests.

## Did the researchers use a physical robot?

<figure class="section-figure">
  <img src="/images/openeta-rl-simulated-robot-learning-explainer-v2.svg" alt="Three rows of ten trial markers show 10 successes for table clearing, 10 for plate stacking, and 6 for insertion, totaling 26 successes out of 30." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported lab runs; insertion’s four misses matter even when the overall average looks high. - Jurvix illustration.</figcaption>
</figure>

Yes. The authors report testing a Franka Research 3 on three jobs with ten attempts each. It completed every table-clearing and plate-stacking trial. It succeeded on six of the ten attempts to put an object into a slot.

That gives 26 successes in 30 attempts, or **86.7%**. A single extra miss would move the headline result by more than three percentage points.

The insertion result is especially worth keeping beside the average. Someone building a machine to fit parts into slots would care more about those four misses than about the 20 successes on other jobs. Jurvix hasn’t independently tested the robot or downloaded its weights.

## Compare the trained model with its starting point

The [research team's results table](https://github.com/OpenMOSS/OpenETA-RL) includes the unadapted Qwen3.8-27B baseline under the evaluation's matched output-token budget and five fixed seeds per task. It scored 24.0% on VLABench and 8.8% on LIBERO-Pro. The adapted system scored 76.0% and 82.2% respectively. The gains are 52.0 and 73.4 percentage points.

Those comparisons provide more context than the final scores alone: they measure adaptation relative to a starting system under the stated evaluation setup. They do not establish how well the system will respond to conditions absent from those simulations.

The physical runs offer a separate kind of evidence with only 30 attempts. For an application in which a failed motion could damage equipment or injure someone, a small laboratory demonstration is insufficient for deployment. A safe operating environment and independent validation of reliability would still be necessary.

## Sources

- [OpenETA December 25 project log](https://github.com/OpenMOSS/OpenETA)
- [OpenETA-RL methods and results](https://github.com/OpenMOSS/OpenETA-RL)
- [OpenMOSS project organisation](https://github.com/OpenMOSS)
