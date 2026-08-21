---
title: "The Architecture of Transformers"
topic: "Large Language Models (LLMs)"
last_updated: "2024-03-15"
seo:
  page_description: "A detailed reference on the Transformer architecture, attention mechanisms, and deep learning foundations."
---
# The Architecture of Transformers

The Transformer architecture, introduced in 2017, is the foundation of modern Large Language Models (LLMs). This reference document breaks down its core components.

## 1. Self-Attention Mechanism
Unlike Recurrent Neural Networks (RNNs) that process data sequentially, Transformers process all tokens simultaneously. They do this using self-attention.
- **Query, Key, Value:** For each token, the model creates a Query, Key, and Value vector.
- **Dot Product:** It computes the dot product of the Query with all Keys to determine how much "attention" the current token should pay to every other token in the sequence.

## 2. Multi-Head Attention
Instead of computing attention once, the model computes it multiple times in parallel (multiple "heads"). This allows the model to capture different types of relationships simultaneously (e.g., grammatical structure in one head, semantic meaning in another).

## 3. Feed-Forward Networks
After the attention layers, the data passes through a standard feed-forward neural network applied independently to each position.

## 4. Positional Encoding
Because Transformers process everything simultaneously, they inherently have no concept of token order. Positional encodings are added to the input embeddings to inject information about the relative or absolute position of the tokens in the sequence.

For practical application, understanding this helps you grasp why [Context Windows](/glossary/term-3) scale quadratically in compute cost. Check our [Context Calculator](/tools/context-calculator) to visualize this limitation.
