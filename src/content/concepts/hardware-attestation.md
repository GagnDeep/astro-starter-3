---
title: "Hardware Remote Attestation: Cryptographic Device Verification"
threat_level: "High"
category: "Hardware Integrity"
summary: "How Hardware Security Modules (Keymaster/Keymint) sign cryptographic tokens proving OS state, boot status, patch levels, and tamper freedom to external verifiers."
primary_sources:
  - name: "AOSP Key Attestation Architecture"
    url: "https://source.android.com/docs/security/features/keystore/attestation"
    date: "February 2025"
  - name: "GrapheneOS Auditor App Technical Specs"
    url: "https://attestation.app/about"
    date: "February 2025"
seo:
  page_description: "Deep dive into Hardware Remote Attestation and Keymint KM4. Understand how GrapheneOS Auditor mathematically proves device integrity."
---

## What is Hardware Remote Attestation?

Hardware Remote Attestation allows a device to cryptographically prove to a remote server or secondary device that its OS state, bootloader locking status, patch version, and hardware key protection are untampered.

### How Keymint Attestation Works
1. **Manufacturer Factory Key Injection**: Google burns private attestation keys into Titan M2 HSM at assembly.
2. **Keymint Challenge**: An external verifier (such as the GrapheneOS Auditor app) sends a random nonce challenge to the device.
3. **Hardware Signature**: Titan M2 signs a certificate chain containing verified boot status, OS build hash, patch date, and bootloader lock state.
4. **Verification**: The verifier validates the signature chain against official root CA certificates.
