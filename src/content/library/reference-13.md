---
title: "Chunking Strategies for RAG"
topic: "Retrieval-Augmented Generation (RAG)"
last_updated: "2024-03-27"
seo:
  page_description: "Reference on different text chunking strategies for embedding and retrieval."
---
# Chunking Strategies for RAG

Before you can embed a document for a RAG system, you must "chunk" it into smaller pieces. The strategy you choose drastically impacts retrieval quality.

## Strategies
1. **Fixed-Size Chunking:** Splitting text every N characters or tokens. Simple, but can cut sentences in half, destroying context.
2. **Recursive Character Chunking:** Attempts to split by paragraphs (`\n\n`), then by sentences (`\n`), then by words, to respect natural breaks in language.
3. **Semantic Chunking:** Uses smaller embedding models to analyze sentences and group them based on semantic similarity, creating dynamic chunk sizes based on meaning.

Always implement an overlap (e.g., 200 token chunks with a 20 token overlap) to ensure context isn't lost at the boundaries.
