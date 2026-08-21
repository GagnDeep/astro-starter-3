---
title: "The Role of System Prompts"
topic: "Prompt Engineering"
last_updated: "2024-03-26"
seo:
  page_description: "How to write effective system prompts to control AI behavior and persona."
---
# The Role of System Prompts

In modern LLM API structures, inputs are divided into roles: `system`, `user`, and `assistant`. The System Prompt is the invisible hand guiding the model's behavior.

## Best Practices
- **Define the Persona:** "You are an expert software engineer specializing in Python."
- **Set Output Constraints:** "Never use markdown formatting. Output strictly in JSON."
- **Establish Boundaries:** "If you do not know the answer, say 'I don't know'. Do not guess."

System prompts are processed first and carry significant weight in the model's attention mechanism. However, they still consume tokens. Use our [Token Counter](/tools/token-counter) to measure them.
