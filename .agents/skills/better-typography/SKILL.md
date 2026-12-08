---
name: better-typography
description: "Calibrates type scales, line measure (characters per line), tabular numbers, font pairings, optical kerning, and micro-typography formatting for web and mobile interfaces."
---

# Better Typography - Editorial & Interface Standards

Type engineering principles to ensure exceptional readability, hierarchy, and optical balance.

## 1. Line Measure & Character Limits (The 45–75 Rule)
- **Desktop Paragraphs:** Restrict body text to between 45 and 75 characters per line (optimal ~65 chars). Longer lines cause reader eye fatigue and missed lines when scanning down.
  `max-width: 65ch;`
- **Mobile Paragraphs:** Keep between 35 and 55 characters per line.
- **Never Stretch Full-Width:** Never allow long-form descriptions to stretch 100% across ultra-wide monitors or tablet screens.

## 2. Line Heights & Heading Ratios
- **Body Text:** Use `line-height: 1.5` to `1.65` for continuous reading.
- **Headings & Titles:** As font size increases, line-height MUST decrease:
  - Small text (14px): `line-height: 1.5`
  - Body text (16px): `line-height: 1.5`
  - Subheadings (20–24px): `line-height: 1.35`
  - Main titles (32–48px+): `line-height: 1.15` to `1.2`
  - Letter-spacing: Titles benefit from tighter tracking (`letter-spacing: -0.02em` to `-0.03em`), while small uppercase labels require expanded tracking (`letter-spacing: 0.05em` to `0.08em`).

## 3. Tabular Numbers (Data & Pricing)
- Always enable tabular (monospace) figures for prices, countdowns, clocks, dates, and metric data:
  ```css
  font-variant-numeric: tabular-nums;
  ```
- **Why:** Prevents visual jittering when quantities change, and guarantees column digits align vertically in pricing summaries.

## 4. Minimum Touch Font Size on Mobile
- **Form Inputs:** Minimum `16px` on mobile screens to prevent automatic iOS Safari viewport zoom.
- **Body Text:** Never drop body paragraphs below `14px` on mobile (`15px` to `16px` recommended).
- **Metadata / Chips:** Smallest allowed micro-copy is `11px` / `0.72rem`. Anything smaller is illegible for accessibility standards.

## 5. Widow Prevention
- Headings must avoid single-word dangling orphans on the final line:
  ```css
  h1, h2, h3, h4 {
    text-wrap: balance;
  }
  p {
    text-wrap: pretty;
  }
  ```
