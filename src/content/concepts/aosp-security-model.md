---
title: "The AOSP Security Model: Application Sandboxing & SELinux"
threat_level: "Foundational"
category: "Security Architecture"
summary: "How the Android Open Source Project (AOSP) uses multi-user UIDs, SELinux mandatory access control, SECCOMP BPF, and hardware crypto."
primary_sources:
  - name: "AOSP Security Architecture Overview"
    url: "https://source.android.com/docs/security/overview/architecture"
    date: "February 2025"
seo:
  page_description: "Comprehensive guide to the AOSP security model. Explains Linux UIDs, SELinux policy enforcement, SECCOMP filters, and process isolation."
---

## Core Pillars of AOSP Security

Unlike desktop operating systems (Windows, macOS, Linux) where all user applications run under a single user context with broad filesystem access, Android enforces strict isolation primitives:

1. **UID-per-App Isolation**: Every installed app receives a unique Linux User ID (UID), preventing applications from inspecting each other's memory or storage directories.
2. **SELinux Mandatory Access Control**: Enforces strict domain policies at the kernel level. Even root processes cannot bypass SELinux restrictions.
3. **SECCOMP-BPF System Call Filtering**: Restricts system calls available to unprivileged app processes, drastically shrinking kernel attack surface.
