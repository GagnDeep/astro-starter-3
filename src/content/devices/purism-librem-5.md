---
title: "Purism Librem 5 Review: Pure Linux Smartphone with Hardware Kill Switches"
brand: "Purism"
model: "Librem 5"
price_range: "$1,299 - $1,999"
soc: "NXP i.MX 8M Quad (4x Cortex-A53)"
security_chip: "Smartcard / OpenPGP Hardware Token"
os_support: "PureOS (Mainline Mobile Linux / Phosh)"
hardware_attestation: "None (Software attestation only)"
verified_boot_custom_keys: false
mte_support: false
guaranteed_patch_end: "Rolling Mainline Linux Kernel Support"
rating: 6.5
recommendation_status: "Caution / Unrecommended"
summary: "Features 3 physical hardware kill switches (WiFi/BT, Cellular Baseband, Camera/Mic) and mainline Linux kernel support. High price, short battery life (3-5 hours), heavy thermal throttling, and lack of app sandboxing make it impractical as a daily driver for most users."
downsides:
  - "Extremely poor battery life (3 to 5 hours active screen time)."
  - "Underpowered NXP i.MX 8M Quad CPU leads to severe UI lag."
  - "No Android app sandbox or mobile browser exploit mitigations (runs standard Linux desktop software without isolation)."
  - "High cost ($1,299+)."
anti_recommendation_who: "Do NOT buy if you need a reliable daily driver phone, long battery life, or banking/messaging app compatibility."
primary_source:
  name: "Purism Official Hardware Specifications"
  url: "https://puri.sm/products/librem-5/"
  date: "February 2025"
affiliate_link: "https://shop.puri.sm/shop/librem-5/"
seo:
  page_description: "Honest technical review of Purism Librem 5 Linux phone. Analyzes physical hardware kill switches, PureOS, NXP i.MX8M Quad performance, battery trade-offs, and lack of app sandboxing."
---

## Technical Security & Usability Analysis

The **Purism Librem 5** is a dedicated mobile Linux handheld running **PureOS**. Its defining feature is three physical hardware circuit-breaker switches located on the chassis:
1. **Switch 1**: WiFi & Bluetooth chip power disconnect.
2. **Switch 2**: Cellular baseband modem & GPS power disconnect.
3. **Switch 3**: Cameras & Microphones power disconnect.

### The Threat Model Reality
While physical kill switches offer definitive physical isolation for high-risk dissidents facing physical surveillance, the Librem 5 suffers from severe software and hardware limitations:
- **No App Sandboxing**: Unlike AOSP or GrapheneOS where every app runs in an isolated SELinux process container with restricted permissions, desktop Linux applications on PureOS run with standard Linux user privileges, allowing any compromised app to read files across user storage.
- **No Hardware Verified Boot**: Lacks hardware root of trust verification during bootup.
- **Poor Usability**: Battery life averages 3.5 hours, and web rendering on Firefox is sluggish.
