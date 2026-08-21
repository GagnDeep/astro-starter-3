---
title: "Understanding Precision and Recall"
topic: "Machine Learning Fundamentals"
last_updated: "2024-03-25"
seo:
  page_description: "A guide to understanding precision, recall, and the F1 score in classification models."
---
# Understanding Precision and Recall

When evaluating a classification model, simple accuracy is often misleading, especially with imbalanced datasets. We use Precision and Recall instead.

## Definitions
- **Precision:** Out of all the positive predictions the model made, how many were actually positive? (True Positives / (True Positives + False Positives)). High precision means fewer false alarms.
- **Recall:** Out of all the actual positive cases in the dataset, how many did the model correctly identify? (True Positives / (True Positives + False Negatives)). High recall means fewer missed cases.

## The Trade-off
Often, increasing precision decreases recall, and vice versa. The **F1 Score** is the harmonic mean of precision and recall, providing a single metric that balances both concerns.
