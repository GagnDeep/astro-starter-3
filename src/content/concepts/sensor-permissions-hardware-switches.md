---
title: "Sensor Permissions vs Hardware Kill Switches: Trade-off Analysis"
threat_level: "High"
category: "Hardware Controls"
summary: "Comparing OS-level software permission toggles (camera/mic/accelerometer) with physical hardware kill switches."
primary_sources:
  - name: "Purism Kill Switch Architecture"
    url: "https://puri.sm/posts/hardened-privacy-kill-switches/"
    date: "February 2025"
  - name: "GrapheneOS Sensor Permission Model"
    url: "https://grapheneos.org/features#sensors"
    date: "February 2025"
seo:
  page_description: "Technical trade-off analysis between physical hardware kill switches and OS-level software sensor permission toggles."
---

## Physical Switches vs Software Controls

### Physical Hardware Kill Switches (e.g. Librem 5 / PinePhone)
- **Mechanism**: Physical circuit breaker cuts power rail to camera/mic or modem module.
- **Advantage**: Zero possibility of software malware overriding the switch.
- **Disadvantage**: Wear and tear, lack of OS integration, bulky physical chassis.

### OS-Level Software Sensor Toggles (e.g. GrapheneOS / AOSP)
- **Mechanism**: Linux kernel HAL stops passing sensor events (accelerometer, gyroscope, mic) to applications.
- **Advantage**: Instant seamless UI toggling per application profile, integrated with camera/mic indicators.
- **Disadvantage**: Dependent on kernel integrity (if kernel is fully compromised, software toggle could theoretically be bypassed).
