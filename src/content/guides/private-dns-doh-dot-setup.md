---
title: "Private DNS (DoH / DoT) Configuration Guide"
target_os: "All Android Devices"
difficulty: "Beginner"
time_minutes: 5
summary: "How to configure DNS-over-TLS and DNS-over-HTTPS on Android to block tracker domains and hide DNS queries from ISPs."
prerequisites:
  - "Android 9+ device"
primary_sources:
  - name: "AOSP Private DNS Guide"
    url: "https://source.android.com/docs/core/connect/pvt-dns"
    date: "February 2025"
seo:
  page_description: "Guide to setting up Private DNS (DoH / DoT) on Android. Block ads, trackers, and ISP logging with NextDNS, Mullvad, or Quad9."
---

## Step-by-Step Configuration

1. Go to **Settings > Network & Internet > Private DNS**.
2. Select **Private DNS provider hostname**.
3. Enter your preferred encrypted DNS endpoint:
   - **Mullvad (Adblock)**: `adblock.dns.mullvad.net`
   - **Quad9 (Malware Block)**: `dns.quad9.net`
   - **NextDNS (Custom Filtering)**: `[your-id].dns.nextdns.io`
4. Tap **Save**. All device DNS requests are now encrypted via TLS on Port 853!
