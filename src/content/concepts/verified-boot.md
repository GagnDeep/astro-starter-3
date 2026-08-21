---
title: "Android Verified Boot 2.0 (AVB): Cryptographic Boot Integrity"
threat_level: "Critical"
category: "Hardware Integrity"
summary: "How Android Verified Boot (AVB) uses cryptographic signing trees and hardware roots of trust to prevent unauthorized kernel or system firmware tampering during startup."
primary_sources:
  - name: "AOSP Android Verified Boot 2.0 Documentation"
    url: "https://source.android.com/docs/security/features/verifiedboot"
    date: "February 2025"
  - name: "GrapheneOS Boot Integrity Guide"
    url: "https://grapheneos.org/faq#verified-boot"
    date: "February 2025"
seo:
  page_description: "Technical guide to Android Verified Boot 2.0 (AVB). Learn how hardware root of trust, bootloader relocking, and custom signing keys enforce boot integrity."
---

## What is Android Verified Boot?

**Android Verified Boot (AVB 2.0)** ensures that all executed code originates from a trusted source and that the system partition, boot image, vendor binaries, and kernel have not been modified or corrupted by malware or unauthorized physical tampering.

When a device boots, the hardware Boot ROM checks the cryptographic signature of the initial bootloader stages against public keys burned into read-only silicon fuses.

---

## The 4 AVB Boot States

| Boot State | Indicator | Technical Meaning | Security Impact |
| :--- | :--- | :--- | :--- |
| **GREEN** | None | Bootloader locked with OEM root key. Firmware verified. | Full hardware verification |
| **YELLOW** | Warning Screen | Bootloader locked with user-set custom root key (e.g., GrapheneOS key). | Full hardware verification via user key |
| **ORANGE** | Warning Screen | Bootloader unlocked. Cryptographic checks skipped. | EXTREMELY VULNERABLE to bootkit injection |
| **RED** | Halt Boot | Signature verification failed or corruption detected. | Boot halted to protect data |

---

## Why Bootloader Relocking Matters

Unlocking the bootloader disables cryptographic signature enforcement. If a phone is stolen while running an unlocked bootloader, an attacker with physical access can easily flash a keylogger into the system partition or boot image.

**GrapheneOS** and **CalyxOS** on supported hardware (such as Google Pixel and Fairphone) allow users to **enroll custom signing keys into Titan M2 / AVB keystore** and relock the bootloader, returning the device to the secure **YELLOW** state with full verification active.
