---
title: "Wi-Fi & Bluetooth MAC Address Randomisation: Protocol Protections"
threat_level: "Medium"
category: "Network Privacy"
summary: "How modern Android randomises Media Access Control (MAC) addresses during network probes and active connections to prevent physical location tracking."
primary_sources:
  - name: "AOSP MAC Randomization Documentation"
    url: "https://source.android.com/docs/core/connect/wifi-mac-randomization"
    date: "February 2025"
  - name: "GrapheneOS Wi-Fi Privacy Architecture"
    url: "https://grapheneos.org/features#wifi-privacy"
    date: "February 2025"
seo:
  page_description: "Technical review of MAC address randomisation on modern Android and GrapheneOS. Explains probe request randomisation, per-SSID MACs, and DHCP hostname leakage."
---

## Wi-Fi Tracking Mechanism

When a smartphone has Wi-Fi enabled, it constantly broadcasts **Probe Request frames** searching for known Wi-Fi networks. Commercial location analytics companies install Wi-Fi sensors in shopping centers, airports, and cities to log unique MAC addresses and track individual movement.

---

## Technical Defenses in GrapheneOS

1. **Non-Persistent MAC Randomisation**: Generates a completely new random MAC address for every single Wi-Fi probe request and connection attempt.
2. **Per-SSID MAC Persistence**: Generates distinct MAC addresses per network to prevent cross-location tracking.
3. **DHCP Hostname Suppression**: Removes device model names (e.g., "Pixel-9") from DHCP requests.
