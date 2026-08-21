---
title: "Bootloader Unlocking & Relocking Risks: Physical Attack Surface"
threat_level: "Critical"
category: "Hardware Integrity"
summary: "Why leaving the bootloader unlocked renders physical encryption useless and how custom root keys restore Android Verified Boot protections."
primary_sources:
  - name: "AOSP Locking/Unlocking Bootloader Guide"
    url: "https://source.android.com/docs/security/features/verifiedboot/boot-flow"
    date: "February 2025"
  - name: "GrapheneOS Installation & Key Enrolment Docs"
    url: "https://grapheneos.org/install/web"
    date: "February 2025"
seo:
  page_description: "Technical guide to bootloader relocking. Learn why unlocked bootloaders bypass hardware encryption and how custom key enrolment protects custom ROMs."
---

## The Danger of Unlocked Bootloaders

Many de-Googled custom ROMs (such as LineageOS on unsupported hardware) require leaving the bootloader permanently unlocked (`fastboot flashing unlock`).

When a bootloader is unlocked:
1. **Verified Boot is Disabled**: The hardware ignores signature failures on `boot`, `system`, and `vendor` partitions.
2. **Cold Boot & Physical Attacks**: An attacker with brief physical access can flash a compromised kernel containing a keylogger or RAM dumper.
3. **Data Loss**: Lockscreen PIN enforcement cannot prevent firmware-level memory dumps.

---

## Custom Key Enrolment

Hardware platforms supporting custom AVB key enrolment (such as Google Pixel devices) allow users to run custom ROMs with a **locked bootloader**. The Titan M2 security module validates signatures against the custom user key rather than OEM keys, delivering 100% physical protection.
