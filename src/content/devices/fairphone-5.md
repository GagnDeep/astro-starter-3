---
title: "Fairphone 5 Review: Repairable De-Googled Device (CalyxOS / /e/OS)"
brand: "Fairphone"
model: "Fairphone 5"
price_range: "€699 - €799"
soc: "Qualcomm QCM6490 Industrial Octa-Core"
security_chip: "Standard Qualcomm TEE (No Titan HSM)"
os_support: "CalyxOS / /e/OS / iodéOS (NOT Supported by GrapheneOS)"
hardware_attestation: "Partial Keymaster (Lacks Titan M2 Hardware Security)"
verified_boot_custom_keys: true
mte_support: false
guaranteed_patch_end: "2031 (Targeting 2033)"
rating: 8.5
recommendation_status: "Supported"
summary: "The modular, repairable sustainability leader. Supported by CalyxOS and /e/OS with locked bootloader capability. GrapheneOS explicitly DOES NOT support Fairphone 5 due to missing hardware security modules and delayed kernel patch delivery."
downsides:
  - "NOT supported by GrapheneOS (missing hardware security module, MTE, and fast patch deployment)."
  - "Qualcomm QCM6490 SoC lacks Titan M2 equivalent hardware security."
  - "Slightly bulky modular chassis."
anti_recommendation_who: "Do NOT buy if your threat model requires GrapheneOS process isolation or hardware remote attestation via Auditor."
primary_source:
  name: "Fairphone 5 Security Whitepaper & GrapheneOS FAQ"
  url: "https://grapheneos.org/faq#future-devices"
  date: "February 2025"
affiliate_link: "https://shop.fairphone.com/fairphone-5"
seo:
  page_description: "Technical security review of Fairphone 5 running CalyxOS and /e/OS. Analyzes repairability, Qualcomm QCM6490 chipset, locked bootloader, and why GrapheneOS does not support it."
---

## Technical Security Breakdown

The **Fairphone 5** is the world leader in repairable and sustainable smartphone hardware. With user-replaceable components (battery, camera, screen, USB port) and a 10-year software target, it is an impressive hardware achievement.

### Operating System Compatibility: CalyxOS vs GrapheneOS
- **CalyxOS & /e/OS Support**: CalyxOS fully supports the Fairphone 5 with locked bootloader custom AVB keys and microG integration.
- **Why GrapheneOS Does NOT Support Fairphone 5**: GrapheneOS maintainers strictly require hardware security modules (like Titan M2), ARM Memory Tagging Extensions (MTE), high-rate kernel patch delivery from the vendor, and robust hardware attestation key provision. The Qualcomm QCM6490 chip does not meet these criteria.

---

## Detailed Specifications Matrix

| Feature | Fairphone 5 Specification |
| :--- | :--- |
| **Chipset** | Qualcomm QCM6490 (Long-Term Industrial Support) |
| **Modular Parts** | 10 replaceable modules (Phillips screwdriver only) |
| **Supported OS** | CalyxOS, /e/OS, iodéOS, Fairphone OS (AOSP) |
| **Bootloader Relocking** | Supported with custom AVB signing keys |
| **Software Support Target** | 2031 guaranteed, targeting 2033 |
