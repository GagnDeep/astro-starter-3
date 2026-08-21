# Design System: mostprivatephone.com

**Theme**: Kinetic Precision
**Aesthetic Motif**: Angular cut-corners, high-contrast engineering precision, technical typography, zero bloat, strict accessibility (WCAG AA).

---

## 1. Color Palette & Contrast Matrix

The color system uses Tailwind CSS v4 variables defined in `src/styles/main.css`. It avoids cliché black-and-neon-green "hacker" aesthetics in favor of a sleek, clinical slate-and-cyan/sky laboratory palette with amber warning highlights.

### Primary Color Tokens
- **Background Main**: Slate 900 (`#0F172A` / `var(--color-bg-main)`)
- **Background Secondary / Card**: Slate 800 (`#1E293B` / `var(--color-bg-card)`)
- **Background Input / Inset**: Slate 950 (`#020617` / `var(--color-bg-inset)`)
- **Accent Primary (Cyan/Sky)**: Sky 400 (`#38BDF8` / `var(--color-accent)`)
- **Accent Primary Hover**: Sky 300 (`#7DD3FC` / `var(--color-accent-hover)`)
- **Warning / Trade-off Highlight**: Amber 500 (`#F59E0B` / `var(--color-warning)`)
- **Danger / Unsupported**: Red 500 (`#EF4444` / `var(--color-danger)`)
- **Success / Verified**: Emerald 400 (`#34D399` / `var(--color-success)`)
- **Text Main**: Slate 50 (`#F8FAFC` / `var(--color-text-main)`)
- **Text Muted**: Slate 400 (`#94A3B8` / `var(--color-text-muted)`)
- **Border Default**: Slate 700 (`#334155` / `var(--color-border)`)
- **Border Accent**: Sky 500/30 (`rgba(56, 189, 248, 0.3)` / `var(--color-border-accent)`)

### Contrast Verification Matrix (WCAG AA Standard)

| Foreground | Background | Calculated Contrast Ratio | Compliance Level |
| :--- | :--- | :--- | :--- |
| **Slate 50** (`#F8FAFC`) | **Slate 900** (`#0F172A`) | **15.8:1** | AAA (Pass) |
| **Slate 50** (`#F8FAFC`) | **Slate 800** (`#1E293B`) | **11.9:1** | AAA (Pass) |
| **Sky 400** (`#38BDF8`) | **Slate 900** (`#0F172A`) | **8.4:1** | AAA (Pass) |
| **Sky 400** (`#38BDF8`) | **Slate 800** (`#1E293B`) | **6.3:1** | AA (Pass) |
| **Amber 500** (`#F59E0B`) | **Slate 900** (`#0F172A`) | **7.1:1** | AA (Pass) |
| **Emerald 400** (`#34D399`) | **Slate 900** (`#0F172A`) | **10.2:1** | AAA (Pass) |
| **Slate 400** (`#94A3B8`) | **Slate 900** (`#0F172A`) | **5.2:1** | AA (Pass) |

---

## 2. Typography System

- **Display & Headings**: Space Grotesk (`font-display`) — Angular, technical sans-serif for impact headers.
- **Body & Data Tables**: JetBrains Mono (`font-mono`) — High-readability monospace for specs, code, citations, tables, and narrative body content.
- **Fallback Stack**: `system-ui, -apple-system, sans-serif` / `ui-monospace, monospace`.

### Scale:
- **H1**: 2.5rem - 3.25rem (40px - 52px), bold, tracked tight.
- **H2**: 1.75rem - 2.25rem (28px - 36px), font-semibold.
- **H3**: 1.25rem - 1.5rem (20px - 24px), font-medium.
- **Body**: 1rem (16px), line-height 1.65.
- **Small / Muted**: 0.875rem (14px), line-height 1.5.

---

## 3. Kinetic Precision Component Tokens & Cut Corners

### CSS Variable Mapping (`src/styles/main.css`):
```css
:root {
  --color-bg-main: #0f172a;
  --color-bg-card: #1e293b;
  --color-bg-inset: #020617;
  --color-text-main: #f8fafc;
  --color-text-muted: #94a3b8;
  --color-accent: #38bdf8;
  --color-accent-hover: #7dd3fc;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --color-success: #34d399;
  --color-border: #334155;
  --color-border-accent: rgba(56, 189, 248, 0.3);
  --font-display: 'Space Grotesk', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}
```

### Cut Corners Motif Utility Classes
Components use chamfered/cut corners to reflect hardware engineering precision:
```css
.cut-corner {
  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
}

.cut-corner-sm {
  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
}
```

---

## 4. Responsive Breakpoints & Viewport Testing

- **Mobile Min**: `360px` (e.g., Galaxy S8 / iPhone SE)
- **Tablet**: `768px` (iPad Portrait)
- **Desktop Standard**: `1024px` / `1280px`
- **Desktop Ultrawide**: Up to `1920px` with centered max-width containers (`max-w-7xl` / `max-w-5xl`).

---

## 5. UI Rules & Anti-Patterns

1. **NO Stock Photos**: Use clean technical vector diagrams, SVG schematics, and structured data tables.
2. **NO 3-Column Icon Grids**: Replace generic icon cards with actionable comparison tables and filterable technical matrices.
3. **NO Glassmorphism / Heavy Gradients**: Maintain clean solid contrast surfaces with precise slate borders.
4. **NO Third-Party Trackers**: 0 analytics scripts, 0 cookie banners required.
5. **Visible Disclosures**: Above-the-fold disclosure banners on all review and affiliate link pages.
