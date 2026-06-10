# FleetControl Frontend — Codex Build Instructions

> **Read this entire document before writing a single line of code.**
> These instructions define the visual system, structural rules, and asset sources for building the FleetControl frontend. The backend (Laravel + Sanctum) is already complete. Your task is to build **only the frontend UI**, pixel-faithful to the provided screenshots and design system.

---

## 0. Your First Step — Fetch the Stitch Assets

Before doing anything else, use the Stitch MCP to pull the reference screens and design system. These are your ground truth for every layout decision.

### Fetch the Dashboard screen
```
## Stitch Instructions
Get the images and code for the following Stitch project's screens:

Project:
  Title: Fleet Management System Interface
  ID: 1713144808610464390

Screens:
  1. Dashboard - FleetControl (Zentra Style)
     ID: 1500bf97bb1a4eeb848442852cff5dbe

Use a utility like `curl -L` to download the hosted URLs.
```

### Fetch the Vehicles screen
```
## Stitch Instructions
Get the images and code for the following Stitch project's screens:

Project:
  Title: Fleet Management System Interface
  ID: 1713144808610464390

Screens:
  1. Vehículos - FleetControl (Zentra Style)
     ID: 7997a5d39dfd4fb28a0eb3e46182b0e7

Use a utility like `curl -L` to download the hosted URLs.
```

### Fetch the Design System reference
```
## Stitch Instructions
Get the images and code for the following Stitch project's screens:

Project:
  Title: Fleet Management System Interface
  ID: 1713144808610464390

Screens:
  1. Design System
     ID: asset-stub-assets-12a8a8523c6c445aac5b36449667c131-1780351428146

Use a utility like `curl -L` to download the hosted URLs.
```

Study the downloaded images and HTML carefully. The Stitch code is your structural template; use it as-is or adapt it. The images are your visual specification.

---

## 1. Project Scope

Build a **multi-page HTML/CSS/JS frontend** for FleetControl, a fleet management admin suite. This is a **pure frontend build** — no backend logic, no API calls, no authentication flows. Use realistic placeholder/static data throughout.

The agent decides which pages to create based on the PRD and nav structure. At minimum, build the following views exactly as shown in the screenshots:

| Page | Screenshot reference |
|------|----------------------|
| **Dashboard** (Overview) | Stitch screen `1500bf97bb1a4eeb848442852cff5dbe` + Image 1 above |
| **Vehicles** (Gestión de Vehículos) | Stitch screen `7997a5d39dfd4fb28a0eb3e46182b0e7` + Image 2 above |

Additional pages the agent should stub out (can be minimal but must follow the same shell/nav structure):
- Fleets
- Drivers
- Routes
- Fuel
- Maintenance

---

## 2. Tech Stack

- **Tailwind CSS** via CDN (`https://cdn.tailwindcss.com?plugins=forms,container-queries`)
- **Google Fonts**: DM Sans (400, 500, 600, 700) + JetBrains Mono (400) + DM Mono (400)
- **Material Symbols Outlined** icon font (stroke/outline style, `wght` 300, `FILL` 0)
- **Vanilla JS** for any interactive states (nav toggles, hover states, tab switching)
- No React, no Vue, no build step — pure HTML files that open in a browser

---

## 3. The Design System — Non-Negotiable Tokens

These values come directly from `design.md` (the Zentra Design System). Every component must use them. Do not invent new values.

