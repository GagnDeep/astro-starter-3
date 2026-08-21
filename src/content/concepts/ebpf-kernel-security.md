---
title: "eBPF & Kernel Hardening Mitigations: Subsystem Isolation"
threat_level: "High"
category: "Kernel Security"
summary: "How modern AOSP and GrapheneOS restrict Extended Berkeley Packet Filter (eBPF) and unprivileged user namespaces to shrink kernel attack surface."
primary_sources:
  - name: "AOSP eBPF Architecture & Hardening"
    url: "https://source.android.com/docs/core/architecture/ebpf"
    date: "February 2025"
seo:
  page_description: "Technical guide to eBPF kernel hardening in Android. Learn how disabling unprivileged eBPF restricts local privilege escalation vectors."
---

## What is eBPF in Modern Android?

eBPF (Extended Berkeley Packet Filter) allows running sandboxed bytecode inside the Linux kernel without changing kernel source code or loading kernel modules.

While eBPF is used for network traffic monitoring and socket filtering in AOSP, unprivileged eBPF JIT compilers have historically contained kernel privilege escalation vulnerabilities.

GrapheneOS restricts eBPF loading strictly to root/system processes and disables unprivileged JIT compilation, eliminating a major class of local privilege escalation exploits.
