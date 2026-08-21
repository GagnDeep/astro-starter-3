---
title: "Softmax"
short_definition: "A mathematical function that converts a vector of numbers into a probability distribution."
seo:
  page_description: "Understanding the Softmax function in neural network outputs."
---
# Softmax

The **Softmax** function is typically used in the final layer of a neural network classifier. It takes a vector of raw scores (called logits) and normalizes them into a probability distribution consisting of probabilities proportional to the exponentials of the input numbers.

In Large Language Models, Softmax is used to determine the probability of the next token.

The [Temperature](/glossary/term-20) parameter is applied directly to the logits before the Softmax function is calculated. You can see this math in action in our [Temperature Demo](/tools/temperature-demo).
