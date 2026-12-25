---
title: "GLM-5.4 Weights Are Out: Can You Run It Locally?"
date: 2026-12-25T12:41:41+05:30
summary: "Z.ai has released GLM-5.4 model weights. Here is what changes for developers, what the new licence allows and why a normal laptop is not enough."
category: models
draft: false
image: /images/glm-5-4-open-weights-cover.png
imageAlt: "Diagrammatic illustration of model weights and local server infrastructure."
---

Z.ai has published downloadable [GLM-5.4 weights](https://huggingface.co/zai-org/GLM-5.4) on Hugging Face. That happened on December 23, about a month after the model was first announced.

The release gives researchers and developers more control over where their AI runs. But a download of roughly 780 GB is not something most students can run on a home computer. There is also a licence condition that matters to large AI hosting businesses.

## What exactly did Z.ai release?

The official [GLM-5.4 repository history](https://huggingface.co/zai-org/GLM-5.4/commits/main) records the initial upload on December 23, followed by an update to the licence.

This is the release of the files behind an existing model, not the first launch of GLM-5.4 itself. Z.ai had already made the model available through its [hosted service](https://chat.z.ai/).

There are two official downloads:

| Format | Approximate download size |
| --- | ---: |
| [MXFP8](https://huggingface.co/zai-org/GLM-5.4/tree/main) | 780 GB |
| [BF16](https://huggingface.co/zai-org/GLM-5.4-BF16/tree/main) | 1.51 TB |

Hugging Face lists approximately 754 billion stored parameters for the model. A parameter is a learned number inside the AI. These numbers contain patterns the model learned during training. The files that store them are called weights.

> **What are open weights?** You can download the learned files and run them on equipment you control, subject to the licence. That is different from having unrestricted access to everything used to train the model.

MXFP8 and BF16 are ways of storing numbers using different amounts of space. A smaller representation saves memory and storage, though its accuracy and speed depend on the implementation.

## Why is GLM-5.4 different?

Z.ai calls its design a Loop Transformer. Instead of passing through every block in the network just once, the model passes through a shared group of 28 layers twice.

Think of reading a difficult exam question and then reading the same part again. You do not need a second copy of the page to spend more time thinking about it. The model uses the same learned numbers again. In practice, this trades extra computation for deeper processing without doubling the stored weights of those layers.

The [official model documentation](https://docs.z.ai/guides/llm/glm-5.4) lists a context window of one million tokens, image, video, text and file inputs, and text output. Tokens are small pieces of text or other encoded information. A large context limit does not guarantee that the model will handle every long document perfectly.

Z.ai says the model performs at a level similar to much larger systems. That is a company claim, not a universal ranking. The company also says long reasoning sessions can make GLM-5.4 spend too much time on a problem.

![A looped model rereads a shared block, then produces an answer; self-hosting requires substantial memory](/images/glm-5-4-open-weights-local-or-hosted.svg)
*Diagram: Jurvix illustration of the concept, not a benchmark.*

## What can you actually run at home?

Downloading the files and running the model are separate things. To run inference, the computer has to load the model, perform calculations and keep temporary information for the conversation. Inference means using a trained model to produce an answer.

A 780 GB download is already a difficult storage requirement for many home PCs. It also needs an appropriate multi-device server setup to run at useful speeds. Buying a large hard drive alone would not solve that.

A smaller, compressed third-party version may take less space. That does not guarantee accuracy or sensible speed, and it does not make the official full-weight release an ordinary laptop model.

## Can you use it commercially?

The [GLM-5.4 licence](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE) permits running, modifying and distributing the model files, including making derivative works, with conditions.

One special requirement concerns model hosting as a business. If a licence holder or affiliate offers model-as-a-service and their combined group revenue exceeds one billion US dollars in a consecutive 12-month period, a Z.ai security review is required before commercial use.

The licence distinguishes providing access to model inference or fine-tuning from embedding AI into an end-user product or simply forwarding requests to someone else's hosted model.

This is why the accurate description is **open weights under a custom licence**, not unrestricted open source. Read the current agreement before using the weights in a business.

## What should a student or small developer do?

If you have an ordinary PC, start with the hosted model or a genuinely smaller local option. Test on the actual tasks you want to solve rather than buying hardware on the basis of a claimed ranking.

If you are building an app, compare the cost and response times of a hosted service with the equipment, electricity and maintenance of running your own server. Remember that a larger model is not necessarily the right tool for a short translation, classification or data-cleaning task.

For a researcher with access to a sufficiently large computing cluster, the weights make independent experiments possible without depending entirely on the original provider.

## Common questions

**Did Z.ai release a new model on December 23?** The new development was publication of the model weights. GLM-5.4 had been announced earlier.

**Can I download it for free?** The files are publicly listed. Running them still requires substantial computing resources, and licence conditions apply.

**Does it work offline?** The downloaded weights can be deployed on compatible infrastructure. You need to obtain and configure the necessary software and hardware first.

## Sources

- [Z.ai GLM-5.4 model card and parameter count](https://huggingface.co/zai-org/GLM-5.4)
- [December 23 upload and licence history](https://huggingface.co/zai-org/GLM-5.4/commits/main)
- [MXFP8 file listing](https://huggingface.co/zai-org/GLM-5.4/tree/main)
- [BF16 file listing](https://huggingface.co/zai-org/GLM-5.4-BF16/tree/main)
- [Current GLM-5.4 licence](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE)
- [Z.ai developer documentation](https://docs.z.ai/guides/llm/glm-5.4)
