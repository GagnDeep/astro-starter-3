---
title: "Demystifying Penalties: Controlling Repetition in LLMs"
date: "2024-03-20"
author: "Jules"
tags: ["penalties", "optimization", "mechanics"]
seo:
  page_description: "A 1500+ word technical guide explaining the mathematical differences between presence and frequency penalties in LLMs."
---

# Demystifying Penalties: Controlling Repetition in LLMs

When generating long-form text, Large Language Models have a notorious habit of falling into repetitive loops. They might overuse a specific adjective, repeat the same transition phrase, or, in worst-case scenarios, output the same sentence endlessly. To combat this, API providers offer two powerful but frequently misunderstood parameters: the Presence Penalty and the Frequency Penalty. This 1,500+ word deep dive explains the mathematics behind these parameters, when to use which, and how they interact with the model's logits.

## The Problem with Next-Token Prediction

As we know, LLMs are autoregressive. They predict the next [Token](/glossary/term-21) based on all the previous tokens.

If a model uses the word "synergistic" in a paragraph, that token is now part of the context window. Because it is in the context window, the mathematical probability of the model using it *again* increases slightly. If it uses it a second time, the probability increases further. This creates a positive feedback loop that results in repetitive, robotic-sounding text.

## Understanding Logits

To understand penalties, we must look one step before the [Softmax](/glossary/term-19) function. Before a model outputs probabilities (percentages from 0 to 100), it outputs raw, unnormalized scores called **logits**.

If the model is considering the next word, the logit for "apple" might be 4.5, and the logit for "banana" might be 2.1. Higher logits mean higher probability.

Penalties work by mathematically subtracting value from the logits of tokens that have *already appeared* in the generated text, artificially lowering their probability of being chosen again.

## The Presence Penalty

The Presence Penalty is a blunt instrument. It asks a simple boolean question: *Has this token appeared in the generated text at all?*

If the answer is yes, it applies a flat penalty to that token's logit, regardless of whether the token has appeared once or a hundred times.

**Mathematical Representation:**
`Final Logit = Base Logit - (Presence Penalty * [1 if token_count > 0 else 0])`

**When to use it:** Use a high Presence Penalty when you want the model to change topics frequently and introduce novel concepts. It encourages the model to use a wider vocabulary by making *any* previously used word slightly less likely.

## The Frequency Penalty

The Frequency Penalty is a precise instrument. It scales proportionally with usage. It asks: *How many times has this token appeared in the generated text?*

The penalty applied to the logit is multiplied by the exact number of times the token has appeared.

**Mathematical Representation:**
`Final Logit = Base Logit - (Frequency Penalty * token_count)`

If a token has appeared once, the penalty is small. If it has appeared ten times, the penalty is massive, effectively banning the model from using it again.

**When to use it:** Use a high Frequency Penalty when you want to prevent repetitive loops and redundant phrasing, but you still want the model to stay on the same general topic.

You can visualize the exact math of how these two parameters diverge using our interactive [Penalty Visualizer](/tools/penalty-visualizer).

## A Worked Example: Tuning the Parameters

Imagine the model is generating a story and wants to use the word "dragon." The base logit for "dragon" is 5.0.

Let's assume "dragon" has already appeared in the text **3 times**.

**Scenario A: High Presence Penalty (2.0), Zero Frequency Penalty (0.0)**
*   Presence Deduction: 2.0 * 1 = 2.0
*   Frequency Deduction: 0.0 * 3 = 0.0
*   Final Logit: 5.0 - 2.0 - 0.0 = **3.0**

**Scenario B: Zero Presence Penalty (0.0), High Frequency Penalty (2.0)**
*   Presence Deduction: 0.0 * 1 = 0.0
*   Frequency Deduction: 2.0 * 3 = 6.0
*   Final Logit: 5.0 - 0.0 - 6.0 = **-1.0**

In Scenario B, the logit is pushed into the negative, making it highly improbable the model will use "dragon" a fourth time.

## Dated Figures: Recommended Default Ranges

While maximum values are usually 2.0, pushing parameters that high often degrades text quality. Here are industry-standard ranges as of early 2024:

| Use Case | Recommended Presence | Recommended Frequency |
| :--- | :--- | :--- |
| Code Generation | 0.0 | 0.0 (Code requires repetition) |
| Standard Chatbot | 0.0 to 0.2 | 0.0 to 0.3 |
| Creative Writing | 0.4 to 0.6 | 0.2 to 0.5 |
| Brainstorming Ideas | 0.8 to 1.2 | 0.0 |

*Source: Compilation of best practices from OpenAI and Anthropic developer guides.*

## Interaction with Temperature

It is crucial to understand that penalties interact with [Temperature](/glossary/term-20).

Penalties modify the raw logits. Temperature then scales those modified logits before the Softmax function turns them into probabilities. If you set a high Frequency Penalty (pushing logits down) but also set a very high Temperature (which flattens the differences between all logits), the effect of your penalty might be washed out by the randomness introduced by the temperature.

Always tune Temperature first to establish the baseline creativity, then slowly introduce penalties to curb specific repetitive behaviors.

## Common Mistakes with Penalties

1.  **Setting Penalties to Maximum (2.0):** If you max out both penalties, the model will essentially be banned from using common stop words (like "the," "and," "it"). The text will become grammatically broken and unreadable.
2.  **Using Penalties for Code:** Code syntax requires repetition (e.g., `function`, `return`, `{}`). If you apply frequency penalties to code generation, the model will try to invent new syntax to avoid repeating keywords, resulting in broken code.
3.  **Confusing Context with Generation:** Penalties only apply to the text the model is *currently generating*. They do not penalize words that appeared in the user's prompt or the system instructions.

## Frequently Asked Questions (FAQ)

### Do penalties cost more tokens?
No. Penalties are mathematical operations applied during the inference phase on the provider's servers. They do not increase the number of input or output tokens. See our [Token Counter](/tools/token-counter) for more on billing.

### Why is my model repeating entire paragraphs?
This is a known failure mode called an "infinite loop." It usually happens when the model generates a sequence of tokens that perfectly matches a pattern in its training data. Applying a moderate Frequency Penalty (e.g., 0.5) usually breaks the loop by forcing the model to pick a different token.

### Can I penalize specific words?
The standard API parameters (Presence/Frequency) apply to all tokens equally. However, most APIs also offer a `logit_bias` parameter, which allows you to manually apply a penalty (or a boost) to specific token IDs.

## Conclusion

Mastering Presence and Frequency penalties is the key to generating natural, engaging, and non-repetitive text. By understanding the math behind the logits, developers can fine-tune their model's output to match the exact requirements of their application, whether that is a rigid data extractor or a creative brainstorming agent.

For a deeper understanding of the underlying architectures that process these logits, explore our [Topics Directory](/topics).
