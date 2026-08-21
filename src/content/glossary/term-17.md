---
title: "Quantization"
short_definition: "A technique to reduce the memory and computational footprint of a model by using lower-precision math."
seo:
  page_description: "Learn about quantization and how it makes AI models smaller and faster."
---
# Quantization

**Quantization** is a method used to make neural networks run faster and use less memory, making it possible to run large models on consumer hardware (like laptops or phones).

## How it works
Normally, neural network parameters are stored as 32-bit floating-point numbers (float32). Quantization reduces this precision—down to 16-bit, 8-bit, or even 4-bit numbers.
While this slightly reduces the accuracy of the model, the memory savings are immense. An 8-bit quantized model takes up roughly one-quarter the RAM of the original float32 model.
