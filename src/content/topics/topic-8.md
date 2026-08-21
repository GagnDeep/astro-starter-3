---
title: "Agents and Tool Use"
seo:
  page_description: "How to build autonomous AI agents that can use external tools and APIs."
---
# Agents and Tool Use

An AI "Agent" is a system where an LLM is given a goal and the ability to use external tools to accomplish that goal iteratively.

## How it works
Instead of just responding with text, the model responds with a JSON payload indicating a tool it wants to use (e.g., a web search or a calculator). The system executes the tool and feeds the result back to the LLM.

This loop continues until the LLM determines it has enough information to fulfill the user's request.
