# AEROSPACE UAE (aerospaceuae.com)
**B2B Directory & Procurement Trade Intelligence for UAE Aerospace and Defence Suppliers**

---

## 1. Overview & Position Statement

**aerospaceuae.com** is an authoritative, dry, trade publication and B2B directory designed specifically for procurement directors, defense analysts, and tier-1 original equipment manufacturers (OEMs).

Rather than reading like a SaaS marketing page, the platform adopts the rigorous visual language and editorial posture of institutional trade publications like *Janes Defence*, *Aviation Week*, and *Defense News*. It delivers deep, cited company profiles, an interactive capability matrix, and structured procurement intelligence on United Arab Emirates defense policy, Tawazun offset guidelines, and commercial aerospace supply chains.

---

## 2. Technical Stack & Tooling Justification

| Tool / Framework | Selection Justification |
| :--- | :--- |
| **Astro 5.0 (SSG)** | Selected for superior static performance, zero client-side JavaScript by default, fast build speed, and optimized static site generation (SSG). Perfect for earning Lighthouse scores ≥ 95 with sub-100ms page loads. |
| **Tailwind CSS v4** | Utilizes CSS-first configuration `@import "tailwindcss";` with CSS variable design tokens (`--bg-canvas`, `--accent-brass`, `--text-primary`), enforcing clean separation of concern without inline hex literal bloat. |
| **React 18** | Employed selectively (`client:load`) for interactive client-side components like the `SupplierFinder` live search matrix and RFI dispatch state handler, keeping the rest of the site pure static HTML. |
| **TypeScript & Zod** | Content collection schemas in `src/content.config.ts` are strictly typed with Zod schema validation, ensuring build-time type safety across all supplier contracts, certifications, and citation fields. |
| **Astro RSS & SEO** | `@astrojs/rss` and dynamic XML sitemap generation ensure search engines and trade syndicates receive clean RSS 2.0 and sitemap feeds. |

---

## 3. Depth Over Volume Architecture (~26 Pages)

A B2B directory earns trust through accuracy rather than inflated entry counts. Every company and contract in this directory is sourced from official public disclosures; no entities or figures have been invented.

### Complete Page Taxonomy (26 Total Pages):
1. **Homepage** (`/`): Directory-first trade publication shape, top industry status ticker, lead procurement analysis preview with embedded data table, featured supplier showcase, capability sector jump matrix, and B2B RFI dispatch portal.
2. **Interactive Supplier Directory Matrix** (`/suppliers`): Hydrated React search and multi-filtering UI by Keyword, Emirate, Tier Level, and Capability Sector.
3. **8 In-Depth Company Profiles** (`/suppliers/[slug]`):
   - [EDGE Group](/suppliers/edge-group) (State-Owned Defense Conglomerate, Abu Dhabi)
   - [Strata Manufacturing](/suppliers/strata-manufacturing) (Composite Aerostructures Tier-1 OEM, Al Ain)
   - [Sanad Group](/suppliers/sanad-group) (Engine MRO & Aviation Leasing, Abu Dhabi AUH)
   - [Tawazun Industrial Park](/suppliers/tawazun-industrial-park) (10 km² Defense Manufacturing Hub)
   - [Yahsat](/suppliers/yahsat) (Al Yah Satellite Communications / MilSatCom, Abu Dhabi)
   - [Calidus](/suppliers/calidus) (B-250 Light Attack Aircraft & Tactical Land Systems)
   - [ADASI](/suppliers/adasi) (Autonomous Systems & Tactical UAV Developer)
   - [AMMROC](/suppliers/ammroc) (Military Aviation Depot MRO & Overhaul, Al Ain)
4. **Capability Taxonomy Index** (`/categories`): Directory index classifying capabilities under standardized aerospace engineering sectors.
5. **5 Browsable Category Pages (No-JS Path)** (`/categories/[slug]`):
   - [Aerostructures & Composites](/categories/aerostructures-composites)
   - [Engine & Subsystem MRO](/categories/engine-component-mro)
   - [Autonomous Systems & UAVs](/categories/autonomous-uav)
   - [Defense Electronics & C4ISR](/categories/defense-electronics-c4isr)
   - [Space & Satcom Systems](/categories/space-satcom)
6. **Trade Intelligence Newsroom Index** (`/news`): Procurement news feed and research briefing index.
7. **4 Deep-Dive Analysis Articles with Tables & Citations** (`/news/[slug]`):
   - *UAE Defense Procurement Restructuring: Tawazun Council's 2024 Offset Guidelines & ICV Mandates*
   - *Tier-1 Aerostructures & MRO Integration: Strata and Sanad's Airbus, Boeing, and Rolls-Royce Supply Chains*
   - *EDGE Group's Strategic Expansion in Autonomous Systems, Loitering Munitions, and Precision Guided Weapons*
   - *Dubai South Aerospace Cluster and Al Ain MRO Hub Growth Ahead of Dubai Airshow*
