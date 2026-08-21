---
title: "Cosine Similarity"
topic: "Embeddings and Vector Search"
last_updated: "2024-04-02"
seo:
  page_description: "Mathematical reference for Cosine Similarity in vector search."
---
# Cosine Similarity

**Cosine Similarity** is the most common metric used to measure how similar two document embeddings are, regardless of their size.

## The Math
It measures the cosine of the angle between two non-zero vectors in a multi-dimensional space.
- A score of 1 means the vectors point in the exact same direction (highly similar).
- A score of 0 means they are orthogonal (unrelated).
- A score of -1 means they point in opposite directions.

Unlike Euclidean distance, which measures the straight-line distance between points, cosine similarity focuses purely on the orientation, making it robust against differences in document length.
