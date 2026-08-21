---
title: "Sandboxed Google Play Services Hardening Guide"
target_os: "GrapheneOS"
difficulty: "Intermediate"
time_minutes: 10
summary: "How to safely install and restrict Sandboxed Google Play Services on GrapheneOS to preserve battery life and block telemetry."
prerequisites:
  - "GrapheneOS installed device"
primary_sources:
  - name: "GrapheneOS Usage Guide for Sandboxed Play"
    url: "https://grapheneos.org/usage#sandboxed-google-play"
    date: "February 2025"
seo:
  page_description: "Hardening guide for Sandboxed Google Play Services on GrapheneOS. Learn how to toggle permissions, manage Google Play Store, and isolate FCM push."
---

## Installation & Hardening Steps

1. Open the **Apps** app on GrapheneOS.
2. Tap **Google Play Services** and click **Install** (installs Play Services, Play Store, and Google Services Framework as standard unprivileged apps).
3. Navigate to **Settings > Apps > Sandboxed Google Play**.
4. Disable **Google Location Accuracy** (prevents location telemetry).
5. Grant location or notification permissions only on an as-needed basis.