### Color Palette
```css
/* Core surfaces */
--color-page-bg:        #E8E8E8;
--color-app-bg:         #F2F2F2;
--color-card-bg:        #FFFFFF;
--color-sidebar-bg:     #F5F5F5;
--color-active-item-bg: #FFFFFF;

/* Text */
--color-text-primary:   #1A1A1A;
--color-text-secondary: #6B6B6B;
--color-text-muted:     #B0B0B0;
--color-text-disabled:  #D0D0D0;

/* Accents */
--color-accent-green:      #5DBF8A;
--color-accent-green-bg:   #EAF7F0;
--color-accent-green-text: #2E8A5A;
--color-accent-red:        #F07070;
--color-accent-red-bg:     #FEF0F0;
--color-accent-orange:     #F5893A;
--color-accent-orange-bg:  #FEF3EA;
--color-accent-blue:       #4B6EF5;
--color-accent-blue-mid:   #7B9BFF;
--color-accent-blue-light: #B8CAFF;
--color-accent-yellow:     #FBBF24;
--color-accent-pink:       #E85B8A;

/* Chrome */
--color-border:            #E4E4E4;
--color-border-active:     #CECECE;
--color-shadow-sm:         0 1px 3px rgba(0,0,0,0.06);
--color-shadow-md:         0 4px 12px rgba(0,0,0,0.08);
--color-shadow-lg:         0 8px 24px rgba(0,0,0,0.10);
--color-nav-active-shadow: 0 2px 8px rgba(0,0,0,0.10);
```

Translate these into the Tailwind config `extend.colors` object using the exact hex values. Do not rely on Tailwind's default palette for any of these — always map to the custom tokens above.

### Typography
```
Font: DM Sans (display + body), JetBrains Mono / DM Mono (code/plates/numbers)
Headings: letter-spacing: -0.01em, -webkit-font-smoothing: antialiased
Page title: ~2.25rem–3.5rem, font-weight 400 first word + 700 second word
KPI numbers: 3.5rem, font-weight 700
Section headings: 1.25rem, font-weight 600
Body/nav: 0.9375rem, font-weight 400–500
```

### Spacing & Radii
```
Sidebar width:    280px
Card radius:      16px  (rounded-2xl)
Nav item radius:  10px  (rounded-[10px])
Badge radius:     999px (rounded-full)
Card padding:     24px  (p-6)
Page padding:     32px  (px-8 py-8)
Card gap:         16px  (gap-4)
```

---

## 4. Shell Layout — Used on Every Page

```
┌─────────────────────────────────────────────────────┐
│  SIDEBAR (280px fixed)  │  MAIN CONTENT AREA         │
│  ─────────────────────  │  ──────────────────────    │
│  [Logo + Brand Name]    │  [Page Title    ] [TopBar] │
│                         │                            │
│  [Nav Items]            │  [Main Panel / Canvas]     │
│                         │                            │
│  [Settings / Logout]    │                            │
└─────────────────────────────────────────────────────┘
```

### Sidebar spec
- `background: #F5F5F5` (NOT transparent — the sidebar should be its own light surface)
- Fixed, full-height, `width: 280px`
- Logo at top: the custom SVG shield icon (black circle, two white quadrant cutouts, crosshair lines) + "FleetControl" in DM Sans medium
- Nav items: icon (20px Material Symbol) + label, `padding: 10px 12px`, `border-radius: 10px`
- **Active item**: `background: #FFFFFF`, `box-shadow: 0 2px 8px rgba(0,0,0,0.10)`, `font-weight: 600`
- **Inactive item**: `color: #6B6B6B`, hover: `background: rgba(255,255,255,0.5)`
- Expandable groups: chevron icon right-aligned, rotates 180° when open, sub-items indent under a left border line
- Badges (alert counts): pill shape, orange bg (`#F5893A`) or red bg for errors, white text, float right
- Settings/Logout link pinned to bottom

### Top area (header row above main panel)
- Page title: large text, light first word + bold second word (e.g. "Dashboard **operativo**", "Gestión de **Vehículos**")
- Right side: white pill containing search icon | separator | "Today ▾" date selector | separator | user avatar

### Main Panel Canvas (the white rounded card)
- `background: #FFFFFF`, `border-radius: 16px`, `box-shadow: 0 4px 24px rgba(0,0,0,0.02)`
- This white card holds all the page content (the KPI grid + tables on Dashboard; the data table on Vehicles)
- `padding: 32px` inside

---

## 5. Dashboard Page — Pixel-Faithful Spec

Reference: Stitch screen `1500bf97bb1a4eeb848442852cff5dbe` + the Dashboard screenshot provided.

### 5.1 KPI Bento Grid

A `3-column` grid inside the white panel. On mobile, stacks to 1 column.

