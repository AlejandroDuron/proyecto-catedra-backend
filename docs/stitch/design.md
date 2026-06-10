# Design System Specification
> For use with Stitch AI — transforms an existing dashboard into this aesthetic

---

## 1. Aesthetic Direction

**Style:** Refined light-mode SaaS dashboard — soft neomorphic surfaces, clean typographic hierarchy, and data-dense layouts with breathing room.

**Mood:** Professional, calm, trustworthy. The interface feels like a premium fintech or analytics product: nothing flashy, everything purposeful. Depth comes from layered white cards over a warm neutral background, not from gradients or color saturation.

**Personality:** Quiet confidence. Functional but never sterile. Every metric is legible at a glance. Charts are expressive but restrained.

---

## 2. Color Palette

```
/* Core surfaces */
--color-page-bg:        #E8E8E8;   /* Outer canvas — medium-light warm gray */
--color-app-bg:         #F2F2F2;   /* Main app shell background */
--color-card-bg:        #FFFFFF;   /* Elevated cards and panels */
--color-sidebar-bg:     #F5F5F5;   /* Sidebar — slightly off-white */
--color-active-item-bg: #FFFFFF;   /* Active nav item pill — pure white with shadow */

/* Text */
--color-text-primary:   #1A1A1A;   /* Headings, bold labels */
--color-text-secondary: #6B6B6B;   /* Body, nav items, sub-labels */
--color-text-muted:     #B0B0B0;   /* Placeholder, inactive states */
--color-text-disabled:  #D0D0D0;   /* Ghosted/faded values */

/* Accent — Green (positive/up trend) */
--color-accent-green:   #5DBF8A;   /* Sparkline strokes, up-trend indicators */
--color-accent-green-bg:#EAF7F0;   /* Badge background for positive delta */
--color-accent-green-text: #2E8A5A;

/* Accent — Red/Coral (negative/down trend) */
--color-accent-red:     #F07070;   /* Down-trend indicators */
--color-accent-red-bg:  #FEF0F0;

/* Accent — Orange (badges, logo mark) */
--color-accent-orange:  #F5893A;   /* Draft count badge, brand logo square */
--color-accent-orange-bg: #FEF3EA;

/* Accent — Blue (charts, active data) */
--color-accent-blue:    #4B6EF5;   /* Bar charts, active series */
--color-accent-blue-mid:#7B9BFF;   /* Secondary blue data */
--color-accent-blue-light: #B8CAFF; /* Tertiary blue / striped patterns */

/* Accent — Pink/Magenta (secondary chart series) */
--color-accent-pink:    #E85B8A;   /* Retention chart line */

/* UI chrome */
--color-border:         #E4E4E4;   /* Subtle dividers, card outlines */
--color-border-active:  #CECECE;   /* Focused / hover borders */
--color-shadow-sm:      0 1px 3px rgba(0,0,0,0.06);
--color-shadow-md:      0 4px 12px rgba(0,0,0,0.08);
--color-shadow-lg:      0 8px 24px rgba(0,0,0,0.10);

/* Nav active pill */
--color-nav-active-shadow: 0 2px 8px rgba(0,0,0,0.10);

/* AI / sparkle prompt area */
--color-prompt-bg:      #EEF2FF;   /* Very light blue-tinted background */
```

---

## 3. Typography

```
/* Font stack */
--font-display:   'DM Sans', sans-serif;       /* Page titles, hero numbers */
--font-body:      'DM Sans', sans-serif;       /* Nav, labels, body */
--font-mono:      'DM Mono', monospace;        /* Tagged code chips e.g. /successful payments */

/* Scale */
--text-hero:      clamp(2.5rem, 5vw, 3.5rem); /* "Product overview" page title */
--text-xl:        1.75rem;   /* Section header e.g. "Overview" */
--text-metric:    2.8rem;    /* KPI numbers — $128k, 512, 106k, $41.5 */
--text-metric-lg: 4.5rem;    /* Giant hero metric — 75% */
--text-lg:        1.125rem;  /* Card section labels */
--text-base:      0.9375rem; /* Body, nav items */
--text-sm:        0.8125rem; /* Sub-labels, "vs last year", captions */
--text-xs:        0.6875rem; /* Badge numbers, micro labels */

/* Weight */
--weight-bold:    700;
--weight-semibold:600;
--weight-medium:  500;
--weight-regular: 400;

/* Rendering */
font-smoothing: antialiased;
letter-spacing: -0.01em for headings, 0 for body;
```

