---
title: "Understanding Diffusion Math"
topic: "Computer Vision"
last_updated: "2024-03-19"
seo:
  page_description: "A technical reference on the mathematics and processes behind Diffusion Models."
---
# Understanding Diffusion Math

Diffusion models generate images by reversing a noise process. Here is a high-level overview of the mechanics.

## The Forward Process (Adding Noise)
We start with a real image ($x_0$). Over $T$ steps, we add small amounts of Gaussian noise. By step $T$ (often $T=1000$), the image $x_T$ is indistinguishable from pure random noise. This process is defined mathematically as a Markov chain.

## The Reverse Process (Denoising)
The neural network (usually a U-Net architecture) is trained to predict the noise added at step $t-1$ given the noisy image at step $t$.
By starting with pure noise and repeatedly subtracting the predicted noise, the model generates a novel image.

## Latent Diffusion
Applying this process directly to high-resolution pixels is computationally expensive. **Latent Diffusion** (used by Stable Diffusion) compresses the image into a smaller "latent space," performs the diffusion process there, and then decodes it back to pixel space. This makes generation fast enough to run on consumer GPUs.
