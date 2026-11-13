# DESIGN.md — Toufique Zaman Topu Portfolio

> **Design System Blueprint** for AI coding agents & designers.  
> Adheres to `awesome-design-md`, `impeccable`, and `ui-ux-pro-max` specifications.

---

## 1. Brand Identity & Visual POV

- **Persona / Role**: Cybersecurity Researcher, Penetration Tester, Bug Bounty Hunter & Founder of Bug Mohol.
- **Visual Aesthetic**: **Next-Gen AMOLED Cyber-Obsidian & Swiss Precision** (Deep `#000000` base, `#0e1217` obsidian gradient cards, Matrix Green `#00FF66` & Electric Cyan `#00E5FF` terminal accents, high contrast, zero slop).
- **Core Principle**: Function, authority, and tactical precision. Surfaces feel engineered with subtle top-rim highlights (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.12)`), tactile micro-interactions, and clear monospace metadata.

---

## 2. Design Tokens

### Colors

```css
:root {
  /* Backgrounds */
  --color-bg:              #000000; /* Pure AMOLED Black */
  --color-bg-varient:      #080A0E; /* Deep Dark Layer */
  --color-surface:         #0E1217; /* Card / Modal Obsidian Surface */
  --color-surface-2:       #141922; /* Hover / Highlight Surface */

  /* Next-Gen Cyber Card System */
  --card-bg-gradient:      linear-gradient(180deg, #0f131a 0%, #07090d 100%);
  --card-border:           rgba(255, 255, 255, 0.09);
  --card-border-hover:     rgba(0, 255, 102, 0.4);
  --card-rim-light:        inset 0 1px 0 0 rgba(255, 255, 255, 0.12);

  /* Tactical Accents */
  --accent-emerald:        #00FF66; /* Terminal Prompt / Online / Success */
  --accent-cyan:           #00E5FF; /* Network / Scanner / Intelligence */
  --accent-ruby:           #FF3366; /* Critical / Exploit / Alert */
  --accent-amber:          #F59E0B; /* Caution / In Progress */

  /* Text & Foreground */
  --color-primary:         #FFFFFF; /* Pure White */
  --color-white:           #FFFFFF;
  --color-light:           rgba(255, 255, 255, 0.70);
  --color-secondary:       rgba(255, 255, 255, 0.55);
  --color-muted:           rgba(255, 255, 255, 0.45);

  /* Borders & Dividers */
  --color-border:          rgba(255, 255, 255, 0.08);
  --color-border-hover:    rgba(255, 255, 255, 0.25);
}
```

### Typography

```css
:root {
  --font-main: 'Inter', 'Noto Sans Bengali', 'Hind Siliguri', -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
}
```

- **Headings & Body**: `Inter` (Clean geometric sans-serif; 400 regular, 500 medium, 600 semi-bold, 700 bold).
- **Code, Metrics, Terminal, Badges, Skill Tags**: `JetBrains Mono` (High-legibility monospace).
- **Bengali Support**: `Noto Sans Bengali` / `Hind Siliguri`.

### Radius & Spacing

```css
:root {
  --radius-sm: 6px;   /* Small badges, buttons */
  --radius-md: 10px;  /* Skill chips, stats, icon frames */
  --radius-lg: 16px;  /* Arsenal cards, cert cards, service cards */
  --radius-xl: 24px;  /* Spotlight banners, hero containers */
}
```

---

## 3. UI Guidelines & Component Rules

1. **Card Architecture (Next-Level Boxes)**:
   - Every card has a dual surface: obsidian top-to-bottom gradient (`--card-bg-gradient`), `1px solid var(--card-border)`, and a top rim highlight (`box-shadow: var(--card-rim-light)`).
   - Card headers feature terminal badges or macOS-style indicator dots.
   - On hover: border illuminates to `rgba(0, 255, 102, 0.35)`, lifts `-4px`, with subtle ambient glow.

2. **Skill Chips (`.skill-tag`)**:
   - Monospace font (`JetBrains Mono`), tactile padding (`0.55rem 0.95rem`), 8px radius.
   - Glowing category indicator dot (`.tag-indicator` with emerald `#00FF66`).
   - Hover lifts 2px with crisp glowing border and shadow.

3. **Accessibility (WCAG AA)**:
   - Text contrast >= 4.5:1 across all surfaces.
   - Touch targets >= 44x44px.
   - Focus rings: 2px offset outline.
