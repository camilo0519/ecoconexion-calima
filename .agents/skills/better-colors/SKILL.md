---
name: better-colors
description: "Generates accessible color palettes, semantic design tokens, WCAG AA/AAA compliant text/surface pairings, and prevents dark mode contrast fatigue and unstyled raw hex values."
---

# Better Colors - Semantic Color Architecture

Rules for creating cohesive, accessible color systems in light and dark themes.

## 1. Zero Raw Hex in Components
- Never use raw hex values (e.g. `#dfa135`, `#05130b`) directly inside individual components or nested CSS selectors.
- Always map colors through a semantic token architecture:
  ```css
  :root {
    /* Primitives */
    --color-gold-500: #dfa135;
    --color-emerald-500: #34d399;
    --color-neutral-900: #0a1f11;
    --color-neutral-100: #f1f5f9;

    /* Semantic Tokens */
    --surface-page: var(--color-neutral-900);
    --surface-card: rgba(255, 255, 255, 0.03);
    --text-primary: #ffffff;
    --text-secondary: #e2e8f0;
    --text-muted: #94a3b8;
    --brand-accent: var(--color-gold-500);
    --status-success: var(--color-emerald-500);
  }
  ```

## 2. Preventing "Monochrome Dark Mode Fatigue"
- **The Anti-Pattern:** When designing a dark mode for a green brand, tinting both the background AND all the body text green creates eye strain (*"Green-on-green fatigue"*).
- **The Rule:** In dark interfaces:
  - Background can be a tinted dark slate/forest tone (e.g. `rgba(10, 31, 17, 0.98)`).
  - Body paragraphs MUST use a neutral or warm ivory/slate (e.g. `#e2e8f0`, `#f1f5f9`), NOT a colored green tint.
  - Reserve brand colors (emerald/gold) exclusively for badges, highlights, icons, and primary CTAs.

## 3. Strict Contrast Standards
- **Body Text:** Minimum **4.5:1** contrast ratio against its direct background surface.
- **Large Text (18pt+ / 24px+):** Minimum **3.0:1** contrast ratio.
- **Interactive UI Components & Borders:** Minimum **3.0:1** contrast ratio for input boundaries and button edges against adjacent surfaces.

## 4. The 60-30-10 Brand Harmony Rule
- **60% Dominant Surface:** Dark forest/slate background canvas.
- **30% Secondary Structure:** Subtle card surfaces, dividers, neutral typography.
- **10% Accent Energy:** Vibrant gold / emerald touches on active buttons, badges, and key conversions.
- Avoid introducing more than 2 high-saturation accent colors in a single card view.
