# Design System Document: The Executive Remote

## 1. Overview & Creative North Star: "The Digital Curator"
To move beyond the generic "job board" aesthetic, this design system adopts the Creative North Star of **The Digital Curator**. Unlike standard apps that feel like cluttered databases, this system treats career opportunities as high-end editorial content. 

The experience is defined by **Intentional Asymmetry** and **Tonal Depth**. We reject the rigid, boxy grid in favor of a fluid, layered composition. By utilizing overlapping elements and dramatic shifts in typography scale, we create a sense of professional "weight" and sophisticated calm. The layout should feel like a premium digital workspace—uncluttered, authoritative, and frictionless.

---

## 2. Colors & Surface Philosophy
The palette is rooted in deep architectural tones, punctuated by a high-energy "Electric Cyan" to drive action.

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are strictly prohibited for sectioning or defining cards. Boundaries must be established exclusively through background color shifts.
*   **Example:** A `surface-container-low` section sitting on a `surface` background.
*   **Rationale:** Traditional lines create visual noise; tonal shifts create "soul" and professional polish.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers, similar to stacked sheets of frosted glass.
*   **Base:** `surface` (#f8f9fa) for the main application background.
*   **Nesting:** Use `surface-container-low` for large content areas. Within those, place `surface-container-lowest` (#ffffff) cards to create a natural, "lifted" hierarchy.

### The "Glass & Gradient" Rule
To elevate the app's signature, use **Glassmorphism** for floating elements (like bottom navigation bars or sticky headers). Apply a semi-transparent `surface` color with a `backdrop-filter: blur(20px)`. 
*   **Signature Textures:** For primary CTAs, use a subtle linear gradient from `primary` (#006672) to `primary_container` (#008190) at a 135-degree angle. This adds a three-dimensional "sheen" that flat fills lack.

---

### 3. Typography: The Editorial Voice
We use a dual-typeface system to balance character with utility. **Manrope** provides a modern, geometric authority for headlines, while **Inter** handles the heavy lifting of data-dense job descriptions.

*   **Display (Manrope):** Large, bold, and expressive. Use `display-lg` (3.5rem) for welcome screens or empty states to create an "Editorial" feel.
*   **Headline (Manrope):** Use `headline-sm` (1.5rem) for job titles. The tight tracking and geometric curves convey high-end precision.
*   **Body (Inter):** All job details must use `body-md` (0.875rem) with a generous line height (1.5x) to ensure readability during long browsing sessions.
*   **Labels (Inter):** Use `label-md` in all-caps with +5% letter spacing for categories (e.g., "REMOTE," "FULL-TIME") to create a sense of "Metadata Luxury."

---

## 4. Elevation & Depth: Tonal Layering
We achieve a "Sophisticated" vibe by abandoning heavy drop shadows in favor of ambient light physics.

*   **The Layering Principle:** Depth is achieved by stacking. A `surface-container-lowest` card placed on a `surface-container-low` background creates a soft, effortless lift.
*   **Ambient Shadows:** For high-priority floating elements (like a "Quick Apply" button), use an extra-diffused shadow:
    *   *Offset:* 0px 8px | *Blur:* 24px | *Color:* `on-surface` at 6% opacity.
*   **The "Ghost Border" Fallback:** If accessibility requires a border (e.g., in high-contrast mode), use `outline-variant` at **15% opacity**. Never use 100% opaque outlines.
*   **Glassmorphism:** Use `primary_fixed_dim` with 40% opacity and a heavy blur for background "blobs" behind cards to simulate a light source coming from behind the UI.

---

## 5. Components

### Cards & Lists
*   **The Divider Ban:** Never use lines to separate jobs. Use `md` (0.75rem) or `lg` (1rem) vertical spacing.
*   **Job Cards:** Use `xl` (1.5rem) corner radius. Background: `surface-container-lowest`. Padding: 20px. 

### Buttons
*   **Primary:** `primary` fill, `on-primary` text. `xl` (1.5rem) or `full` (pill) radius. No border.
*   **Secondary:** `secondary_container` fill. Used for "Save Job" or "Filter."
*   **Tertiary:** No fill. `primary` text. Use for low-emphasis actions like "View More."

### Input Fields
*   **Style:** Minimalist. No bottom line. Use `surface-container-highest` as a soft-filled background with `lg` (1rem) corner radius. 
*   **States:** On focus, transition the background to `primary_fixed` at 20% opacity.

### Additional Signature Components
*   **The "Status Pillar":** Instead of a standard tag, use a 4px wide vertical bar of `secondary` color on the left edge of a job card to indicate "New" or "Urgent."
*   **Micro-Interactions:** When scrolling, the "Apply" FAB (Floating Action Button) should shrink into an icon-only state using `surface-tint` to maintain a clean viewport.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical margins. For example, a 24px left margin and 16px right margin for headline elements to create an editorial "break."
*   **Do** use `primary_fixed_dim` for subtle background highlights behind important text.
*   **Do** prioritize whitespace. If it feels "empty," it’s likely working.

### Don't
*   **Don't** use pure black (#000000). Use `on-surface` (#191c1d) for all "black" text to maintain the slate-navy sophistication.
*   **Don't** use standard Material Design "Card Shadows." Our shadows must be nearly invisible, felt rather than seen.
*   **Don't** use sharp 90-degree corners. Even the smallest element should have at least a `sm` (0.25rem) radius to maintain the "Modern & Professional" softness.