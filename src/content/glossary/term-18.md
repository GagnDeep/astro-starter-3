---
title: "Retrieval-Augmented Generation (RAG)"
short_definition: "An architecture that connects an LLM to a database to fetch factual context before generating a response."
seo:
  page_description: "What is RAG? Learn how to ground LLMs in factual data."
---
# Retrieval-Augmented Generation (RAG)

**Retrieval-Augmented Generation (RAG)** is an architecture designed to solve the [Hallucination](/glossary/term-8) problem and allow LLMs to access private or up-to-date information.

## The RAG Pipeline
1. **Retrieve:** A user asks a question. The system searches a database (often a vector database using [Embeddings](/glossary/term-5)) for documents relevant to the question.
2. **Augment:** The system takes the retrieved documents and injects them into the model's [Context Window](/glossary/term-3) alongside the user's original question.
3. **Generate:** The LLM reads the provided documents and generates a response based *only* on that factual context.
