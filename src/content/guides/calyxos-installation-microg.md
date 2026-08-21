---
title: "CalyxOS Installation & microG Configuration Guide"
target_os: "CalyxOS"
difficulty: "Beginner"
time_minutes: 20
summary: "How to install CalyxOS using the automated Device Flasher tool and configure microG for lightweight Google compatibility."
prerequisites:
  - "Supported Pixel, Fairphone, or SHIFT device"
  - "Computer with Python 3 / Terminal access"
primary_sources:
  - name: "CalyxOS Official Installation Guide"
    url: "https://calyxos.org/install/"
    date: "February 2025"
seo:
  page_description: "Complete guide to installing CalyxOS and setting up microG. Includes device flasher setup, bootloader relocking, and location backend selection."
---

## Overview

**CalyxOS** is designed to minimize data collection while providing out-of-the-box convenience via **microG** (an open-source re-implementation of Google Play libraries).

### Step-by-Step Installation
1. Enable **OEM Unlocking** under Developer Options.
2. Download the official `device-flasher` binary for your OS (Linux, macOS, Windows) from `calyxos.org`.
3. Run `chmod +x device-flasher` (on Linux/macOS) and execute `./device-flasher`.
4. Follow the terminal prompts to unlock bootloader, flash image, and relock bootloader.
