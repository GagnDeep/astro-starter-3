---
title: "Advanced Prompting Strategies"
topic: "Prompt Engineering"
last_updated: "2024-03-16"
seo:
  page_description: "Reference guide for advanced prompt engineering techniques, including Chain of Thought and ReAct."
---
# Advanced Prompting Strategies

Basic prompting involves asking a question. Advanced prompting involves structuring the input to guide the model's reasoning process.

## 1. Few-Shot Prompting
Providing examples in the prompt drastically improves output formatting.
```text
Classify the sentiment:
Text: I love this product!
Sentiment: Positive

Text: This is terrible.
Sentiment: Negative

Text: The battery life is okay, but it gets hot.
Sentiment:
```

## 2. Chain of Thought (CoT)
Adding "Let's think step by step" forces the model to generate its reasoning process before outputting the final answer. Because models generate tokens sequentially, outputting the reasoning steps acts as a scratchpad, reducing mathematical and logical errors.

## 3. ReAct (Reasoning and Acting)
Used in Agentic workflows (see [Agents and Tool Use](/topics/topic-8)), ReAct prompts the model to output a thought, followed by an action (like calling an API), followed by an observation of the result.

Remember that complex prompts consume more tokens. Use our [Token Counter](/tools/token-counter) to optimize your inputs.
