---
title: "LoRA: Low-Rank Adaptation"
topic: "Model Fine-tuning"
last_updated: "2024-03-20"
seo:
  page_description: "Reference guide to LoRA and parameter-efficient fine-tuning (PEFT)."
---
# LoRA: Low-Rank Adaptation

Fine-tuning a massive model (like a 70B parameter LLM) requires updating all 70 billion weights, which is computationally prohibitive for most. **LoRA** solves this via Parameter-Efficient Fine-Tuning (PEFT).

## How LoRA Works
Instead of updating the original, massive weight matrices, LoRA freezes them. It then injects much smaller, low-rank matrices into the architecture and only trains those.

- **Rank ($r$):** The hyperparameter that determines the size of the injected matrices. A lower rank means fewer parameters to train, saving memory, but potentially capturing less complex domain knowledge.
- **Merging:** After training, the small LoRA matrices can be mathematically merged back into the original weights for inference, resulting in zero added latency.

Because LoRA files are tiny (often a few megabytes), you can train multiple LoRAs for different tasks and swap them out on the fly.