8. **Commercial & Utility Pages**:
   - `/rfi` — B2B Procurement RFI Dispatch Portal & Capability Matcher with form validation and success state.
   - `/about` — Fact-Checking Methodology, Sourcing Policy, and Data Gap Standards.
   - `/advertise` — Commercial Listing Tiers, Sponsorship Rate Card, and Display Ad Specifications.
   - `/research/landscape` — Competitor Directory Landscape Analysis (benchmarking 6 regional portals) & High-Intent SEO Query Map.
9. **Feeds & Utility Routes**:
   - `/sitemap.xml`
   - `/robots.txt`
   - `/rss.xml`
   - `/404` (Custom 404 page)

---

## 4. Research Landscape & Sourcing Rigor

### Public Sourcing Policy
- Every capability, certification (AS9100D, ISO 9001:2015, GCAA CAR 145, EASA Part 145, FAA Part 145), leadership title, facility footprint, and contract value stems directly from official press releases, GCAA regulatory filings, ADX stock exchange disclosures, or OEM partner publications.
- **Data Gap Handling**: Non-public figures or figures subject to military non-disclosure are explicitly marked with `[NEEDS CONFIRMATION]`.

### Benchmarking 6 Competitor Directories (`/research/landscape`)
1. **Tawazun TIP Directory**: Official tenant list, but static without capability search or RFI routing.
2. **Janes Defence Industry Profiles**: Comprehensive, but behind expensive paywalls; lacks local SME tier granularity.
3. **Shephard Defence Insight**: Strong program tracking; directory lacks ICV offset integration.
4. **Defense News / C4ISRNET**: High global reach; lacks local UAE supply chain taxonomy.
5. **AINonline**: Business aviation focus; lacks military supplier taxonomy.
6. **Arabian Aerospace**: Regional readership; listings lack certification indexing or cited data standards.

---

## 5. Design System & Visual Palette

### Mood Statement
> *"Dry Gulf Industrial Precision. Drawing from desert granite, burnished brass instruments, and aerospace blueprint line work. Uncompromising legibility for procurement directors and defense analysts."*

### CSS Design Tokens & Contrast Matrix

```css
--bg-canvas: #F8F7F4;       /* Warm Sandstone Canvas */
--bg-surface: #FFFFFF;      /* Clean Card Surface */
--bg-dark: #141A20;         /* Industrial Lead Charcoal */
--border-subtle: #DDD8CE;   /* Blueprint Border Line */
--text-primary: #12171C;    /* Deep Lead Text (Contrast Ratio > 14:1 WCAG AAA) */
--text-secondary: #48525D;  /* Slate Subtext (Contrast Ratio > 6.5:1 WCAG AA) */
--accent-brass: #927133;    /* Gulf Brass Accent (Contrast Ratio > 4.5:1 WCAG AA) */
--status-verified: #1E5C3D; /* Verified Audit Green */
```

### Typography Hierarchy & Motif
- **Brand / Wordmark**: `Cinzel` (Google Webfont) — High-authority, sharp serif emblem styling.
- **Display Headings**: `Newsreader` (Google Webfont) — Serious editorial trade journal feel.
- **Body & Tabular UI**: `Plus Jakarta Sans` & `JetBrains Mono` — Precision alignment for data tables and contract values.
- **Recurring Motif**: Technical hairline coordinate grid background with brass target corner ticks (`tech-corner-box`) and Abu Dhabi coordinates (`LAT 24.4539° N / LON 54.3773° E`). Avoids stock photos, emoji icons, and defence navy clichés.
- **Responsiveness**: Tested and tailored across 360px, 768px, 1024px, and 1440px viewports.

---

## 6. B2B Revenue Model

1. **Directory Listing Tiers**:
   - *Verified Standard (Free)*: Basic public profile.
   - *Enhanced Supplier ($1,200/year)*: Priority matrix placement, verified badges, PDF capability sheet attachments, and direct lead dispatch.
   - *Industrial Prime ($3,500/year)*: Full corporate showcase, custom analysis, and dedicated lead dashboard.
2. **Industrial Sponsorship**: Sponsored positioning for free zones and prime conglomerates.
3. **Targeted Display Advertising**: Standard Leaderboard (728x90) and Medium Rectangle (300x250) banner units.
4. **B2B Lead Generation & RFI Routing**: Processing qualified technical RFIs directly to supplier sales directors.

---

## 7. Verification & Build Instructions

To build the static site locally and verify template compilation:

```bash
# Install dependencies
npm install

# Run static Astro build
npm run build

# Preview static build output
npm run preview
```