**Large KPI cards (col 1 & col 2 — equal width):**
- Background: `#F8F9FA` (slightly off-white, not pure white)
- Border-radius: `24px` (rounded-3xl / rounded-2xl)
- Padding: `24px`
- Top: icon in white circle badge (40×40px, light shadow), `more_horiz` icon appears on hover at top-right
- Bottom: label + help icon → large KPI number (56px, bold) → delta badge + "vs last week"
- Sparkline SVG: `position: absolute, bottom: 24px, right: 24px`, 128×64px, stroke-only, no fill
  - Disponibles → green stroke `#5DBF8A`
  - En Ruta → blue stroke `#60A5FA`

**Small stacked cards (col 3 — two rows):**
- Each: same `#F8F9FA` background, `border-radius: 24px`, less padding (`20px`)
- Layout: label+number on left, small sparkline SVG on right (64×32px)
- En Mantenimiento → yellow sparkline `#FBBF24`
- Abast. Pendiente → red sparkline `#F07070`

### 5.2 Maintenance Table ("Últimos Mantenimientos")

Below the KPI grid, inside the same white panel:
- Section heading "Últimos Mantenimientos" (`font-size: 1.25rem`, `font-weight: 500`) + "Ver todos →" button aligned right
- "Ver todos" button: `background: #EEEEEE`, `border-radius: 8px`, `padding: 6px 12px`, small arrow icon
- Table: no outer border, columns — **Vehicle Plate** | **Description** | **Date** | **Cost (right-aligned)**
- Table header: `font-size: 0.875rem`, `color: #6B6B6B`, `font-weight: 400`, bottom border `1px solid #CCCCCC` at 30% opacity
- Table rows: `border-bottom: 1px solid #CCCCCC` at 20% opacity, hover `background: rgba(249,249,249,0.5)`
- Vehicle plate column: `font-family: JetBrains Mono`, `color: #1A1A1A`
- Cost column: `text-align: right`, `font-family: JetBrains Mono`

---

## 6. Vehicles Page — Pixel-Faithful Spec

Reference: Stitch screen `7997a5d39dfd4fb28a0eb3e46182b0e7` + the Vehicles screenshot provided.

### 6.1 Table Container

Full white card (`background: #FFFFFF`, `border-radius: 16px`, `padding: 24px`, `border: 1px solid #E8E8E8`, `box-shadow: var(--color-shadow-sm)`).

### 6.2 Table Header Row

Columns: **PLACA** | **MARCA/MODELO** | **AÑO** | **TIPO** | **ESTADO** | **COMBUSTIBLE** | **CAPACIDAD** | **KILOMETRAJE** | **ACCIONES**

- All headers: `font-size: 12px`, `font-weight: 500`, `text-transform: uppercase`, `letter-spacing: 0.05em`, `color: #6B6B6B`
- Bottom border: `1px solid #E8E8E8`

### 6.3 Table Body Rows

- Placa: `font-family: JetBrains Mono`, `font-size: 1.125rem`, `font-weight: 500`
- Marca/Modelo: `font-weight: 500`
- Año, Tipo: `color: #6B6B6B`
- Estado badge specs:
  - **Disponible**: `background: #E8F8F5`, `color: #117A65`, rounded-full, uppercase, xs, bold
  - **En Ruta**: `background: #EBF5FB`, `color: #2874A6`, same
  - **Mantenimiento**: `background: #FDEDEC`, `color: #CB4335`, same
  - **Pendiente**: `background: #FEF9E7`, `color: #B9770E`, same
- Combustible: inline progress bar — track `#DADADA` (20px wide, 6px tall, rounded-full), fill `#1A1A1A`, + percentage label in `color: #6B6B6B`, `font-size: 12px`
- Capacidad / Kilometraje: right-aligned, `color: #6B6B6B`
- Acciones: `opacity: 0` by default, `opacity: 1` on row hover — shows `more_horiz` icon in a 32px circle button
- Row hover: `background: #F4F3F3`
- Row divider: `divide-y divide-[#E8E8E8]`

### 6.4 Table Footer

