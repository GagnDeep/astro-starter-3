---
title: "Convolutional Neural Networks (CNNs)"
topic: "Computer Vision"
last_updated: "2024-03-29"
seo:
  page_description: "Reference on CNN architecture and image processing."
---
# Convolutional Neural Networks (CNNs)

**CNNs** are the classic deep learning architecture for image processing. They are designed to automatically and adaptively learn spatial hierarchies of features from images.

## Architecture
- **Convolutional Layers:** Apply filters (kernels) to the input image to create feature maps (e.g., detecting edges, then textures, then shapes).
- **Pooling Layers:** Downsample the feature maps, reducing the computational load and providing spatial invariance (recognizing a cat whether it's in the top left or bottom right of the image).
- **Fully Connected Layers:** At the end of the network, the 2D feature maps are flattened into a 1D vector to perform the final classification.
