---
title: "Wi-Fi MAC Address Randomization Vulnerabilities & Fixes"
date: "2025-01-15"
reading_time_min: 10
author: "mostprivatephone.com Security Editorial Team"
summary: "Why basic AOSP MAC address randomization fails against persistent local tracking sensors and how GrapheneOS implements non-persistent per-probe MAC randomization."
tags: ["Wi-Fi Privacy", "MAC Randomization", "Network Security", "GrapheneOS"]
related_devices: ["pixel-9-pro", "pixel-8a"]
related_concepts: ["mac-randomisation", "wifi-bluetooth-probe-requests"]
seo:
  page_description: "Technical guide to Wi-Fi MAC address randomization vulnerabilities. Learn how GrapheneOS patches probe request leaks and DHCP hostname leakage."
---

## The Limitations of Stock MAC Randomization

Standard Android randomizes MAC addresses on a per-SSID basis, meaning every time you connect to "CoffeeShop-WiFi", your device presents the same randomized MAC address. While this prevents cross-location tracking across different Wi-Fi networks, local sensors at that specific coffee shop can still track your arrival, departure, and dwell time across multiple days.

---

## GrapheneOS Non-Persistent Randomization

GrapheneOS introduces **Per-Probe Non-Persistent MAC Randomization**:
- **Unique Probe Requests**: Every single Wi-Fi probe request packet uses a brand new, randomly generated MAC address.
- **DHCP Hostname Suppression**: Blocks device hostname strings (e.g., `android-f8a9c2`) from leaking in DHCP handshake packets.

---

## Internal Links
- Read the [MAC Randomisation Concept](/concepts/mac-randomisation)
- Read our guide on [Private DNS Setup](/guides/private-dns-doh-dot-setup)
- Read the [Pixel 9 Pro Review](/devices/pixel-9-pro)
- Explore [Interactive App Alternatives Finder](/tools/app-alternatives)
