---
title: "Evaluating RAG Pipelines"
topic: "Evaluating AI Models"
last_updated: "2024-03-22"
seo:
  page_description: "Frameworks and metrics for evaluating Retrieval-Augmented Generation systems."
---
# Evaluating RAG Pipelines

Evaluating a RAG system requires assessing both the retrieval mechanism and the generation mechanism. Standard frameworks like RAGAS use the "LLM-as-a-judge" approach.

## Key Metrics
1. **Faithfulness:** Is the generated answer derived *only* from the retrieved context? If the model uses outside knowledge, it fails faithfulness (a hallucination).
2. **Answer Relevance:** Does the generated answer directly address the user's question?
3. **Context Precision:** Did the retrieval system pull the correct documents to the top of the search results?
4. **Context Recall:** Did the retrieval system pull *all* the necessary documents to answer the question?

By isolating these metrics, you can determine if a failure is a "search problem" (bad embeddings) or a "generation problem" (bad prompting).
