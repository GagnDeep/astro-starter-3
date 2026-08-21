---
title: "Activation Function"
short_definition: "A mathematical operation applied to a neural network node to determine its output."
seo:
  page_description: "Understand activation functions in neural networks, their types, and why they are crucial for non-linear learning."
---
# Activation Function

In artificial neural networks, the **activation function** of a node defines the output of that node given an input or set of inputs. Without activation functions, a neural network, regardless of how many layers it has, would simply behave like a linear regression model.

## Why are they necessary?
They introduce non-linear properties to the network. Real-world data is inherently non-linear. If we want a network to learn complex patterns—like recognizing a face or translating languages—we need non-linear functions to help the network capture those complexities.

## Common Types
- **ReLU (Rectified Linear Unit):** Currently the most popular. It outputs the input directly if it is positive, otherwise, it outputs zero.
- **Sigmoid:** Maps input values to a range between 0 and 1. Often used for binary classification.
- **Tanh:** Similar to Sigmoid but maps values between -1 and 1.

Check out how these functions affect probabilistic models by exploring our [Temperature Demo](/tools/temperature-demo).
