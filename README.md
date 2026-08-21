# Institute of Retirement

A retirement-planning content hub generating qualified leads for financial advisors.

## Tooling Justification

- **Astro**: Provides excellent static site generation (SSG) capabilities, enabling zero-JS by default for standard content pages. This maximizes Lighthouse scores (≥95), accessibility (WCAG AA), and performance (CLS < 0.1).
- **Tailwind CSS v4**: Utility-first CSS allows for rapid, consistent styling while adhering to design tokens. It helps avoid bloated style files and perfectly maps our non-standard typography and custom palette.
- **React**: Used exclusively for 2-3 complex calculators where interactive state management is necessary. These components fall back gracefully without JS.
- **Typography**: `@fontsource/crimson-pro` and `@fontsource/public-sans` to avoid the "navy/Inter" cliché, providing a calm, credible, plain-spoken aesthetic.
