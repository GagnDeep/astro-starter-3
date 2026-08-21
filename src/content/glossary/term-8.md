---
title: "Hallucination"
short_definition: "When an AI model generates false, fabricated, or nonsensical information confidently."
seo:
  page_description: "Understanding AI hallucinations and why Large Language Models make things up."
---
# Hallucination

In the context of artificial intelligence, a **hallucination** occurs when an AI model (particularly a Large Language Model) confidently outputs information that is factually incorrect, completely fabricated, or ungrounded in the provided source material.

## Why does it happen?
LLMs do not have a concept of "truth" or "facts" in the human sense. They are essentially highly advanced autocomplete engines predicting the next most likely token based on statistical patterns in their training data. If a model lacks information, it will still try to complete the pattern, often fabricating plausible-sounding but false details.

## Mitigation
Techniques like RAG (Retrieval-Augmented Generation) are used to ground the model by providing verified facts within the context window. Understanding how to manage the context window is critical here—use our [Context Calculator](/tools/context-calculator) to see how much grounding data you can provide.
