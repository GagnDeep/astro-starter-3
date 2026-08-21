---
title: "Function Calling and APIs"
topic: "Agents and Tool Use"
last_updated: "2024-03-21"
seo:
  page_description: "How to implement function calling in LLMs for agentic behavior."
---
# Function Calling and APIs

Function calling is the bridge between text generation and taking action in the real world. It is the core of [Agents and Tool Use](/topics/topic-8).

## The Implementation
When making an API request to a model (like OpenAI's GPT-4 or Anthropic's Claude 3), you pass the user's prompt alongside a JSON schema defining the functions your application has available.

```json
{
  "name": "get_weather",
  "description": "Get the current weather for a location.",
  "parameters": {
    "type": "object",
    "properties": {
      "location": { "type": "string" }
    }
  }
}
```

If the user asks "What's the weather in London?", the model recognizes it needs the tool. Instead of returning text, it returns a structured JSON object: `{"name": "get_weather", "arguments": "{\"location\": \"London\"}"}`.

Your application parses this JSON, runs the actual API call to a weather service, and feeds the result back to the model.
