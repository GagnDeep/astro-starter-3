---
title: "Memory in AI Agents"
topic: "Agents and Tool Use"
last_updated: "2024-04-01"
seo:
  page_description: "How to implement short-term and long-term memory in AI agents."
---
# Memory in AI Agents

For an AI agent to be useful over time, it needs memory.

## Short-term Memory
This is the immediate [Context Window](/glossary/term-3). It contains the current conversation history. As the conversation grows, older messages are dropped or summarized to stay within the token limit.

## Long-term Memory
This relies on external storage, typically a [Vector Database](/glossary/term-23).
- When the agent learns a new fact about the user, it stores it as an embedding in the database.
- On future interactions, the agent queries the database to retrieve relevant past facts and injects them into the short-term memory (a RAG approach).
