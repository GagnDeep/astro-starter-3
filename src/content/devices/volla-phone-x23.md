---
title: "Volla Phone X23 Review: Ruggedized De-Googled & Ubuntu Touch Device"
brand: "Volla"
model: "Volla Phone X23"
price_range: "€539 - €599"
soc: "MediaTek Helio G99"
security_chip: "No Hardware Security Module"
os_support: "Volla OS (AOSP-based) / Ubuntu Touch"
hardware_attestation: "None (Lacks Hardware HSM & Keymint)"
verified_boot_custom_keys: false
mte_support: false
guaranteed_patch_end: "2027"
rating: 6.8
recommendation_status: "Caution / Unrecommended"
summary: "Ruggedized German phone capable of dual-booting Volla OS or Ubuntu Touch. Features MediaTek Helio G99 SoC but lacks hardware verified boot custom keys and hardware remote attestation."
downsides:
  - "MediaTek SoC lacks verified boot relocking with custom signing keys."
  - "No Hardware Security Module (HSM) for key protection."
  - "Software patch updates lag behind mainstream AOSP security bulletins."
anti_recommendation_who: "Do NOT buy if you require verified boot integrity or protection against physical access exploitation."
primary_source:
  name: "Volla Technical Specifications Page"
  url: "https://volla.online/en/volla-phone-x23/"
  date: "February 2025"
affiliate_link: "https://volla.online/en/volla-phone-x23/"
seo:
  page_description: "Technical security evaluation of Volla Phone X23. Evaluates MediaTek Helio G99, Ubuntu Touch dual boot, and missing hardware verified boot keys."
---

## Technical Security Breakdown

The **Volla Phone X23** appeals to users seeking a ruggedized device with a Google-free experience or Linux dual-booting (Ubuntu Touch).

### Critical Security Deficiencies
1. **Missing Verified Boot Relocking**: MediaTek Helio G99 bootloaders cannot be relocked with custom user keys under open-source builds, leaving the boot partition open to physical tampering.
2. **No Discrete Hardware Security Module**: Lacks a Titan M2 or Secure Element equivalent, making lockscreen encryption keys vulnerable to physical chip extraction tools.
