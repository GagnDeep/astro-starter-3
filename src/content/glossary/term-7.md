---
title: "Generative Adversarial Network (GAN)"
short_definition: "An AI architecture consisting of two networks—a generator and a discriminator—competing against each other."
seo:
  page_description: "Learn about GANs, the architecture where two neural networks compete to create realistic data."
---
# Generative Adversarial Network (GAN)

A **Generative Adversarial Network (GAN)** is a class of machine learning frameworks designed by Ian Goodfellow in 2014. It involves two distinct neural networks pitted against each other in a zero-sum game.

## The Generator and the Discriminator
1. **The Generator:** Its job is to create fake data (e.g., images) that looks as realistic as possible.
2. **The Discriminator:** Its job is to look at a mix of real data and fake data from the generator and guess which is which.

As they train together, the discriminator gets better at spotting fakes, which forces the generator to create increasingly realistic fakes to fool the discriminator.

While diffusion models have largely overtaken GANs for image generation, GANs are still used for video generation and deepfakes.
