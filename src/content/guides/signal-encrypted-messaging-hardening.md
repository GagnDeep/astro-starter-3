---
title: "Signal Encrypted Messenger Hardening Guide"
target_os: "Android / GrapheneOS"
difficulty: "Intermediate"
time_minutes: 10
summary: "How to configure Signal PIN registration locks, sealed sender, proxy routing, and disappearing messages for maximum privacy."
prerequisites:
  - "Signal app installed"
primary_sources:
  - name: "Signal Official Safety & Security Docs"
    url: "https://support.signal.org/hc/en-us/categories/360000674192-Security"
    date: "February 2025"
seo:
  page_description: "Hardening guide for Signal Messenger. Configure registration lock, Proxy servers, sealed sender, and screen lock features."
---

## Key Settings to Change Immediately

1. **Enable Registration Lock**: Settings > Account > Registration Lock (ON).
2. **Enable Screen Lock**: Settings > Privacy > Screen Lock (ON).
3. **Set Default Disappearing Messages**: Settings > Privacy > Disappearing Messages (1 day / 1 week).
4. **Enable Always Relay Calls**: Settings > Privacy > Advanced > Always Relay Calls (routes IP through Signal servers).
