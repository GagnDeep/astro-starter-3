---
title: "Context Window"
short_definition: "The maximum amount of text (measured in tokens) an LLM can process in a single interaction."
seo:
  page_description: "Definition of the context window in Large Language Models and why it matters."
---
# Context Window

The **context window** is the "short-term memory" of a Large Language Model (LLM). It represents the maximum number of tokens that the model can process, understand, and generate in a single query.

## Breaking it down
When you interact with a model like GPT-4 or Claude, you aren't just sending your latest prompt; you're typically sending the system prompt, the entire conversation history, *and* your new prompt. All of this must fit within the context window.

If the context window is 8,192 tokens, and your conversation history takes up 8,000 tokens, the model only has 192 tokens left to generate a response before it runs out of space.

You can visualize this constraint interactively using our [Context Calculator](/tools/context-calculator).
