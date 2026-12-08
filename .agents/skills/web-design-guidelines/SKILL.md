---
name: web-design-guidelines
description: "Vercel Web Interface Guidelines. Use when designing, building, or auditing web UI code for accessibility, focus states, forms, animations, performance, Core Web Vitals, and responsive behavior."
---

# Web Interface Guidelines (Vercel Labs Standard)

Audit and guide UI code against modern web interface best practices, Core Web Vitals, and strict accessibility.

## 1. Accessibility (WCAG 2.2 AA / AAA)
- **Buttons vs Links:** Always use `<button>` for actions and `<a>`/`<Link>` for navigation. Never `<div onClick>`.
- **Icon-only Buttons:** Every icon button must have a descriptive `aria-label` or visually hidden text.
- **Decorative Media:** Decorative icons and illustrations must have `aria-hidden="true"`. Images need `alt` (or `alt=""` if purely decorative).
- **Form Controls:** Every form input must have an associated `<label>` (via `for`/`id` or wrapping `<label>`) or `aria-label`.
- **Keyboard Navigation:** Tab order must strictly mirror visual order. All interactive elements must support `Enter` and `Space`.
- **Live Updates:** Async status changes, notifications, and toast alerts must use `aria-live="polite"` or `role="status"`.
- **Semantic Hierarchy:** Use sequential `<h1>` through `<h6>` without skipping levels. Include a skip link for main content.

## 2. Focus States & Safe Areas
- **Visible Focus Rings:** Never use `outline: none` or `outline-none` without providing an explicit `:focus-visible` replacement.
- **Prefer `:focus-visible`:** Use `:focus-visible` instead of `:focus` so mouse clicks don't show an unnatural ring.
- **Compound Controls:** Use `:focus-within` on parent containers when an inner input receives focus.
- **Unobscured Focus:** Sticky headers, floating booking bars, and bottom sheets must never cover a focused element.
- **Mobile Safe Areas:** Floating bars and bottom CTAs must always include `env(safe-area-inset-bottom)` and `env(safe-area-inset-top)`.

## 3. Forms & Data Entry
- **Autocomplete & Types:** Always provide standard `autocomplete` attributes and semantic types (`email`, `tel`, `url`, `number`).
- **Never Block Paste:** Never intercept or block `paste` events (`preventDefault` on paste is forbidden).
- **Accessible Hit Targets:** Checkbox/radio controls and their accompanying text labels must share a single clickable hit area.
- **Inline Validation:** Present errors directly adjacent to the offending input, not solely in a distant summary. Focus the first invalid field upon submission.
- **Button Loading States:** Keep submit buttons active until the async request starts; show an inline spinner/progress indicator during transit.

## 4. Animation & Motion Design
- **Respect Motion Preferences:** Always gate animations behind `@media (prefers-reduced-motion: no-preference)`. Under reduced motion, replace with subtle cross-fades or disable.
- **Compositor Only:** Animate only `transform` and `opacity` properties. Never animate `width`, `height`, `margin`, or `padding` (causes layout thrashing).
- **No `transition: all`:** Explicitly declare animated properties (e.g., `transition: transform 0.2s ease, opacity 0.2s ease`).
- **Interruptible Motion:** Interactive animations must be cancelable and responsive if the user taps or gestures mid-flight.

## 5. Typography & Text Hygiene
- **No Widows:** Apply `text-wrap: balance` on headlines and `text-wrap: pretty` on paragraphs to prevent single dangling words.
- **Tabular Numbers:** Use `font-variant-numeric: tabular-nums` for price lists, countdowns, timestamps, and comparison tables.
- **Punctuation Hygiene:** Use real ellipsis `…` instead of three dots `...`, and curly quotes `“` `”` for editorial copy.
- **Non-breaking Spaces:** Bind currency symbols, keyboard shortcuts, and small units with `&nbsp;` (e.g., `$100&nbsp;COP`, `10&nbsp;MB`).

## 6. Images & Performance (Core Web Vitals)
- **Zero Layout Shift (CLS < 0.1):** Every `<img>` must declare explicit `width` and `height`, or use modern CSS `aspect-ratio`.
- **Lazy Loading:** Apply `loading="lazy"` to all below-the-fold media.
- **Above-the-fold Priority:** Crucial hero images must have `fetchpriority="high"`.
- **DOM Batching:** Never interleave DOM style reads (`getBoundingClientRect`, `offsetHeight`) with DOM writes in animation loops.
