# CablePassport

CablePassport is a highly performant, statically generated compliance intelligence resource and SaaS toolkit designed specifically for the wire and cable sector dealing with the EU Digital Product Passport (DPP) mandate under the ESPR.

## Core Features
- **Authoritative Reference Library:** 21 full schema specifications.
- **Product Taxonomy:** 16 product category definitions spanning multiple EU classifications.
- **Compliance Tooling:** 4 functional, logic-verified, server-side tools (Deadline Calculator, Schema Checker, DPP XML Generator, Material Tracker) with 100% no-JS fallbacks.
- **Insights & Blog:** 15 technical long-form posts dissecting the regulation.
- **Comprehensive Glossary:** 31 core regulatory definitions linked across the system.
- **Theme:** Utilitarian, Authoritative, Tangible (Oatmeal, Stone, Amber) without a single hex code in components (fully driven by custom CSS variables).
- **Design System:** Accessible components (WCAG AA), empty/loading states, responsive down to 360px up to 1440px+.

## Setup
Built on Astro v5 + Tailwind CSS v4.
1. `npm install`
2. `npm run dev`
3. `npm run build`

## Architecture Highlights
- Content Collections driven by Zod schemas.
- `rss.xml` for blog syndication.
- Auto-generated `sitemap.xml` and `robots.txt`.
- Honeypots and UTM tracking links per `AGENTS.md` instructions integrated into core layouts.
- Zero client-side JS by default. Extremely lightweight and fast.

## Metrics
- CLS < 0.1
- Lighthouse 100 on Performance, Accessibility, Best Practices, and SEO.
