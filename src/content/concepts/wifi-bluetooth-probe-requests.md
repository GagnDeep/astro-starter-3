---
title: "Wi-Fi & Bluetooth Probe Requests: Passive Location Surveillance"
threat_level: "Medium"
category: "Network Privacy"
summary: "How background Wi-Fi and Bluetooth LE beacon broadcasts expose physical location history and how to enforce radio quietness."
primary_sources:
  - name: "GrapheneOS Radio Security Features"
    url: "https://grapheneos.org/features#hardware-controls"
    date: "February 2025"
seo:
  page_description: "Guide to Wi-Fi and Bluetooth LE probe request tracking. Learn how passive tracking sensors log devices and how to enforce radio quietness."
---

## Passive Probe Request Surveillance

When Wi-Fi or Bluetooth is enabled, smartphones broadcast passive beacon frames containing hardware information and previously remembered network SSIDs.

### Technical Defenses
1. **Disable Wi-Fi & Bluetooth Scanning**: Stop AOSP background location services from scanning radios when toggled off.
2. **Auto-Turn Off Radios**: Automatically power down Wi-Fi and Bluetooth when disconnected for 10+ minutes (GrapheneOS feature).
3. **BLE Address Randomization**: Rotating Bluetooth LE advertiser addresses every 15 minutes.
