---
title: "Metadata Leakage in Mobile Messaging: Traffic & EXIF Analysis"
threat_level: "High"
category: "Data Privacy"
summary: "How photo EXIF tags, push notification metadata, IP address headers, and cellular timestamps compromise user anonymity even when using end-to-end encryption."
primary_sources:
  - name: "Signal Privacy & Metadata Minimization Documentation"
    url: "https://signal.org/blog/looking-back-on-a-decade-of-privacy/"
    date: "February 2025"
seo:
  page_description: "Technical guide to metadata leakage. Learn how EXIF data, push notification servers, and IP headers expose identities despite end-to-end encryption."
---

## What is Metadata Leakage?

While End-to-End Encryption (E2EE) protects the **content** of your communications, **metadata** reveals who you speak to, when, from where, and using what device hardware.

### Common Metadata Vectors
1. **Photo EXIF Metadata**: Embedded GPS coordinates, camera serial numbers, and capture timestamps in camera photos.
2. **Push Notification Services (FCM / APNs)**: Google or Apple push servers logging connection IP addresses when delivering notifications.
3. **App Storage Databases**: Unencrypted SQLite databases stored locally on non-hardened devices.