### Usage rules
- Page title: `--font-display`, `--text-hero`, `--weight-bold` (first word) + `--weight-regular` (second word, lighter visual split — e.g. **Product** *overview*)
- Card section headings: `--text-xl`, `--weight-semibold`
- KPI metric numbers: `--text-metric`, `--weight-bold`, `--color-text-primary`
- Ghosted/inactive metrics: same size, `--color-text-disabled`
- Nav labels: `--text-base`, `--weight-medium` active / `--weight-regular` inactive
- Delta badges: `--text-sm`, `--weight-semibold`
- "vs last year" companion text: `--text-sm`, `--color-text-secondary`

---

## 4. Layout & Spacing

```
/* App shell */
--sidebar-width:       280px;
--topnav-height:       64px;
--page-padding-x:      32px;
--page-padding-y:      28px;

/* Card system */
--card-radius:         16px;
--card-padding:        24px;
--card-gap:            16px;

/* Grid */
--grid-cols-main:      repeat(2, 1fr);   /* KPI cards side-by-side */
--grid-gap:            16px;
```

### Structure — Left-sidebar layout (Image 1 style)
- Fixed left sidebar (280px) with logo at top, vertical nav below
- Main content area fills remaining width
- Page title centered above content panel (large typographic hero)
- Content lives inside a single large white rounded card (`--card-radius: 16px`) that acts as the "panel"
- Inside the panel: horizontal KPI cards split left/right, sparkline charts embedded right-aligned inside each KPI card

### Structure — Top-nav layout (Image 2 style)
- Full-width white top nav bar (64px height) with logo-left, nav-center, date-pickers-right
- Page title ("Overview") left-aligned below nav, very large
- Content in white rounded cards below, spanning a 2/3 + 1/3 column split
- Inner sections ("Payments", "Retention", "Transactions") are sub-cards with their own padding and subtle shadow
- AI prompt drawer slides up from bottom of chart card

---

## 5. Component Specifications

### 5.1 Sidebar Navigation

```
Background:         var(--color-sidebar-bg)
Border-right:       1px solid var(--color-border)
Padding:            20px 16px

Logo area:
  - Icon: rounded square or shield shape, dark fill with quadrant cutouts
  - Size: 40×40px, margin-bottom: 32px

Nav group label (e.g. "Product"):
  - font-weight: 600, color: --color-text-primary
  - Icon: 20×20px, stroke, color matches text

Nav item (inactive):
  - padding: 10px 12px
  - color: --color-text-secondary
  - border-radius: 10px
  - icon + label side by side, gap: 10px

Nav item (active — "Overview"):
  - Background: --color-card-bg (white)
  - box-shadow: --color-nav-active-shadow
  - border-radius: 10px
  - font-weight: 600
  - color: --color-text-primary

Expandable group arrow:
  - Chevron icon, 16px, right-aligned, rotates 180° when open

Badge (count pill):
  - Orange: background --color-accent-orange, text white, font-size --text-xs
  - Green: background --color-accent-green, text white
  - shape: pill (border-radius: 999px), padding: 2px 7px
  - float right in nav item row

Sub-items (indented):
  - padding-left: 36px
  - font-weight: --weight-regular
  - color: --color-text-secondary
```

### 5.2 Top Navigation (Image 2)

```
Background:     white
Height:         64px
padding:        0 32px
border-bottom:  1px solid var(--color-border)

Logo:
  - Orange rounded square icon (8px radius) + "zentra" wordmark
  - font-weight: 600, font-size: 1.125rem

Nav links (center):
  - gap: 4px between items
  - Active: dark pill (background #1A1A1A, color white, border-radius: 10px, padding: 8px 18px)
  - Inactive: color --color-text-secondary, padding: 8px 18px

Date pickers (right):
  - Outlined chips with calendar icon, font-size: --text-sm
  - border: 1px solid --color-border, border-radius: 8px, padding: 6px 12px
  - "compared to" plain text label between them
```

### 5.3 KPI / Metric Cards

