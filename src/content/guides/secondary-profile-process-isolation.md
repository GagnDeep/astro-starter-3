---
title: "Secondary User Profiles Guide: Multi-Compartment Threat Isolation"
target_os: "GrapheneOS / AOSP"
difficulty: "Intermediate"
time_minutes: 15
summary: "How to isolate sensitive apps, work tools, and social media into separate Android secondary user profiles with distinct encryption keys."
prerequisites:
  - "Android 13+ or GrapheneOS device"
primary_sources:
  - name: "GrapheneOS User Profile Security Guide"
    url: "https://grapheneos.org/features#user-profiles"
    date: "February 2025"
seo:
  page_description: "Hardening guide for secondary user profiles on Android and GrapheneOS. Explains process isolation, distinct encryption keys, and profile switching."
---

## Why Use Secondary Profiles?

Secondary user profiles provide complete OS-level process and filesystem isolation. Apps running in Profile B cannot detect, inspect, or communicate with apps running in Profile A.

### Step-by-Step Setup
1. Navigate to **Settings > System > Multiple Users**.
2. Tap **Add User** and name the compartment (e.g., "Financial", "Untrusted Social", "Travel").
3. Set a distinct PIN/Passphrase for the new profile. This creates an entirely separate CE (Credential Encrypted) storage key!