- Left: "Mostrando 4 de 128 vehículos" in `font-size: 0.875rem`, `color: #6B6B6B`
- Right: two 32px circle pagination buttons with `chevron_left` / `chevron_right` icons, `border: 1px solid #E8E8E8`, `box-shadow: var(--color-shadow-sm)`, disabled first button at 50% opacity
- Top border: `1px solid #E8E8E8`

---

## 7. Stub Pages (Fleets, Drivers, Routes, Fuel, Maintenance)

Each stub page must:
1. Use the identical shell (sidebar + header row + white panel)
2. Show the correct nav item as **active** in the sidebar
3. Display a simple placeholder inside the white panel: section heading + a short descriptive paragraph or an empty-state illustration (a centered icon + "No data yet" label in `color: #B0B0B0`)
4. Never show a blank white void — always render the full shell

---

## 8. Component Reference — Elements Used Across Pages

### Logo SVG
Use exactly this SVG for the shield logo (black circle, white quadrant cutouts):
```html
<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="16" cy="16" r="16" fill="#1A1A1A"/>
  <path d="M16 2V16H30C30 8.26801 23.732 2 16 2Z" fill="#E8E8E8"/>
  <path d="M16 30V16H2C2 23.732 8.26801 30 16 30Z" fill="#E8E8E8"/>
  <line x1="16" y1="2" x2="16" y2="30" stroke="#1A1A1A" stroke-width="1.5"/>
  <line x1="2" y1="16" x2="30" y2="16" stroke="#1A1A1A" stroke-width="1.5"/>
</svg>
```

### Delta Badge
```html
<!-- Positive -->
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-[#EAF7F0] text-[#2E8A5A]">
  <span class="material-symbols-outlined text-[12px]">arrow_upward</span> 5.2%
</span>
<span class="text-xs text-[#6B6B6B]">vs last week</span>

<!-- Negative -->
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-[#FEF0F0] text-[#F07070]">
  <span class="material-symbols-outlined text-[12px]">arrow_downward</span> 3.1%
</span>
```

### Sparkline SVG pattern
```html
<!-- Always: stroke-only, no fill, smooth path, absolute positioned bottom-right of card -->
<svg class="absolute bottom-6 right-6 w-32 h-16" viewBox="0 0 100 50" preserveAspectRatio="none">
  <path d="M0,50 L10,40 L30,45 L50,20 L70,30 L90,10 L100,25"
        fill="none" stroke="#5DBF8A" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

### Status Badge pattern
```html
<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-[#E8F8F5] text-[#117A65] text-xs font-bold uppercase tracking-wider">
  Disponible
</span>
```

### Fuel Progress Bar
```html
<div class="flex items-center gap-3">
  <div class="w-20 h-1.5 bg-[#DADADA] rounded-full overflow-hidden">
    <div class="bg-[#1A1A1A] h-full rounded-full" style="width: 80%"></div>
  </div>
  <span class="text-xs text-[#6B6B6B] w-8">80%</span>
</div>
```

### Top-Right Search/Date/Avatar pill
```html
<div class="flex items-center gap-4 bg-white px-4 py-2 rounded-full shadow-sm">
  <button class="text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors">
    <span class="material-symbols-outlined text-[20px]">search</span>
  </button>
  <div class="w-px h-4 bg-[#E4E4E4]"></div>
  <div class="flex items-center gap-2 cursor-pointer text-sm font-medium">
    Today
    <span class="material-symbols-outlined text-[16px]">expand_more</span>
  </div>
  <div class="w-px h-4 bg-[#E4E4E4]"></div>
  <div class="w-8 h-8 rounded-full bg-[#EEEEEE] overflow-hidden">
    <!-- user avatar img or placeholder -->
  </div>
</div>
```

---

## 9. Tailwind Config (apply to every page)

```js
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background:   '#E8E8E8',
        surface:      '#FFFFFF',
        'surface-low':    '#F4F3F3',
        'surface-mid':    '#F9F9F9',
        'surface-high':   '#EEEEEE',
        'surface-highest':'#DADADA',
        primary:          '#1A1A1A',
        'on-primary':     '#FFFFFF',
        secondary:        '#6B6B6B',
        'on-surface':     '#1A1A1A',
        'on-surface-variant': '#6B6B6B',
        outline:          '#E4E4E4',
        'outline-variant':'#CECECE',
        'accent-green':   '#5DBF8A',
        'accent-green-bg':'#EAF7F0',
        'accent-red':     '#F07070',
        'accent-red-bg':  '#FEF0F0',
        'accent-orange':  '#F5893A',
        'accent-blue':    '#4B6EF5',
        'accent-yellow':  '#FBBF24',
        'accent-pink':    '#E85B8A',
        'sidebar-bg':     '#F5F5F5',
      },
      borderRadius: {
        'none': '0',
        'sm':   '4px',
        DEFAULT:'8px',
        'md':   '8px',
        'lg':   '10px',
        'xl':   '16px',
        '2xl':  '24px',
        '3xl':  '32px',
        'full': '9999px',
      },
      spacing: {
        'sidebar': '280px',
      },
      fontFamily: {
        sans:  ['"DM Sans"', 'sans-serif'],
        mono:  ['"JetBrains Mono"', '"DM Mono"', 'monospace'],
      },
      boxShadow: {
        'card':    '0 1px 3px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
        'nav':     '0 2px 8px rgba(0,0,0,0.10)',
        'panel':   '0 4px 24px rgba(0,0,0,0.02)',
        'tooltip': '0 8px 24px rgba(0,0,0,0.12)',
      },
    },
  },
}
```

---

## 10. File Structure

```
fleetcontrol/
├── index.html          ← Dashboard (Overview)
├── vehicles.html       ← Vehicle Management table
├── fleets.html         ← Stub
├── drivers.html        ← Stub
├── routes.html         ← Stub
├── fuel.html           ← Stub
├── maintenance.html    ← Stub
└── shared/
    └── styles.css      ← Any custom CSS not covered by Tailwind
                           (e.g. sparkline animations, focus rings)
