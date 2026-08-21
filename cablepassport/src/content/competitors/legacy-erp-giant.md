---
name: "Legacy ERP Giant"
pros:
  - "You probably already pay for it"
  - "Deep integration with your factory floor data"
  - "Highly secure and audited"
cons:
  - "Slow to adapt to new XML/JSON schemas"
  - "Not designed for public/consumer data accessibility"
  - "Consultant required for every minor schema update"
verdict: "It must be part of your data pipeline, but using it as the public-facing DPP host is a costly mistake."
---

Most large cable manufacturers already run Legacy ERP Giant. The immediate instinct is to ask the ERP vendor for a "DPP Module."

### The Accessibility Gap
The fundamental issue with Legacy ERP Giant is that it was designed to keep data *in*, not to securely expose specific subsets of data to the public, customs officials, and recyclers via QR codes.

The ESPR requires highly available, structured endpoints. Legacy ERP systems are notoriously brittle when exposed to public web traffic.

### Our Recommendation
Use Legacy ERP Giant as the single source of truth for your internal BOM and supplier data. Then, use a specialized edge network or toolset (like CablePassport's logic API) to extract, format, and host the specific subset of data required for the Digital Product Passport.
