---
title: "Embeddings and Vector Search"
seo:
  page_description: "Deep dive into vector embeddings and how semantic search works."
---
# Embeddings and Vector Search

Embeddings are the mathematical bridge between human language and machine computation. By converting text into high-dimensional vectors, we can perform math on meaning.

## Semantic Search
Unlike keyword search, which looks for exact string matches, semantic search calculates the distance between vectors (e.g., using Cosine Similarity). This means searching for "puppy" will return documents about "dogs", even if the exact word isn't present.

This is a core component of RAG systems.
