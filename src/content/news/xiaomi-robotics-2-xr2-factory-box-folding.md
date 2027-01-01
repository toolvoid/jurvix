---
title: "Xiaomi-Robotics-2: The AI That Helped Two Factory Robots Fold 3,294 Boxes in 20 Hours"
date: "2027-01-01T13:37:49+05:30"
summary: "Xiaomi introduces a robot foundation model that it says powered a 20-hour factory box-folding demonstration and a 25-minute-plus household laundry task. Model weights and API services remain planned."
category: "models"
tags: ["Xiaomi","Robotics","Vision Language Action","Factory Automation","Embodied AI"]
draft: false
image: "/images/xiaomi-robotics-2-xr2-factory-box-folding-cover.webp"
imageAlt: "Two illustrated industrial robots handle cardboard boxes on a factory production line."
source: "https://robotics.xiaomi.com/xiaomi-robotics-2.html"
sourceName: "Xiaomi Robotics"
---

A robot can look remarkably capable in a polished demonstration, but factories demand a different kind of performance. An object may arrive slightly out of position thousands of times; materials vary, components move and a small error can compound throughout an extended shift. Xiaomi has offered a more concrete look at this challenge with **Xiaomi-Robotics-2 (XR-2)**, introduced in a [December 30 technical blog](https://robotics.xiaomi.com/xiaomi-robotics-2.html).

The company reports that two robots running the model folded 3,294 boxes at Xiaomi's electric-vehicle factory over 20 continuous hours. It also describes a separate, substantially longer household task than the typical short demonstration. These are specific company-run results, not proof that robots can now take over an arbitrary factory or operate safely in anyone's home.

## What 3,294 boxes actually tells us

<figure class="section-figure">
  <img src="/images/xiaomi-robotics-2-xr2-factory-box-folding-section-01.svg" alt="Two factory robots fold boxes in a company-reported twenty-hour demonstration, producing a combined 3,294 boxes, or 164.7 boxes per hour on average." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported total for two robots at one Xiaomi factory station. Combined hourly throughput is calculated from the reported figures; it does not establish individual robot speed or defect rate. - Jurvix illustration.</figcaption>
</figure>

According to Xiaomi's [official project repository](https://github.com/XiaomiRobotics/Xiaomi-Robotics-2), the 20-hour box-folding job involved two robots, not one. Dividing the total by the duration gives a combined average throughput of approximately 165 boxes each hour. That is not the production rate of either individual robot; the source does not provide the detailed split.

The noteworthy result is the duration of the run and the ability to respond to variations in the task. Xiaomi describes boxes arriving at imperfect angles, differences in friction, and views becoming partly obstructed. It reports that XR-2 adjusts movements in response and that additional examples generated in simulation supported repeated fine-tuning.

Commercial adoption requires more information than a total output count. Factory operators would need rejection and damage rates, the distribution of cycle times, intervention and downtime logs, staffing requirements, safety assessment and performance across changes in materials. Without these measurements, it is impossible to compare long-term costs with alternative automation or manual work.

## Why a robot needs a different kind of language model

<figure class="section-figure">
  <img src="/images/xiaomi-robotics-2-xr2-factory-box-folding-section-02.svg" alt="A conceptual closed-loop robot model receives an instruction, camera history and robot state; vision-language features and an action decoder produce movements, which yield new feedback." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>XR-2 uses visual and action history to inform physical actions rather than merely generating text. This is a simplified conceptual workflow, not the original model diagram. - Jurvix illustration.</figcaption>
</figure>

XR-2 belongs to the vision-language-action category of AI. Where a normal chatbot produces a written answer, this kind of model interprets instructions and visual observations to help generate physical movements. Xiaomi's technical report describes a vision-language backbone, or VLM, that takes natural-language commands, images from multiple viewpoints over time and action information. A separate diffusion-transformer action decoder combines those features with the robot's sensed internal state to predict successive actions.

The history is particularly useful when the latest camera image alone is ambiguous. Two similar views may correspond to different points in a multi-step task. The model can use earlier observations and execution feedback when deciding what to do next. Xiaomi also describes preparing history context while the robot is executing its current actions, reducing how much processing must wait for the next observation.

The underlying AI is therefore only part of the working system. Sensors, mechanical control, real-time execution, hardware-specific integration and independent protective systems are all necessary for dependable physical operation.

## Learning unfamiliar skills with fewer demonstrations

<figure class="section-figure">
  <img src="/images/xiaomi-robotics-2-xr2-factory-box-folding-section-03.svg" alt="Company-reported mean success rates across six manipulation tasks with full fine-tuning data: XR-2 70.71 percent, XR-1 43.06 percent and pi0.5 45.06 percent." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Full-dataset averages across six tasks in Xiaomi's evaluation. Less than two hours refers to the separate reduced-data setting, not this chart. - Jurvix illustration.</figcaption>
</figure>

Xiaomi says the model completed over 200 tasks in previously unseen settings without further fine-tuning. That claim is about tasks accomplished, not a success percentage across every attempted task. More structured training experiments compared XR-2 with its predecessor and the pi0.5 model on six activities such as packing phones, reversing inside-out clothing and putting tools away.

Using the full fine-tuning datasets, Xiaomi reports mean success rates of 70.71% for XR-2, 43.06% for XR-1 and 45.06% for pi0.5. In a smaller experiment using 20% of the demonstration data, averaging less than two hours of data per task, XR-2 reportedly exceeded twice the strongest baseline's average success with the same data. Individual tasks still yielded differing success rates.

The company attributes the broader skill transfer partly to training data spanning more than 20 hardware configurations, together with human-perspective and handheld-interface demonstrations. Independent replication would be useful for assessing how these gains transfer to other robots and workplace conditions.

## From factory boxes to household laundry: what remains unavailable

<figure class="section-figure">
  <img src="/images/xiaomi-robotics-2-xr2-factory-box-folding-section-04.svg" alt="A conceptual laundry sequence shows collecting garments, handling a washing machine and folding or hanging items, combining an LLM plan with the XR-2 movement model." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Xiaomi reports a separate laundry demonstration exceeding 25 minutes, with XR-2 paired with a language-model task planner. The depicted steps are illustrative. - Jurvix illustration.</figcaption>
</figure>

Xiaomi's separate home demonstration combined XR-2 with an LLM-based planner to organize laundry-related movements for more than 25 minutes. The company says the robot retrieved clothes, loaded and unloaded them, folded or hung garments, and placed them in storage without human intervention during the demo. This is evidence from one described scenario, not a guarantee of general household autonomy or a claim that XR-2 alone planned the whole sequence.

Developers cannot yet reproduce it using a downloadable XR-2 checkpoint. The newly public GitHub repository contains a README and an Apache-2.0 license, while the announcement describes future model and API availability without a confirmed date. The repository's license should not be mistaken for released model weights.

XR-2's central promise is not the replacement of human workers on the basis of one demo. It is the possibility that robotic manipulation models can adapt to more varied tasks and sustain operation long enough to test real workflows, provided that safety, reliability and deployment costs are independently established.

*Cover: AI-generated editorial illustration by Jurvix, not a documentary image.*

## Sources

- [Xiaomi-Robotics-2 technical blog, December 30, 2026](https://robotics.xiaomi.com/xiaomi-robotics-2.html)
- [Xiaomi-Robotics-2 official project repository](https://github.com/XiaomiRobotics/Xiaomi-Robotics-2)
