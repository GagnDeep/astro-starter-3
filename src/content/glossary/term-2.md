---
title: "Backpropagation"
short_definition: "The core algorithm used to train neural networks by calculating the gradient of the loss function."
seo:
  page_description: "Learn about backpropagation, the fundamental algorithm used for training neural networks."
---
# Backpropagation

**Backpropagation** (short for "backward propagation of errors") is the fundamental mechanism by which artificial neural networks learn. It is an algorithm used for calculating the gradient of the loss function with respect to the weights in an artificial neural network.

## How it works
1. **Forward Pass:** Input data is passed through the network, layer by layer, until it produces a prediction.
2. **Loss Calculation:** The prediction is compared against the actual target value, and the error (or "loss") is calculated.
3. **Backward Pass:** The algorithm works backwards from the output layer to the input layer, computing how much each weight contributed to the error using the chain rule from calculus.
4. **Weight Update:** The network's weights are adjusted in the opposite direction of the gradient to minimize the error in the future.

This concept is heavily tied to topics covered in our [Machine Learning Fundamentals](/topics/topic-1) guide.
