---
title: "PEFT vs. Full Fine-Tuning"
topic: "Model Fine-tuning"
last_updated: "2024-03-30"
seo:
  page_description: "Comparing Parameter-Efficient Fine-Tuning (PEFT) with full model fine-tuning."
---
# PEFT vs. Full Fine-Tuning

When customizing a model, you must choose between updating all parameters or using PEFT techniques like LoRA.

## Full Fine-Tuning
- **Pros:** Maximum adaptability. Can radically change the model's fundamental knowledge and behavior.
- **Cons:** Requires massive GPU clusters. Very expensive and slow. Prone to catastrophic forgetting (where the model forgets its pre-trained knowledge).

## PEFT (e.g., LoRA)
- **Pros:** Can be trained on a single consumer GPU. Fast and cheap. Less prone to catastrophic forgetting.
- **Cons:** May not absorb entirely new, complex factual domains as effectively as full fine-tuning.

For most practical applications, PEFT is the recommended approach.
