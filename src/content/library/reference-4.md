---
title: "RLHF: Reinforcement Learning from Human Feedback"
topic: "AI Safety and Alignment"
last_updated: "2024-03-18"
seo:
  page_description: "How RLHF is used to align LLMs with human preferences."
---
# Reinforcement Learning from Human Feedback (RLHF)

RLHF is the technique that turned raw LLMs into helpful, conversational assistants like ChatGPT.

## The 3-Step Process
1. **Supervised Fine-Tuning (SFT):** Human labelers write prompts and the ideal, high-quality responses. The model is fine-tuned on this dataset to learn the basic format of a helpful assistant.
2. **Reward Model Training:** The SFT model generates multiple responses to a single prompt. Human labelers rank these responses from best to worst. A second model (the Reward Model) is trained on these rankings to predict human preference.
3. **Reinforcement Learning:** The original model generates responses, the Reward Model scores them, and an algorithm called PPO (Proximal Policy Optimization) updates the original model's weights to maximize the reward score.

This process is critical for [Alignment](/glossary/term-25), ensuring the model is helpful, honest, and harmless.
