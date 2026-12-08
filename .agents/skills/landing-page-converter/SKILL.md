---
name: landing-page-converter
description: "Optimizes landing pages, product cards, booking wizards, and checkout funnels for maximum conversion (CRO), mobile ergonomics (thumb-zone), and trust proof."
---

# Landing Page & Booking Funnel Conversion (CRO Luxe)

Conversion architecture for luxury travel, ecotourism, experiences, and booking platforms.

## 1. Ergonomic Mobile Thumb-Zone (Sticky CTA)
- **Primary Conversion Anchor:** In mobile views, the primary action (e.g. `RESERVAR`, `COMPRAR`) must be pinned to the bottom screen edge in an ergonomically accessible thumb zone.
- **Floating Bar Architecture:**
  - Left column: Price breakdown (`$2.891.700 COP / persona`) with tabular numerals and star rating.
  - Right column: High-contrast primary CTA button (minimum `48px` height, full tap target).
  - Safe Area Padding: Always include `padding-bottom: max(14px, env(safe-area-inset-bottom, 14px))`.

## 2. Social Proof & Trust Anchors
- **Above the Fold:** Present ratings (`★ 4.9`), traveler counts (`+1.200 viajeros felices`), and verified operator badges within the first screen view.
- **Security Micro-Copy:** Under payment buttons and form submit actions, include discreet trust badges:
  - *"Pago seguro cifrado SSL 256-bit"*
  - *"Confirmación instantánea con código QR"*
  - *"Cancelación flexible / Reembolso garantizado"*

## 3. Progressive Disclosure (Anti-Clutter)
- **Avoid Box-in-a-Box Syndrome:** Never nest borders within borders within borders.
- **Use Categorized Tabs or Clean Checklists:**
  - Collapse secondary fine print into expandable accordions.
  - Display "What's Included" as a 2-column checklist with minimalist SVG icons and green checkmarks, rather than heavy framed capsules.
- **Distinguish "Included" from "Not Included":** Group exclusions cleanly at the bottom with muted red/coral indicators (`✕`) so expectations are crystal clear before checkout.

## 4. Visual Scannability (F-Pattern & Z-Pattern)
- Modern travelers scan before reading. Every activity card must have:
  1. An authentic high-resolution image with visual depth.
  2. A concise bold title (`h3` / `h4`).
  3. Two to three core highlights (*"Guía certificado"*, *"Ingreso incluido"*).
  4. Descriptive copy capped at 2 to 3 readable lines.
