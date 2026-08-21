---
title: "Running Local Models with Ollama"
topic: "Open Source Models"
last_updated: "2024-03-23"
seo:
  page_description: "A practical guide to running open-source LLMs locally using Ollama."
---
# Running Local Models with Ollama

Ollama is a popular open-source tool that drastically simplifies running Large Language Models locally on macOS, Linux, and Windows.

## The Architecture
Ollama bundles the model weights, configuration, and a highly optimized inference engine (llama.cpp) into a single, manageable package (a Modelfile). It abstracts away complex dependencies like CUDA or PyTorch.

## Quantization
To run models on consumer hardware, Ollama heavily utilizes [Quantization](/glossary/term-17). For example, a 7B parameter model in float16 requires ~14GB of RAM. The 4-bit quantized version requires only ~4GB of RAM, making it runnable on standard laptops.

Local models are excellent for privacy and cost, but they have smaller [Context Windows](/glossary/term-3) than cloud models. Use our [Context Calculator](/tools/context-calculator) to manage payloads.
