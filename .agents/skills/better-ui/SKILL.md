---
name: better-ui
description: "Polishes surfaces, geometry, icons, and motion with exact mathematical values for concentric border radius, optical alignment, layered shadows, image borders, and active press states."
---

# Better UI - Design Engineering Polish

Visual polish guidelines with exact values for surfaces, shadows, geometry, and micro-interactions.

## 1. Concentric Corner Radius Math
- **Formula:** Where nested surfaces share an even visible inset:
  `R_outer = R_inner + padding + border_width`
- **Why:** If the outer container and inner child use the same `border-radius`, the visual curve looks deformed and pinched at the corners.
- **Example:** If an inner card has `border-radius: 8px` and the outer container has `padding: 12px`, the outer container MUST have `border-radius: 20px` (8 + 12).
- **Cutoff:** Past `24px` of padding or asymmetric padding, treat them as independent optical layers.

## 2. Optical Alignment (Geometry vs Human Eye)
- **Visual Weight:** Geometric center is rarely optical center.
- **Icon Buttons:** Give buttons `2px` less padding on the icon side to compensate for the icon's visual balance.
- **Play Buttons / Triangles:** Shift right-pointing play triangles slightly to the right of geometric center (the mass is on the left).
- **Pills & Badges:** Uppercase and numbers often sit slightly low; nudge by `1px` vertically if baseline alignment looks off.

## 3. Elevation & Layered Shadows
- **Shadows for Depth, Borders for Structure:** Do not stack dark borders and heavy dark shadows simultaneously.
- **Layered Ambient Shadows:** Use multi-layered transparent shadows instead of a single harsh black shadow:
  ```css
  /* Subtle Luxe Card Shadow */
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 4px 12px rgba(0, 0, 0, 0.08),
    0 16px 32px rgba(0, 0, 0, 0.12);
  ```
- **Forced Colors Mode:** High-contrast modes strip `box-shadow`. Keep `border: 1px solid transparent` on elevated cards so Windows High Contrast mode still draws the card bounds.

## 4. Content Image Outlines
- **No Tinted Image Borders:** Give images a `1px` subtle outline in pure neutral black or white:
  - Light mode: `rgba(0, 0, 0, 0.08)` or `oklch(0 0 0 / 0.08)`
  - Dark mode: `rgba(255, 255, 255, 0.10)` or `oklch(1 0 0 / 0.10)`
- **Rule:** Never use tinted colors (e.g., green-tinted or blue-tinted borders) around photographic images, as it creates an artificial colored fringe around natural photos.

## 5. Micro-Interactions & Press Feedback
- **Active Scale:** Tappable primary buttons and cards should scale slightly on press:
  ```css
  button:active:not(:disabled) {
    transform: scale(0.97);
    transition: transform 120ms cubic-bezier(0.2, 0, 0, 1);
  }
  ```
- **Transitions, Not Keyframes:** Use CSS transitions or springs for interactive states so the animation can smoothly reverse mid-flight if the user lifts their finger.
- **High-Frequency Actions:** Keystrokes, hover states, and tab switches should have instant feedback or transitions of `150ms` or less. Reserve long animations (>300ms) only for view transitions or initial loading.