```

Navigation links between pages use relative href references.

---

## 11. Rules of Engagement

1. **Screenshots are law.** If the screenshot shows something and these instructions are ambiguous, the screenshot wins.
2. **Stitch code is your template.** The HTML from the Stitch fetch already implements much of the shell. Start from it, not from scratch.
3. **No dark mode.** Light only.
4. **No heavy shadows.** Elevation is whisper-soft — see the shadow tokens.
5. **No filled icons.** Material Symbols with `FILL 0` always.
6. **No grid lines on charts.** Sparklines are stroke-only, no axes.
7. **No placeholder colors from Tailwind defaults.** Only use the custom token values defined in section 3.
8. **Backend is done — don't touch it.** No API integration, no fetch calls, no forms that submit. Static data only.
9. **Every page renders the full shell.** No page should show a blank body or missing sidebar.
10. **The `main-panel` white card must fill available height** on all pages — use `flex-1` / `min-h` to prevent short content from collapsing it.

---

## 12. Visual QA Checklist

Before considering any page done, verify:

- [ ] Page background is `#E8E8E8` (warm gray canvas)
- [ ] Sidebar is `#F5F5F5`, NOT transparent, NOT white
- [ ] Active nav item has white background + nav shadow + bold label
- [ ] Page title uses weight split (light + bold)
- [ ] KPI numbers are ~56px on large cards, ~30px on small cards
- [ ] Delta badges use correct color pairs (green bg + green text, red bg + red text)
- [ ] Sparklines are SVG stroke-only, no fill, positioned absolutely bottom-right
- [ ] Status badges are rounded-full, uppercase, bold, correct color per state
- [ ] Table uses JetBrains Mono for plates/costs
- [ ] Fuel bars are thin (6px), dark fill, with percentage label right of bar
- [ ] Pagination buttons are circular, bordered, 32px
- [ ] All icons are 20px Material Symbols Outlined (FILL 0, wght 300)
- [ ] No purple, no heavy gradients, no filled icons

-> Please note that this instructions are for template frontend designs, you must do an exhaustive      
  deepdive into the existing project and analize its logic and create the screens according to the endpoints. Please do incude all     
  business logic if it applies and dont change the currect logic, only frontend must be done. I want clean code.