```
Container:
  border-radius:  --card-radius
  background:     --color-card-bg
  padding:        --card-padding
  box-shadow:     --color-shadow-sm

Icon badge (top of card):
  - Circle, background: #F0F0F0 (light gray)
  - Size: 52px diameter
  - Icon inside: 22px, stroke, --color-text-secondary

Metric label:
  - "Earning", "Customer" etc.
  - font-size: --text-lg, font-weight: --weight-semibold
  - color: --color-text-secondary (secondary cards) / --color-text-primary (active)
  - Inline help icon (ⓘ): 16px circle, right of label, --color-text-muted

KPI number:
  - Active: font-size: --text-metric, --weight-bold, --color-text-primary
    Dollar prefix: font-size: 1.5rem, --weight-regular (slightly smaller)
  - Inactive / ghosted: same size, color --color-text-disabled

Sparkline chart:
  - Positioned right half of card
  - Stroke only (no fill), line-width: 2.5px
  - Color: --color-accent-green (positive) or --color-accent-red (negative)
  - Smooth bezier curves
  - No axes, no labels, no grid

Delta badge:
  - "↑ 36.8%": background --color-accent-green-bg, color --color-accent-green-text
  - "↓ 36.8%": background --color-accent-red-bg, color --color-accent-red
  - border-radius: 6px, padding: 4px 8px
  - Arrow icon + percentage, font-weight: --weight-semibold, font-size: --text-sm
  - Followed by "vs last year" in --color-text-secondary, --text-sm
```

### 5.4 Funnel / Waterfall Bar Chart (Image 2)

```
Chart type:     Vertical bar chart with funnel/waterfall layout
Bar style:
  - Active (selected): Solid blue fill with subtle gradient top→bottom (#4B6EF5 → #6B8EFF)
  - Inactive: Diagonal hatching pattern (45°, --color-accent-blue-light at low opacity)
  - Bar border-radius: 4px top edges only

Column headers:
  - Metric label: --text-xs, --color-text-muted, above number
  - Metric value: --text-metric (2rem), --weight-semibold
    Active column: --color-text-primary
    Inactive: --color-text-muted

Y-axis:
  - Left side, values only (30k, 40k, 50k…), --text-xs, --color-text-muted
  - No axis line, no grid lines (pure clean look)

Tooltip (on hover):
  - White pill / bubble, slight shadow
  - "48.6k transactions | Conversion: 89% | Drop-off: -11%"
  - font-size: --text-sm, --weight-medium
  - border-radius: 20px, padding: 8px 14px

Small indicator bar:
  - Short accent bar above each inactive column (4px tall, --color-accent-blue-light)
  - Indicates comparison period
```

### 5.5 AI Prompt Drawer

```
Trigger:        Collapsible section at bottom of chart panel
Background:     var(--color-prompt-bg) — very light blue-tinted
border-radius:  12px
padding:        14px 16px

Header row:
  - ✦ sparkle icon (left), "What would you like to explore next?" label
  - font-weight: --weight-medium, font-size: --text-base
  - Collapse chevron icon (right)

Input row:
  - White input field, border-radius: 10px, full-width
  - Typing text: --color-text-primary, --text-base
  - Inline tag chip for referenced entity (e.g. "/successful payments"):
    - background: --color-accent-orange-bg
    - color: --color-accent-orange
    - font-family: --font-mono
    - border-radius: 6px, padding: 2px 6px
  - Blinking cursor at end
```

### 5.6 Retention Chart

```
Type:         Step-line / histogram line chart
Line color:   --color-accent-pink (#E85B8A)
Line width:   1.5px
No fill under line

Data label bubble:
  - Small white pill with value ("42%")
  - Drop shadow, positioned at peak
  - font-size: --text-sm, --weight-semibold

Background:   --color-card-bg
```

### 5.7 Transactions Widget

```
Large number:   "106k" — --text-metric, --weight-bold
Dot-matrix chart:
  - Grid of circles (dots), 5 rows × ~12 columns
  - Color scale: light green → medium green → dark green (intensity = volume)
  - Dot size: 6px diameter, gap: 3px

Peak label:
  - Rounded chip: "Peak: Wed"
  - background: white, border: 1px solid --color-border
  - border-radius: 999px, padding: 4px 10px, font-size: --text-xs

vs. last period:
  - Right-aligned, "--text-sm", "--color-text-secondary"
  - Bold value "+34,002" in --color-text-primary
```

### 5.8 Gross Volume / Insight Panel

