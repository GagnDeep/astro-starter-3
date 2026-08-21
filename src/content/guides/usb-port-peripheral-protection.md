---
title: "USB Port & Peripheral Hardening Guide: Defense Against Juice Jacking"
target_os: "GrapheneOS / AOSP"
difficulty: "Beginner"
time_minutes: 5
summary: "How to configure USB peripheral restrictions and disable USB data lines while charging to prevent hardware forensic extraction boxes (Cellebrite) and Juice Jacking."
prerequisites:
  - "GrapheneOS / Android 12+ device"
primary_sources:
  - name: "GrapheneOS USB Port Control Documentation"
    url: "https://grapheneos.org/features#usb-port-control"
    date: "February 2025"
seo:
  page_description: "Guide to USB port protection and peripheral hardening. Configure USB data line restriction when locked to block Cellebrite forensic extraction."
---

## GrapheneOS Dynamic USB Port Restriction

1. Go to **Settings > Security > USB Peripherals**.
2. Select **Deny new USB peripherals when locked** or **Deny new USB peripherals completely**.
3. When locked, the USB-C controller completely disables data lines, allowing power transfer only!
