---
title: "GrapheneOS Installation Guide: Step-by-Step WebUSB Flasher"
target_os: "GrapheneOS"
difficulty: "Beginner"
time_minutes: 15
summary: "Official step-by-step guide to installing GrapheneOS on Google Pixel devices using the browser WebUSB installer and cryptographic bootloader relocking."
prerequisites:
  - "Google Pixel device (Pixel 6a through Pixel 9 Pro XL)"
  - "USB-C data cable (capable of USB 2.0/3.0 data transfer)"
  - "WebUSB-compatible browser (Chromium, Brave, or MS Edge on Windows, macOS, Linux, or Android)"
primary_sources:
  - name: "GrapheneOS Official WebUSB Installation Guide"
    url: "https://grapheneos.org/install/web"
    date: "February 2025"
seo:
  page_description: "Step-by-step guide to flashing GrapheneOS using the WebUSB browser installer. Includes bootloader unlocking, factory image verification, and custom key relocking."
---

## Step 1: Enable OEM Unlocking

1. On your stock Pixel device, navigate to **Settings > About Phone**.
2. Scroll to the bottom and tap **Build Number** 7 times until Developer Options are unlocked.
3. Go back to **Settings > System > Developer Options**.
4. Enable **OEM Unlocking** (Requires active internet connection to verify device carrier unlock state).

---

## Step 2: Boot into Fastboot Mode

1. Power off the device completely.
2. Hold **Volume Down + Power** simultaneously until the Fastboot menu appears with the Android bootloader screen.
3. Connect the phone to your computer using your USB-C cable.

---

## Step 3: Run the WebUSB Installer

1. Open `https://grapheneos.org/install/web` in a Chromium-based browser.
2. Click **Unlock Bootloader** and select your Pixel device from the popup menu.
3. On the phone screen, use the Volume keys to select **Unlock the Bootloader** and press Power to confirm. (This wipes all existing data).
4. Click **Download Factory Images** on the web page.
5. Click **Flash Factory Images**. Wait until all partitions (`boot`, `system`, `vendor`) are written.

---

## Step 4: Lock the Bootloader with Custom Key

1. Click **Lock Bootloader** on the WebUSB installer page.
2. On the phone screen, confirm locking by selecting **Lock the Bootloader** with Volume keys and pressing Power.
3. The phone will perform a clean boot into official GrapheneOS with full **Android Verified Boot 2.0** enabled using GrapheneOS signing keys!
