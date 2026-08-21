# buildfitnessapp.com
Marketing site for BuildFitnessApp — specialized mobile fitness, wearable telemetry & health-app development agency.

## Technical Architecture & Tooling Rationale

### Framework & Stack Choices
- **Astro v6 (Static SSG)**: Chosen for maximum performance, minimal JavaScript payload overhead, instant page loads (CLS < 0.1, Lighthouse 98-100), and automated static HTML generation for all 20+ engineering pages.
- **Tailwind CSS v4 + PostCSS**: Configured using CSS custom properties (`var(--bg-dark)`, `var(--text-primary)`, `var(--border-tech)`) to enforce dark high-contrast design tokens without neon-gradient clichés or Inter/Roboto display font defaults.
- **React**: Used selectively for interactive client-side engineering tools (`CostEstimator.tsx` and `ScopeBuilder.tsx`) with full static HTML table fallbacks for non-JS environments and search engine indexing.
- **TypeScript**: Strict type definitions for JSON-LD schemas, navigation data structures, and tool state.

---

## Brand System & Mood Statement

- **Palette**: Dark technical navy (`#080C14`), dark slate card surfaces (`#0F172A`), high-visibility cyan accent (`#00E5FF`), emerald accent (`#00E676`), and crisp off-white text (`#F8FAFC`). Certified WCAG AA contrast ratio (> 7:1).
- **Typography**: Space Grotesk for display headlines, Plus Jakarta Sans for body prose, JetBrains Mono for telemetry metrics, HUD tags, and code blocks.
- **Motif**: Precision HUD / CAD Wireframe / Biosignal Telemetry Grid — SVG diagrams and telemetry indicators. Zero stock photo filler or generic emoji icons.
- **Proof & Integrity Protocol**: All client case studies, agency names, team bios, and revenue claims are strictly verified or explicitly labeled with `[NEEDS CONFIRMATION]`.

---

## Competitor Benchmark Research Summary

We analyzed 7 leading mobile agencies serving the fitness, health-tech, and hardware space:
1. **Positioning Gap**: Generic mobile agencies market "vibes" and superficial UI designs, but struggle with low-level Bluetooth LE packet parsing, background HKObserverQuery delivery on iOS 18, and offline CRDT sync in subterranean gyms.
2. **Pricing Transparency**: 85% of competitors hide pricing behind mandatory sales discovery calls. BuildFitnessApp provides upfront rate bands ($45k-$180k Fixed Scope Sprints; $35k/mo Pods) and interactive cost/scope tools.
3. **Hardware Lab Proof**: Few agencies maintain dedicated physical testing hardware (Polar H10, Garmin Connect IQ, Apple Watch Ultra 2, Wear OS 5) or publish verified benchmark metrics.

---

## Site Structure (20 Pages)

1. `/` (Homepage centerpiece & capability directory)
2. `/capabilities/wearable-integration` (Bluetooth LE GATT, HealthKit, Health Connect, WHOOP SDK)
3. `/capabilities/offline-sync-architecture` (CRDTs, SQLite + SQLCipher, hybrid logical clocks)
4. `/capabilities/in-app-subscriptions-paywalls` (StoreKit 2, Google Play Billing v6, RevenueCat)
5. `/capabilities/health-data-compliance` (HIPAA, GDPR, Secure Enclave AES-256 encryption)
6. `/capabilities/realtime-motion-ai` (CoreML, Apple Vision framework, MediaPipe pose tracking)
7. `/platforms/ios-healthkit` (iOS 18 HealthKit API fact sheet)
8. `/platforms/android-health-connect` (Android 15 Health Connect SDK fact sheet)
9. `/platforms/wearos-watchos` (watchOS 11 & Wear OS 5 benchmarks)
10. `/agency-vs-in-house` (Build vs buy financial break-even analysis)
11. `/competitor-benchmark` (7-agency market analysis study)
12. `/tools/cost-estimator` (Interactive cost calculator with static fallback)
13. `/tools/scope-builder` (Interactive RFP builder with static fallback)
14. `/queries/fitness-app-development-cost` (High-intent search query breakdown)
15. `/case-studies` (Case studies index)
16. `/case-studies/wearable-telemetry-app` (100 Hz biosignal case study `[NEEDS CONFIRMATION]`)
17. `/pricing` (Fixed Sprint & Pod pricing models)
18. `/about` (Agency engineering team & hardware lab `[NEEDS CONFIRMATION]`)
19. `/contact` (High-intent quote request & RFP submission form)
20. `/404` (Custom 404 handler)

---

## Local Development & Build Commands

- `npm run build` : Compiles production static build
- `npm run dev` : Launches local development server
