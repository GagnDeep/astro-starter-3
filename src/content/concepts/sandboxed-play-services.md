---
title: "Sandboxed Google Play Services Architecture: Unprivileged Compatibility"
threat_level: "High"
category: "Application Sandboxing"
summary: "How GrapheneOS strips Google Play Services of privileged system access, forcing it to run inside standard unprivileged application sandboxes."
primary_sources:
  - name: "GrapheneOS Sandboxed Google Play Guide"
    url: "https://grapheneos.org/features#sandboxed-google-play"
    date: "February 2025"
seo:
  page_description: "In-depth technical breakdown of Sandboxed Google Play Services on GrapheneOS. Explains IPC shims, permissions, and app compatibility without system privileges."
---

## The Stock Android Problem

On stock Google Android, Google Play Services (GMS) runs with extensive system permissions (`privileged` app status, `SYSTEM` UID). It has unrestricted access to hardware identifiers (IMEI, SIM serial, MAC address), background location, installed package lists, and system logs.

---

## The GrapheneOS Sandboxed Solution

GrapheneOS created a translation layer allowing official Google Play Services binaries (Play Store, Play Services, Google Services Framework) to run as **standard, unprivileged applications**.

### Key Technical Properties:
- **Zero Special System Privileges**: GMS cannot access hardware identifiers (IMEI, serial numbers).
- **Subject to Standard App Permissions**: Camera, microphone, location, and network access must be explicitly granted by the user.
- **Full Compatibility**: Enables banking apps, Google Maps, and Push Notifications (FCM) to work seamlessly without granting root or system access.
