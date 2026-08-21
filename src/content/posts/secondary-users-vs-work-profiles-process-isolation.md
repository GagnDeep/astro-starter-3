---
title: "Secondary Users vs Work Profiles: Process Isolation Comparison"
date: "2025-01-25"
reading_time_min: 9
author: "mostprivatephone.com Security Editorial Team"
summary: "Comparing Android Secondary User Profiles with Work Profiles (Shelter/Island) for multi-tenant process and encryption key isolation."
tags: ["User Profiles", "Work Profiles", "Process Isolation", "GrapheneOS"]
related_devices: ["pixel-9-pro-xl", "pixel-8a"]
related_concepts: ["aosp-security-model"]
seo:
  page_description: "Technical comparison of Secondary Users vs Work Profiles on Android. Understand distinct encryption keys, memory isolation, and performance."
---

## Key Differences

- **Work Profiles (Shelter/Island)**: Share the same primary user encryption key and same running Linux session. Isolation is purely permission-based.
- **Secondary User Profiles**: Generate a completely distinct Credential Encrypted (CE) storage key and run in separate process domains.

---

## Internal Links
- Read our guide on [Secondary Profile Setup](/guides/secondary-profile-process-isolation)
- Read the [AOSP Security Model Concept](/concepts/aosp-security-model)
- Explore the [Pixel 9 Pro XL Review](/devices/pixel-9-pro-xl)
- Check our [Interactive Threat Model Quiz](/tools/threat-model-quiz)
