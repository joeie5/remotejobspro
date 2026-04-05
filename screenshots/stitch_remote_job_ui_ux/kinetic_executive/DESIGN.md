# Design System Specification: The Executive Editorial

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Curator"**

This design system rejects the "SaaS-standard" look of rigid grids and heavy borders. Instead, it adopts a high-end editorial philosophy. We treat the interface as a premium digital publication—where whitespace is a luxury, typography is authoritative, and depth is achieved through light and layering rather than lines. 

By utilizing intentional asymmetry and a "vibrant-professional" palette, we move away from the stale corporate blues of the past. This system is designed to feel "alive"—responsive to the touch, visually deep, and intellectually sophisticated. We are not just building a job board; we are crafting a career stage for the world's top talent.

---

## 2. Colors & Surface Philosophy

### The Palette
We utilize a core of deep Electric Indigo paired with high-energy tertiary accents to create a "vibrant-premium" aesthetic.

*   **Primary (#4a40e0):** Our "Electric Indigo." Used for core branding and high-level interaction.
*   **Secondary (#aa2c32):** A sophisticated deep coral for secondary actions.
*   **Tertiary (#4f6300 / #d3fe3e):** Our "Lime High-Contrast." Reserved strictly for primary CTAs and status indicators that need to "pop" against the indigo.
*   **Neutral/Background (#faf4ff):** A tinted, warm-white "Paper" base that prevents the clinical feel of pure #FFFFFF.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning content. Boundaries must be defined through:
1.  **Background Shifts:** Transitioning from `surface` to `surface-container-low`.
2.  **Whitespace:** Using the spacing scale to create distinct visual groupings.
3.  **Tonal Transitions:** Subtle shifts in color temperature to denote a new functional area.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the `surface-container` tiers to create depth:
*   **Base:** `surface` (#faf4ff)
*   **Nesting Level 1:** `surface-container-low` (#f5eeff) for secondary sections.
*   **Nesting Level 2:** `surface-container` (#ede4ff) for cards or interactive modules.
*   **Floating/Active:** `surface-container-highest` (#e2d7ff) for elements that require immediate attention.

### The "Glass & Gradient" Rule
To inject "soul" into the interface:
*   **Hero Sections:** Use a subtle linear gradient from `primary` (#4a40e0) to `primary-container` (#9795ff) at a 135-degree angle.
*   **Glassmorphism:** For floating navigation or modal overlays, use `surface` at 80% opacity with a `24px` backdrop-blur. This ensures the vibrant background colors bleed through, creating an integrated, premium feel.

---

## 3. Typography
We use a dual-font system to balance "High-End Editorial" with "Utility Performance."

*   **Display & Headlines (Manrope):** Chosen for its modern, geometric-yet-organic curves. Use `display-lg` and `headline-lg` with tighter letter-spacing (-0.02em) to create a bold, "magazine-cover" impact.
*   **Body (Manrope):** Set at `body-lg` (1rem) for maximum readability. The generous x-height of Manrope ensures executive-level clarity.
*   **Labels & Metadata (Inter):** We switch to Inter for `label-md` and `label-sm`. Inter’s mechanical precision is perfect for small-scale data like salaries, locations, and timestamps.

**Hierarchy Goal:** Large, expressive headlines paired with highly functional, clean metadata.

---

## 4. Elevation & Depth

### The Layering Principle
Depth is achieved by "stacking" tones. Place a `surface-container-lowest` (#ffffff) card on top of a `surface-container-low` (#f5eeff) background. This creates a "soft lift" that feels natural and architectural.

### Ambient Shadows
Avoid heavy, dark shadows. When an element must "float" (e.g., a primary modal):
*   **Color:** Use a 6% opacity version of `on-surface` (#32294f).
*   **Blur:** Minimum `40px` spread.
*   **Y-Offset:** `20px`.
This mimics soft, natural ambient light rather than a harsh artificial drop shadow.

### The "Ghost Border" Fallback
If a border is required for accessibility (e.g., in high-contrast scenarios), use a "Ghost Border":
*   **Token:** `outline-variant` (#b2a6d5) at **15% opacity**.
*   **Rule:** Never use 100% opaque borders.

---

## 5. Components

### Buttons
*   **Primary CTA:** Uses `tertiary-container` (#d3fe3e) with `on-tertiary-container` text. This lime-on-dark provides the highest energy. Roundedness: `md` (0.75rem).
*   **Secondary:** `primary` (#4a40e0) with `on-primary` text.
*   **Tertiary (Ghost):** No background. Text uses `primary`. Interaction state uses a `surface-container-high` background tint.

### Input Fields
*   **Style:** Minimalist. No bottom line. Use `surface-container-low` as the background fill.
*   **State:** On focus, the background shifts to `surface-container-lowest` and a 2px `primary` "Ghost Border" appears at 40% opacity.

### Cards (The Job Tile)
*   **Layout:** No borders. Use `surface-container` background. 
*   **Interaction:** On hover, the card should scale slightly (1.02x) and the shadow should transition from "Ambient" to "Elevated."
*   **Rules:** Forbid dividers. Separate the Job Title, Company, and Salary using vertical padding (1.5rem) and typographic weight shifts.

### Chips (Specialism Tags)
*   Use `primary-container` with `on-primary-container` text. 
*   Corner radius: `full` (9999px) for a "pill" look that contrasts against the `md` radius of cards.

---

## 6. Do’s and Don’ts

### Do:
*   **Use Asymmetry:** Place hero images slightly off-grid or overlapping container edges to create a bespoke, editorial feel.
*   **Embrace Whitespace:** If a section feels crowded, double the padding. Premium is synonymous with "breathing room."
*   **Color as Information:** Use the `secondary` coral strictly for "Urgent" or "New" badges to maintain its high-contrast impact.

### Don't:
*   **Don't use Dividers:** Never use a horizontal line to separate two list items. Use a `1px` shift in background color or simply increase the margin.
*   **Don't use Pure Black:** Text should always be `on-surface` (#32294f), which is a deep, sophisticated navy-purple, never #000000.
*   **Don't Default to 4px Corners:** This system thrives on the `8px-12px` range. Anything sharper feels too "legacy tech"; anything rounder feels too "consumer toy."

---
*Document Version 1.0 | Prepared for Junior Design Teams*