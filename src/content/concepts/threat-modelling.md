---
title: "Threat Modelling for Smartphone Security: Practical Risk Assessment"
threat_level: "Foundational"
category: "Security Architecture"
summary: "Why effective mobile privacy begins with defining adversary capabilities, attack vectors, and acceptable friction rather than buying expensive hardware or running extreme configurations."
primary_sources:
  - name: "EFF Surveillance Self-Defense: Your Security Plan"
    url: "https://ssd.eff.org/module/your-security-plan"
    date: "February 2025"
  - name: "GrapheneOS Threat Model Overview"
    url: "https://grapheneos.org/faq#threat-model"
    date: "February 2025"
seo:
  page_description: "Comprehensive guide to mobile threat modelling. Learn how to identify adversaries, evaluate physical vs remote attack surfaces, and match device choices to risk levels."
---

## What is Threat Modelling?

Threat modelling is the practice of evaluating **what assets you want to protect**, **who you are protecting them from**, and **what consequences occur if protection fails**.

Without a defined threat model, users frequently fall into one of two traps:
1. **Security Through Obscurity / Marketing Hype**: Spending $1,500 on "encrypted privacy phones" that actually run outdated bootloaders with zero zero-day exploitation resistance.
2. **Paranoia Fatigue**: Adopting extreme security measures (e.g. wrapping phones in foil or changing numbers weekly) that create unbearable daily usability friction, eventually causing the user to revert to completely insecure stock OS defaults.

---

## The 5 Fundamental Questions of Threat Modelling

1. **What assets need protection?** (e.g., Signal messaging databases, financial credentials, location history, voice calls, physical device contents during border crossing).
2. **Who is the adversary?** (e.g., opportunistic data brokers, local thief, abusive partner, corporate espionage entity, law enforcement with physical extraction tools, state intelligence service).
3. **What is the attack vector?** (e.g., physical access extraction via Cellebrite, remote zero-day browser exploit, malicious Wi-Fi access point, carrier SIM swap).
4. **What are the consequences of compromise?** (e.g., embarrassing leak vs financial loss vs physical danger or incarceration).
5. **How much usability friction are you willing to accept?**

---

## Adversary Capability Tiers

| Tier | Adversary Type | Capabilities | Recommended Defense |
| :--- | :--- | :--- | :--- |
| **Tier 1** | Mass Surveillance / Ad Tech | Automated web tracking, IP geolocation, cross-site cookies | GrapheneOS / CalyxOS, Sandboxed Play, Private DNS |
| **Tier 2** | Physical Thief / Casual Forensics | USB physical access, brute-force PIN tools | Titan M2 HSM, rate-limited lockscreen PIN, Verified Boot |
| **Tier 3** | Targeted Forensics (Police / Swat) | Commercial forensic extraction boxes (Cellebrite, Magnet) | BFU state (Before First Unlock), LTE panic wipe, MTE |
| **Tier 4** | State Intelligence / Zero-Day Vendors | Zero-click baseband or browser exploit chains (Pegasus) | GrapheneOS with MTE, JIT disabled, network restriction |
