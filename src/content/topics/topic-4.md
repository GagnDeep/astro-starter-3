---
title: "Retrieval-Augmented Generation (RAG)"
seo:
  page_description: "Learn how to build RAG systems to ground LLMs in factual data."
---
# Retrieval-Augmented Generation (RAG)

RAG is the industry standard for preventing model hallucinations and allowing AI to interact with private data.

## The Architecture
A standard RAG pipeline consists of:
1. **Document Loading:** Ingesting PDFs, databases, or web pages.
2. **Chunking & Embedding:** Breaking the text into pieces and converting them to vector embeddings.
3. **Vector Database:** Storing the embeddings for fast retrieval.
4. **Generation:** Injecting the retrieved chunks into the LLM's context window.

Browse the references below for tutorials on setting up vector databases and optimizing chunk sizes.
