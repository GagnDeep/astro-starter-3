---
title: "Duress PIN & Emergency Panic Wipe Setup Guide"
target_os: "GrapheneOS / CalyxOS"
difficulty: "Advanced"
time_minutes: 10
summary: "How to configure duress PINs, maximum failed lockscreen attempt triggers, and emergency panic wipes for high-risk physical coercion scenarios."
prerequisites:
  - "GrapheneOS or CalyxOS device"
primary_sources:
  - name: "GrapheneOS Auto-Reboot & Duress PIN Documentation"
    url: "https://grapheneos.org/features#auto-reboot"
    date: "February 2025"
seo:
  page_description: "Guide to setting up duress PINs and panic wipes. Protect devices from physical duress, forced lockscreen entry, and unauthorized extraction."
---

## Key Configurations

1. **Auto-Reboot Timer**: Settings > Security > Auto reboot (Set to 18 hours or less). Ensures device enters BFU (Before First Unlock) encryption state automatically if unused.
2. **Duress PIN**: Settings > Security > Duress PIN (Configures a secondary PIN that silently triggers immediate device cryptographic key destruction when entered).
