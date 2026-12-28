---
title: "vLLM 0.36 adds Qwen4 and Ergo support, drops Render"
date: 2026-12-28T08:19:07+05:30
summary: "The vLLM 0.36.0 release expands hardware options for Qwen4 MoE and Amazon Ergo. Two removals deserve a check before a server upgrade."
category: tools
draft: false
image: /images/vllm-0-36-qwen4-ergo-upgrade-cover.png
imageAlt: "Three processor boards feeding one model server."
---

The [vLLM project](https://github.com/vllm-project/vllm) shipped [version 0.36.0](https://github.com/vllm-project/vllm/releases/tag/v0.36.0) on December 25. Teams serving Qwen4 mixture-of-experts models now have documented routes across NVIDIA, AMD ROCm and Intel XPU. The release also lists Amazon-FMR Ergo on NVIDIA and specifically names AMD’s MI350X and MI355X.

The hardware lists differ. A team already running Qwen4 on Intel should avoid assuming it can put Ergo on the same server just because both names appear together in the release notes.

## Two dependencies to check before moving traffic

One change is visible at the client boundary. The project [removed the gRPC Render service](https://github.com/vllm-project/vllm/pull/71801) from its Rust frontend. A client calling that service directly needs attention even if another application can still generate a perfectly good response through a different interface.

The other change is inside the inference engine. The project lists [Humming](https://github.com/vllm-project/vllm/pull/73517) as the replacement for the legacy `gptq_gemm` and `ExllamaLinearKernel` components. That matters particularly to teams maintaining extensions that select those components by name. A successful server start alone would miss a dependency exercised only when a particular quantised model loads.

![Serving upgrade. Match model to device. Check client dependencies. Compare the same requests](/images/vllm-0-36-qwen4-ergo-upgrade-guide.svg)

*Serving upgrade · Jurvix illustration*

## A two-request migration check

Imagine a service running a short classification request and a much longer document extraction job. Save a representative input for each, along with the expected fields and the model revision. First send both through the existing client against a staging server on the new version. Check whether the client connects and the responses still contain the expected fields.

Then repeat under the usual mix of simultaneous requests. A batch of long documents can occupy memory while short jobs wait. Recording the wait for the first token separately from the time to finish the document shows which users would experience a slowdown.

That gives a team two separate decisions. It can assess compatibility with its existing deployment before spending time comparing the newly supported hardware.

*Cover illustration by Jurvix.*

## Sources

- [vLLM 0.36.0 release notes](https://github.com/vllm-project/vllm/releases/tag/v0.36.0)
- [Rust frontend Render removal](https://github.com/vllm-project/vllm/pull/71801)
- [Humming migration](https://github.com/vllm-project/vllm/pull/73517)
- [vLLM repository](https://github.com/vllm-project/vllm)
