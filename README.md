# mostprivatephone.com

Review and affiliate platform for hardened smartphones, GrapheneOS, CalyxOS, and de-Googled mobile devices. Technical, sceptical, evidence-led, and primary-source cited.

---

## Tooling Justification

### Framework: Astro v6
We selected **Astro v6** as the core web framework for the following technical reasons:
1. **Zero Client JavaScript by Default:** The privacy-conscious readership of `mostprivatephone.com` expects static execution without bloated client tracking libraries. Astro outputs pure HTML/CSS for all content pages.
2. **Islands Architecture for Interactive Tools:** Interactive components (Threat Model Quiz, Compatibility Checker, OS Comparison Matrix) run as lightweight React client islands (`client:load`) while maintaining **100% static HTML fallbacks** for non-JS users and search engine crawlers.
3. **Structured Metadata & Built-in RSS/Sitemap Support:** Native integration with `@astrojs/sitemap` and `@astrojs/rss` guarantees clean RSS feeds (`/feed.xml`) and valid sitemaps (`/sitemap-index.xml`).

### Styling: Tailwind CSS v4 & Custom CSS Variables
1. **CSS Token Architecture:** We replaced hardcoded color literals with CSS tokens (`--color-bg-main`, `--color-border`, `--color-accent-emerald`) in `src/styles/main.css`.
2. **Typography & Contrast:** Display typography utilizes Space Grotesk and Monospace stacks (`JetBrains Mono`, `ui-monospace`). Inter/Roboto as display font was explicitly avoided.
3. **WCAG AA Compliance:** All body and header text combinations maintain a minimum contrast ratio of 7:1 against the dark obsidian slate background (`#0b0f19`).

---

## Site Structure (24 Pages Total)

### Centerpiece & Interactive Tools (4 Pages)
- `/` — Homepage Centerpiece (Device Directory Matrix First, Filterable, Key Concepts, FAQ)
- `/tools/threat-model-quiz` — Threat Model Risk Assessment Tool (with Static Fallback Table)
- `/tools/compatibility-checker` — Hardware Features & OS Compatibility Checker (with Static Fallback Table)
- `/tools/os-comparison` — Feature-by-Feature OS Comparison Matrix (GrapheneOS vs CalyxOS vs /e/OS vs iOS)

### Deep Device Reviews (8 Pages)
- `/devices/pixel-9-pro` — Google Pixel 9 Pro (GrapheneOS, ARMv9.2 MTE, Titan M2)
- `/devices/pixel-8a` — Google Pixel 8a (Best Value Target, 7-Year Security Patch Horizon)
- `/devices/pixel-8-pro` — Google Pixel 8 Pro (12GB RAM Memory Hardening Benchmark)
- `/devices/fairphone-5` — Fairphone 5 (/e/OS & CalyxOS Evaluation, Modular Repairability vs Security Limits)
- `/devices/pixel-7a` — Google Pixel 7a (Budget Hardened Target)
- `/devices/shiftphone-shift8` — Shiftphone SHIFT8 (European Open Bootloader Target)
- `/devices/nitrophone-5` — NitroPhone 5 (Commercial Turnkey GrapheneOS Packaging)
- `/devices/pinephone-pro` — PinePhone Pro (Mainline Linux — Explicit Security Warning & Threat Model Limits)

### Technical Concept Guides (7 Pages)
- `/concepts/threat-modelling` — Mobile Threat Modelling & Attacker Profiles
- `/concepts/verified-boot` — Android Verified Boot (AVB 2.0) & Custom Root Keys
- `/concepts/hardware-attestation` — Secure Elements, Titan M2 & Auditor App Protocol
- `/concepts/baseband-isolation` — Baseband Isolation, PCIe Memory Mapping & Airplane Mode Myths
- `/concepts/sandboxed-play-services` — Sandboxed Google Play vs microG Signature Spoofing
- `/concepts/patch-commitments` — Security Patch Levels (SPL) & Vendor Kernel Lifecycles
- `/concepts/memory-tagging` — ARMv9 Memory Tagging Extension (MTE) & hardened_malloc

### Legal, Disclosures, Policy & Research (5 Pages)
- `/affiliate-disclosure` — Global Regulatory Affiliate Statement (US FTC 16 CFR § 255, EU UCPD 2005/29/EC, UK ASA CAP Code, DE UWG § 5a)
- `/privacy-policy` — Zero-Tracking Privacy Declaration (No Analytics, No Cookies)
- `/methodology` — Verification & Hardware Attestation Testing Protocols
- `/about` — Editorial Independence & The Sceptic's Pledge
- `/competitors-analysis` — Competitor Review Analysis, Queries Worth Owning & Primary Source Citation Log

---

## Local Development & Verification

To run locally and verify build:

```bash
npm install
npm run build
```
