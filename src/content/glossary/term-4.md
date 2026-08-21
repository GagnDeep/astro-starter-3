---
title: "Diffusion Model"
short_definition: "A class of generative AI models that create images by gradually removing noise from a random signal."
seo:
  page_description: "What is a diffusion model? Learn how AI generates images using noise."
---
# Diffusion Model

**Diffusion models** are the technology powering modern AI image generators like DALL-E, Midjourney, and Stable Diffusion.

## The Process
They work via a two-step process:
1. **Forward Diffusion:** The model takes a clean image and systematically adds Gaussian noise to it over many steps until the image is completely unrecognizable (pure noise).
2. **Reverse Diffusion:** The model learns to reverse this process. It takes pure noise and, often guided by a text prompt, gradually denoises it step-by-step until a coherent image emerges.

This approach has proven to produce highly detailed and creative outputs compared to older generative models like GANs.
