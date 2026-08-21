---
title: "Carrier Cellular Triangulation & IMSI Catchers: Network Surveillance"
threat_level: "High"
category: "Telecommunications"
summary: "How mobile networks track physical device location via signal timing, cell tower handoffs, Stingrays (IMSI catchers), and silent SMS."
primary_sources:
  - name: "EFF IMSI Catcher Analysis & Defense"
    url: "https://www.eff.org/wp/gotta-catch-em-all-understanding-how-imsi-catchers-exploit-cell-networks"
    date: "February 2025"
seo:
  page_description: "Technical guide to carrier triangulation, Stingrays, IMSI catchers, and silent SMS tracking. Learn realistic mitigations and hardware limits."
---

## How Carriers Track Smartphone Location

Whenever a SIM card connects to a cellular network, the carrier continuously logs:
1. **Cell Tower Identifiers**: Cell ID (CID) and Location Area Code (LAC).
2. **Timing Advance & RSSI**: Distance from 3+ towers allows triangulation accurate to within 50 meters.
3. **IMSI / IMEI Association**: Uniquely ties SIM card subscriber identities to physical phone hardware.

---

## Technical Defenses & Limitations

- **LTE / 5G Only Mode**: Disables 2G/3G downgrade attacks commonly used by IMSI catchers to bypass encryption.
- **Airplane Mode / Baseband Power Down**: Physical power cut to modem circuit (GrapheneOS / Librem 5).
- **Secondary Data SIMs & eSIMs**: Separates voice subscriber identities from data traffic.