```
Background:   Gradient mesh — soft coral-to-blue-to-peach ambient gradient
              Use CSS: background: radial-gradient(ellipse at 30% 40%, #F8A090 0%, transparent 55%),
                                   radial-gradient(ellipse at 70% 60%, #90A8F8 0%, transparent 55%),
                                   #F5EDE8;
border-radius: --card-radius

Large metric:
  - "$41,5..." — clipped by panel edge (intentional overflow)
  - font-size: --text-metric-lg, --weight-bold

Category breakdown (right sidebar):
  - "Online Payments" — thick green progress bar
  - "Subscriptions" — thick blue progress bar
  - "In-Store Sales" — thick pink/red progress bar
  - Bar height: 6px, border-radius: 3px, full-width of sidebar

Insights badge:
  - "💡 Insights" pill at bottom-right
  - background: rgba(255,255,255,0.5), backdrop-blur
  - border-radius: 999px, font-size: --text-sm
```

### 5.9 Section Cards ("Payments", "Retention", "Transactions")

```
background:     --color-card-bg
border-radius:  --card-radius
box-shadow:     --color-shadow-sm
padding:        20px 20px 16px

Card title:
  - font-size: --text-lg, --weight-semibold, --color-text-primary
  - Left-aligned

Overflow menu (⋯):
  - Circle button, 32px, border: 1px solid --color-border
  - Top-right corner of card
```

---

## 6. Interaction & Motion

- **Nav expand/collapse:** Chevron rotates 180° on toggle, sub-items slide down (height transition, 200ms ease-out)
- **Active nav item:** Background fades in (opacity + scale: 0.98→1.0, 150ms)
- **Tooltip on chart hover:** Fades in (opacity 0→1, 120ms), follows cursor smoothly
- **Metric cards:** Subtle scale on hover (transform: scale(1.01), 150ms ease)
- **AI drawer toggle:** Slides up/down (max-height transition, 250ms ease-in-out)
- **Badge counts:** No animation — static; critical info must always be visible

---

## 7. Elevation System

| Level | Usage | Shadow |
|-------|-------|--------|
| 0 | Page background | none |
| 1 | Sidebar, top nav | `0 1px 0 rgba(0,0,0,0.06)` |
| 2 | Standard cards | `0 1px 3px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)` |
| 3 | Active nav pill | `0 2px 8px rgba(0,0,0,0.10)` |
| 4 | Tooltips, dropdowns | `0 8px 24px rgba(0,0,0,0.12)` |

---

## 8. Icon Style

- **Set:** Outline/stroke icons (not filled), consistent 1.5px stroke weight
- **Size:** 20px in nav, 16px in inline contexts, 22px in icon badges
- **Color:** Match text context — secondary for inactive, primary for active
- **Custom shapes:** Logo uses geometric quadrant-cutout shield; brand icon uses rounded square with diagonal slash mark (Zentra-style)

---

## 9. Do's and Don'ts

### ✅ Do
- Use layered white cards over the warm gray background for depth
- Keep charts minimal — no grid lines, no axis borders, strokes only for sparklines
- Use color sparingly: green for up, red for down, orange for attention, blue for primary data
- Let large metric numbers breathe — generous line-height and whitespace around them
- Mix font weights within a heading to create visual hierarchy (bold + light)
- Keep the AI prompt drawer subtle — it should feel native, not intrusive

### ❌ Don't
- No dark mode — this aesthetic is strictly light
- No heavy drop shadows — elevation is whisper-soft
- No gradients on buttons or nav items — those are flat
- No icon fills — always stroke/outline
- No grid lines on charts — the space itself IS the grid
- Don't use purple or teal as primary accents — the palette is warm-neutral + functional (green/red/orange/blue)
- Don't compress the KPI numbers — they need to be large and immediately scannable
- No rounded pill buttons for primary actions — use rounded rectangle (10px radius)

---

## 10. Responsive Behavior

- Sidebar collapses to icon-only rail at < 900px width
- Top nav collapses to hamburger at < 768px
- KPI cards stack vertically below 640px
- Charts maintain minimum 200px height; sparklines simplify to single stroke
- Date pickers condense to icon-only at small widths

---

## 11. Summary Card — Quick Reference

| Token | Value |
|-------|-------|
| Page background | `#E8E8E8` |
| Card background | `#FFFFFF` |
| Primary text | `#1A1A1A` |
| Secondary text | `#6B6B6B` |
| Green accent | `#5DBF8A` |
| Red accent | `#F07070` |
| Orange accent | `#F5893A` |
| Blue accent | `#4B6EF5` |
| Pink accent | `#E85B8A` |
| Card radius | `16px` |
| Font family | DM Sans + DM Mono |
| Shadow (card) | `0 1px 3px rgba(0,0,0,0.06)` |
| Nav active shadow | `0 2px 8px rgba(0,0,0,0.10)` |
