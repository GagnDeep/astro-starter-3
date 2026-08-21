---
title: "Network Permission Management: Blocking App Internet Access"
target_os: "GrapheneOS"
difficulty: "Beginner"
time_minutes: 5
summary: "How to revoke internet access for offline apps (calculators, photo editors, local note takers) using GrapheneOS per-app network toggles."
prerequisites:
  - "GrapheneOS installed phone"
primary_sources:
  - name: "GrapheneOS Network Permission Feature"
    url: "https://grapheneos.org/features#network-permission"
    date: "February 2025"
seo:
  page_description: "Guide to revoking app network access on GrapheneOS. Block offline tools, local utilities, and camera apps from reaching the internet."
---

## Step-by-Step Revocation

1. Long-press an application icon and tap **App Info** (or go to **Settings > Apps > See all apps**).
2. Tap **Permissions**.
3. Tap **Network** and select **Don't allow**.
4. The operating system kernel will now drop all socket connections attempted by this app, ensuring zero telemetry or ad downloads!
