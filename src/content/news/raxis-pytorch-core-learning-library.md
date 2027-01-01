---
title: "Raxis Rebuilds PyTorch's Tensor and Autograd Core So Developers Can See How Deep Learning Works"
date: "2027-01-01T11:32:15+05:30"
summary: "The alpha-stage C++20 library and Python package expose the implementation behind tensor operations, gradients and selected training workloads."
category: "tools"
tags: ["PyTorch","Machine learning","C++","Autograd","Tensor library"]
draft: false
image: "/images/raxis-pytorch-core-learning-library-cover.webp"
imageAlt: "An exploded computer module reveals matrix cubes and layered gradient paths."
source: "https://github.com/pgmesa/raxis"
sourceName: "Raxis project repository"
---

When a student writes a neural network in Python, a single expression can trigger thousands of low-level memory operations and arithmetic instructions. A call to calculate a gradient can start a traversal through a graph of earlier computations. Libraries such as PyTorch make this practical, but the machinery behind the friendly interface is large and difficult to explore.

[Raxis](https://github.com/pgmesa/raxis) is an MIT-licensed project that reimplements portions of PyTorch's underlying tensor operations and automatic differentiation in C++20, with bindings for Python. Its creator wants the core to be small enough for readers to follow without discarding important performance techniques. It is explicitly labelled alpha, so its scope is a learning project with functioning implementations, not a mature replacement for PyTorch.

## What happens between a tensor expression and the processor

<figure class="section-figure">
  <img src="/images/raxis-pytorch-core-learning-library-section-01.svg" alt="A tensor addition moves through the Python binding, a gradient-aware wrapper, TensorIterator, and either a CPU vectorized kernel or CUDA kernel; the reverse pass uses the recorded operation." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Jurvix conceptual guide based on the project's documented tensor addition path. The exact runtime dispatch depends on the inputs and backend.</figcaption>
</figure>

A tensor is an array-like object with dimensions, a data type and metadata describing how its values are arranged in memory. In a tensor library, even a basic addition can involve deciding whether two differently shaped arrays are compatible, selecting a result data type, then scheduling arithmetic and recording the operation for differentiation when necessary.

The Raxis repository documents this path from Python down to its C++ implementation. The Python expression invokes a binding, the gradient-aware layer records an operation when differentiation is required, and the tensor iteration machinery establishes the loop structure. On CPUs, its kernels can select from different instruction sets at runtime. On a supported NVIDIA GPU, the corresponding backend executes CUDA operations.

Such details help explain why a library that uses vectorized arithmetic and more efficient iteration can outperform a naive loop written in Python. They also help explain why a tensor view, which may refer to an existing storage area without copying it, behaves differently from an operation that creates new data.

The author's [Rebuilding PyTorch series](https://blog.pgmesa.com/series/rebuilding-pytorch/) explains these mechanisms alongside the code. For learners, that provides a connection between mathematical expressions and the software engineering decisions required to make them efficient. It does not remove the need to study PyTorch itself, whose broader ecosystem and compatibility requirements extend beyond the core.

## From tensor arithmetic to training small models

<figure class="section-figure">
  <img src="/images/raxis-pytorch-core-learning-library-section-02.svg" alt="A tiny illustrative two-input network computes a scalar output and error, then propagates gradients backward toward its weights before an optimizer updates them." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Conceptual training cycle, not a screenshot or measured Raxis run.</figcaption>
</figure>

Raxis documents support for broadcasting, type promotion, reductions, matrix multiplication and automatic gradient calculation. Its Python neural-network and optimizer components include enough building blocks for the author's demonstrations of multilayer perceptrons, convolutional networks, vision transformers and GPT-2-style workloads.

For someone learning machine learning, automatic differentiation is one of the most useful areas to investigate. Suppose a model produces an incorrect number and a loss function calculates how far it is from the target. The gradient describes how a small change in a model parameter could alter that loss. An autograd engine tracks dependencies in a forward computation and traverses the relevant graph during the backward pass.

The example notebooks include a small neural network trained on two-moons data and models for MNIST. The repository also documents CIFAR-10 examples and a Shakespeare character-training example. Author-reported demonstrations use comparable code with the option to select either Raxis or PyTorch as the backend. They are a useful way to explore which operations are exercised by particular networks.

Raxis also offers a C++ library that can be linked without Python. That could be interesting for readers interested in implementing native machine-learning applications, but the repository describes the C++ interface as subject to change. Familiar syntax and support for PyTorch checkpoint format are not evidence that arbitrary PyTorch code will work unchanged.

## What the speed comparisons and installation support really say

<figure class="section-figure">
  <img src="/images/raxis-pytorch-core-learning-library-section-03.svg" alt="Selected developer GPU training comparisons on RTX 5070 Ti: GPT-2 fine-tune 29 vs 27 seconds, vision transformer 10.8 vs 9.8 minutes, ResNet-9 3.6 vs 2.0 minutes." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Reported whole-training-run results from the Raxis repository under its stated RTX 5070 Ti and TF32 configuration. Times have different units by task.</figcaption>
</figure>

The developer has published several benchmarks. In the repository's comparison on an RTX 5070 Ti using CUDA 13.0, a 20-iteration GPT-2 fine-tuning test took 29 seconds in Raxis versus 27 seconds in PyTorch, and both reported a validation loss of 3.273. A vision transformer fine-tuning example took 10.8 minutes versus 9.8 minutes. The ResNet-9 test took 3.6 minutes versus 2.0 minutes, reflecting in part the project's decision not to use cuDNN.

These are the creator's results in selected configurations, not independent tests or evidence of broad performance parity. The larger difference on the convolutional network is a useful reminder that one favorable performance number cannot be applied to every neural-network architecture.

The repository lists Python 3.10 through 3.14 wheels for 64-bit Windows on x86, Linux x86-64 or aarch64 and Apple Silicon macOS 14 or newer. The supported GPU add-ons target NVIDIA CUDA 12 or 13 on Windows and Linux x86-64 with the stated compatible drivers. The CPU package is the appropriate starting point for machines without compatible NVIDIA graphics, including typical Intel integrated-GPU laptops.

An interested developer should start with a small example in an isolated Python environment and compare its output against the documented PyTorch equivalent. Jurvix has not run these tests. Raxis's main achievement is making a meaningful subset of a modern tensor library approachable enough to inspect, while its alpha status gives users a clear reason to keep existing production workloads on established tooling.

*Cover: AI-generated editorial illustration by Jurvix.*

## Sources

- [Raxis project repository and benchmarks](https://github.com/pgmesa/raxis)
- [Creator's Rebuilding PyTorch series](https://blog.pgmesa.com/series/rebuilding-pytorch/)
