# Ironholt Chronicles — Design System

**Phase:** 6 — UI/UX (Lumen)
**Status:** Approved Design Deliverable
**Date:** 2026-02-17
**Art Direction:** "Iron and Gold" — dark medieval fantasy, illustrated heritage, premium signal

---

## 1. Design Pillars

### Iron and Gold
Dark slate backgrounds dominate. Burnished gold is used sparingly as the primary accent — it earns attention by contrast, never by saturation. Crimson marks danger. These three are the chromatic identity.

### Illustrated Heritage
The game's art is painted, not sterile. UI surfaces carry subtle texture — parchment grain, stone grain, worked metal. Edges are not perfectly sharp. Everything feels like it belongs in the world, not on top of it. Thick outlines, warm temperatures in accent colors, cold temperatures in background surfaces.

### Clarity Under Fire
The HUD must function during active combat. Zero decorative elements that compete with gameplay information. Every element passes the Vision Test: "If this were removed, would the player be worse off?" If not, it is removed.

### Premium Signal
Every screen must feel like $5.99 purchased something real. No F2P visual language (no gem counters, no energy bars, no bright-on-white color palettes). The visual grammar of this game is closer to a medieval manuscript than a mobile dashboard.

---

## 2. Color System (OKLCH)

OKLCH is used throughout. All tokens defined in light and dark, but the game defaults to dark. "Light" variants exist for potential Settings Panel backgrounds and future macOS port only.

### Base Palette

| Token | OKLCH (Dark) | OKLCH (Light) | Hex (Dark) | Role |
|-------|-------------|---------------|------------|------|
| `color.bg.primary` | oklch(0.12 0.01 265) | oklch(0.92 0.01 265) | #14151F | Primary background — scene backdrops, menu foundations |
| `color.bg.secondary` | oklch(0.18 0.015 265) | oklch(0.88 0.015 265) | #1E2030 | Secondary surfaces — panels, cards |
| `color.bg.elevated` | oklch(0.22 0.02 255) | oklch(0.84 0.02 255) | #252840 | Elevated panels — modals, overlays |
| `color.bg.overlay` | oklch(0.08 0.005 265 / 80%) | oklch(0.10 0.005 265 / 60%) | #0D0E17CC | Pause menu dim, modal backdrop |
| `color.surface.parchment` | oklch(0.28 0.04 85) | oklch(0.88 0.04 85) | #3A3120 | Parchment/codex surfaces, scroll backgrounds |
| `color.surface.stone` | oklch(0.20 0.01 250) | oklch(0.82 0.01 250) | #1C1E2C | Stone texture surfaces |

### Gold Accent (Primary Brand Color)

| Token | OKLCH | Hex | Role |
|-------|-------|-----|------|
| `color.gold.primary` | oklch(0.76 0.145 82) | #C9973A | Primary gold — buttons, key headings, icons |
| `color.gold.bright` | oklch(0.85 0.155 82) | #E8B84B | Hover/active state gold, victory accents |
| `color.gold.dim` | oklch(0.55 0.09 82) | #7A5A22 | Disabled/locked gold, inactive borders |
| `color.gold.glow` | oklch(0.76 0.145 82 / 35%) | #C9973A59 | Glow halos, synergy indicators |
| `color.border.gold` | oklch(0.65 0.12 82) | #9E721F | Standard gold border on panels |

### Crimson (Danger / HP / Loss)

| Token | OKLCH | Hex | Role |
|-------|-------|-----|------|
| `color.crimson.primary` | oklch(0.52 0.20 22) | #A82020 | HP bars (low), loss states, threat indicators |
| `color.crimson.bright` | oklch(0.62 0.22 22) | #D42A2A | Active damage flash, critical-low HP pulse |
| `color.crimson.dim` | oklch(0.38 0.14 22) | #6B1515 | HP bar trough background |
| `color.crimson.text` | oklch(0.75 0.18 22) | #E85555 | Damage numbers, danger text |

### HP Bar Green (Healthy)

| Token | OKLCH | Hex | Role |
|-------|-------|-----|------|
| `color.hp.full` | oklch(0.62 0.18 142) | #2DAF52 | Castle HP bar full state, Ironholt HP full |
| `color.hp.mid` | oklch(0.67 0.16 88) | #C4A020 | HP bar mid (50–25%) — transitions to amber warning |
| `color.hp.low` | oklch(0.52 0.20 22) | #A82020 | HP bar critical (<25%) — matches crimson.primary |
| `color.hp.trough` | oklch(0.20 0.04 142) | #112516 | HP bar empty track |

### Guild Type Colors

| Token | OKLCH | Hex | Role |
|-------|-------|-----|------|
| `color.guild.swordsman` | oklch(0.58 0.09 250) | #4A6899 | Swordsman Guild accent — steel blue |
| `color.guild.archer` | oklch(0.60 0.14 142) | #3D9155 | Archer Guild accent — forest green |
| `color.guild.battlemage` | oklch(0.58 0.18 300) | #7B45B8 | Battlemage Guild accent — arcane violet |
| `color.guild.crossbowman` | oklch(0.58 0.12 55) | #8A6A28 | Crossbowman Guild accent — tawny bronze |

### Resistance Type Colors (Enemy Indicators)

| Token | OKLCH | Hex | Role | WCAG on dark bg |
|-------|-------|-----|------|-----------------|
| `color.resist.physical` | oklch(0.66 0.10 55) | #A07030 | Physical resistance shield (brown) | 5.2:1 on #14151F ✓ |
| `color.resist.pierce` | oklch(0.65 0.16 142) | #30A858 | Pierce resistance shield (green) | 5.8:1 on #14151F ✓ |
| `color.resist.magic` | oklch(0.68 0.18 260) | #4A80E0 | Magic resistance shield (blue) | 5.1:1 on #14151F ✓ |
| `color.resist.none` | oklch(0.65 0.005 0) | #909090 | No resistance icon (grey) | 4.6:1 on #14151F ✓ |

### Artifact Rarity Colors

| Token | OKLCH | Hex | Role | Contrast on #1E2030 |
|-------|-------|-----|------|----------------------|
| `color.rarity.common` | oklch(0.70 0.005 0) | #ABABAB | Common border/label | 5.4:1 ✓ |
| `color.rarity.rare` | oklch(0.70 0.18 260) | #5C8FE8 | Rare border/label — sapphire blue | 5.1:1 ✓ |
| `color.rarity.epic` | oklch(0.65 0.22 310) | #B84EC0 | Epic border/label — arcane violet | 4.6:1 ✓ (AA) |
| `color.rarity.common.glow` | oklch(0.70 0.005 0 / 20%) | #ABABAB33 | Common card glow |
| `color.rarity.rare.glow` | oklch(0.70 0.18 260 / 30%) | #5C8FE84D | Rare card glow |
| `color.rarity.epic.glow` | oklch(0.65 0.22 310 / 40%) | #B84EC066 | Epic card glow |

### Semantic / Interactive

| Token | OKLCH | Hex | Role |
|-------|-------|-----|------|
| `color.interactive.primary` | oklch(0.76 0.145 82) | #C9973A | Primary button fill — matches gold.primary |
| `color.interactive.secondary` | oklch(0.22 0.02 255 / 90%) | #252840E6 | Secondary button fill (bordered style) |
| `color.interactive.disabled` | oklch(0.35 0.015 265) | #3A3D52 | Disabled state for any interactive element |
| `color.text.primary` | oklch(0.92 0.01 80) | #EDE8DC | Primary readable text — warm off-white |
| `color.text.secondary` | oklch(0.70 0.015 80) | #ACA69A | Secondary/caption text |
| `color.text.on-gold` | oklch(0.14 0.02 55) | #1E1506 | Text on gold button backgrounds — near-black |
| `color.text.disabled` | oklch(0.45 0.01 265) | #5C5F72 | Disabled text |
| `color.focus.ring` | oklch(0.85 0.155 82) | #E8B84B | VoiceOver / keyboard focus ring |

### Wave / Status Colors

| Token | OKLCH | Hex | Role |
|-------|-------|-----|------|
| `color.wave.incoming` | oklch(0.70 0.12 55) | #C08B30 | Wave preview enemy icon border |
| `color.wave.active` | oklch(0.62 0.20 22) | #D03030 | "Wave active" state indicator |
| `color.synergy.active` | oklch(0.80 0.16 120) | #8CD44A | Active synergy link icon |
| `color.synergy.inactive` | oklch(0.45 0.05 120) | #485C2A | Inactive/broken synergy |

---

## 3. Typography

### Typeface Strategy

Two typefaces. No more.

- **Display:** "Cinzel Decorative" (Google Fonts, OFL-1.1) — Roman serif with small-cap character. Used for the game logo, level names, boss titles, victory/defeat headers. Medieval gravitas without being illegible.
- **Body:** "Cinzel" (standard weight) — the non-decorative sibling. Used for all UI text — buttons, labels, stats, body copy. Reads cleanly at small sizes, maintains register with Display.

If licensing requires substitution: "Trajan Pro" as fallback for Display; "Optima" for Body on macOS; SF Pro Serif on iOS system fallback.

### Type Scale

All sizes in pt (SwiftUI Dynamic Type compatible). Base scale defined at accessibility size "Large" (default).

| Token | Size | Weight | Case | Leading | Role |
|-------|------|--------|------|---------|------|
| `type.display.hero` | 48pt | Bold | All Caps | 1.1 | Game logo, Act title |
| `type.display.level` | 32pt | Bold | Title Case | 1.15 | Level name, boss name |
| `type.display.result` | 40pt | Bold | All Caps | 1.1 | "VICTORY" / "DEFEAT" |
| `type.heading.section` | 22pt | SemiBold | Title Case | 1.2 | Screen headings, tab labels |
| `type.heading.panel` | 18pt | SemiBold | Title Case | 1.25 | Panel titles (pause menu, loadout) |
| `type.body.primary` | 16pt | Regular | Sentence case | 1.4 | Primary body text, descriptions |
| `type.body.secondary` | 14pt | Regular | Sentence case | 1.4 | Secondary text, tooltips |
| `type.label.button` | 17pt | SemiBold | All Caps | 1.0 | Button labels |
| `type.label.caption` | 12pt | Regular | Sentence case | 1.4 | Captions, version number |
| `type.mono.stat` | 16pt | SemiBold | — | 1.0 | Gold counter, HP numbers, wave counter — tabular nums |
| `type.mono.stat.large` | 22pt | Bold | — | 1.0 | Mission results score, boss HP |

### Dynamic Type

The game targets Accessibility Size "Large" as the baseline. All body and label text scales with Dynamic Type up to accessibility size "AX3". Display sizes are capped — a 48pt logo does not scale with system font size.

Minimum legible size in the HUD: 14pt at any accessibility size. If a label would fall below 14pt due to viewport constraints, it is replaced with an icon.

---

## 4. Spacing System

8pt grid. All layout values are multiples of 4pt.

| Token | Value | Role |
|-------|-------|------|
| `space.xs` | 4pt | Tight inline spacing, icon-to-label gap |
| `space.sm` | 8pt | Element internal padding, compact rows |
| `space.md` | 16pt | Standard panel padding, section gaps |
| `space.lg` | 24pt | Panel-to-edge margins, heading spacing |
| `space.xl` | 32pt | Major section breaks, modal vertical padding |
| `space.2xl` | 48pt | Hero spacing, full-screen section gaps |
| `space.safe` | varies | Device safe area inset — always respected |

---

## 5. Elevation & Shadow

| Level | Usage | Shadow |
|-------|-------|--------|
| 0 — Flat | Background surfaces | None |
| 1 — Raised | Cards, panels on background | y+2 blur:8 oklch(0 0 0 / 40%) |
| 2 — Floating | Modals, pause overlay | y+4 blur:16 oklch(0 0 0 / 60%) |
| 3 — Overlay | Boss intro card, ability tooltips | y+8 blur:24 oklch(0 0 0 / 75%) |

Gold-bordered panels additionally carry a subtle gold inner glow: inset 0 0 8pt `color.gold.glow`.

---

## 6. Shape / Corner Radius

| Token | Value | Role |
|-------|-------|------|
| `radius.xs` | 4pt | HP bar caps, small badges |
| `radius.sm` | 8pt | HUD element containers, stat chips |
| `radius.md` | 12pt | Panel cards, artifact cards |
| `radius.lg` | 16pt | Modal panels, pause menu |
| `radius.pill` | 999pt | Ability buttons (circular), toggle pills |
| `radius.none` | 0 | Full-bleed backgrounds, mission preamble art |

---

## 7. Component Specs

### 7.1 Primary Button (Gold Fill)

```
Size: min 44pt height, min 160pt width (padding-driven)
Background: color.interactive.primary
Label: type.label.button, color.text.on-gold
Corner: radius.sm (8pt)
Border: 1pt color.gold.primary (same as fill — creates beveled illusion via shadow)
Shadow: elevation 1
States:
  Default: fill #C9973A, label #1E1506
  Pressed: fill color.gold.dim (#7A5A22), label #1E1506 (0.9 scale spring)
  Disabled: fill color.interactive.disabled (#3A3D52), label color.text.disabled
Inner highlight: 1pt top-edge border oklch(1 0 0 / 15%) — simulates metal bevel
```

### 7.2 Secondary Button (Ghost / Bordered)

```
Size: min 44pt height, min 140pt width
Background: transparent
Border: 1.5pt color.border.gold (#9E721F)
Label: type.label.button, color.gold.primary
Corner: radius.sm (8pt)
States:
  Default: as above
  Pressed: background color.interactive.secondary (dark fill appears)
  Disabled: border color.interactive.disabled, label color.text.disabled
```

### 7.3 Danger Button (Crimson)

```
Used for: "Abandon Level", "Reset All Progress"
Size: min 44pt height
Background: oklch(0.38 0.14 22) — color.crimson.dim
Border: 1.5pt color.crimson.primary
Label: type.label.button, color.crimson.text
Corner: radius.sm
```

### 7.4 HP Bar (Castle & Ironholt)

```
Container height: 12pt (Castle) / 8pt (Ironholt, above sprite)
Corner: radius.xs (4pt caps)
Track: color.hp.trough
Fill: color.hp.full → color.hp.mid → color.hp.low (threshold transitions at 50% and 25%)
Fill animation: SwiftUI .animation(.linear) on value change
Gold border: 1pt color.border.gold around container
Label (Castle only): numeric HP value, type.mono.stat, right-aligned outside bar
Numeric flash on damage: crimson.text briefly, returns to primary
Low HP pulse: At <25%, bar fill pulses (opacity 0.7↔1.0, 1 Hz)
```

### 7.5 Ability Buttons (In-Game HUD)

```
Shape: Circular
Diameter: 60pt (above NFR minimum of 44pt — combat accuracy requires larger target)
Background: color.bg.elevated (dark base), ability art as icon center
Border: 2pt color.border.gold
Cooldown arc: Full-circle radial sweep overlay, fills clockwise from top
  Arc color: oklch(0 0 0 / 65%) — dark translucent mask
  Remaining arc cleared to show ability art
Cooldown label: countdown in seconds, type.mono.stat (14pt), centered
States:
  Ready: full art visible, gold border, no arc
  Active cooldown: arc sweeps, border dims to color.gold.dim, countdown visible
  Locked (not yet unlocked): icon shows lock symbol, fully dimmed
  Pressed: 0.92 scale spring, brief gold flash on border
```

### 7.6 Artifact Card

```
Size: 80pt × 100pt (collection grid) / 64pt × 80pt (loadout slot)
Background: color.bg.secondary
Border: 2pt, color varies by rarity:
  Common: color.rarity.common (#ABABAB)
  Rare: color.rarity.rare (#5C8FE8)
  Epic: color.rarity.epic (#B84EC0)
Glow: matching rarity.glow color, 8pt spread outside border (Epic only: animated pulse)
Corner: radius.md (12pt)
Art: centered illustrated icon, fills ~70% of card area
Rarity label: bottom strip, 10pt text, color matches border
Name: below card (grid view), type.body.secondary, 2 lines max
Equipped badge: gold checkmark overlay (top-right corner) when slotted
Locked/dimmed: 40% opacity when already equipped (prevents double-equip)
```

### 7.7 Wave Preview Icons (Enemy Thumbnails)

```
Container: horizontal row below wave counter
Each icon: 28pt × 28pt
Background: color.bg.elevated
Corner: radius.xs
Border: 1pt color.border.gold
Enemy silhouette: illustrated icon, fills 80% of container
Resistance badge: 10pt × 10pt shield icon, bottom-right of each enemy icon, colored per resist type
Count badge: if wave spawns >1 of type, "×N" label in top-right corner, type.mono.stat (10pt)
Appears: 5 seconds before wave spawns. Fades in with 0.3s opacity transition.
```

### 7.8 Synergy Indicator

```
Connector: SVG-style arc line between two adjacent Guild House sprites
Active synergy: color.synergy.active (#8CD44A), 2pt stroke, animated glow pulse (1.5 Hz)
Inactive: color.synergy.inactive, dashed line
Tap target: 44pt × 44pt invisible hit area centered on connector midpoint
Popover on tap: synergy name + effect, anchored to connector
```

### 7.9 Toggle (Settings)

```
Uses SwiftUI Toggle with custom styling
Track: color.interactive.disabled (off) / color.gold.primary (on)
Thumb: white circle
Label: type.body.primary, color.text.primary
Size: standard iOS toggle (51pt × 31pt track)
```

### 7.10 Slider (Settings — Volume)

```
Uses SwiftUI Slider
Track: color.bg.secondary (empty) / color.gold.primary (filled)
Thumb: 22pt circle, color.gold.bright, gold shadow elevation 1
Label above: type.body.secondary
Value readout: right-aligned, type.mono.stat (14pt)
```

### 7.11 Skill Tree Node

```
Shape: hexagonal (illustrated), ~48pt diameter hit area
States:
  Unlocked: full color illustrated icon, color.gold.primary border (2pt)
  Available (next to unlock): greyed icon, dashed gold border, "1 pt" label
  Locked (prerequisite not met): silhouette icon only, color.text.disabled fill
  Hovered/tapped: popover appears, node brightens
Connector lines: 2pt stroke between nodes
  Unlocked → unlocked: color.gold.dim
  Unlocked → available: color.gold.glow animated
  All others: color.interactive.disabled
```

### 7.12 Challenge Objective Row

```
Height: 40pt min
Layout: HStack — icon (24pt) | label (flex) | status badge
Completed: color.hp.full checkmark icon, label color.text.primary
Incomplete: empty circle icon, label color.text.secondary
Badge (results screen): "✓ COMPLETE" / "○ MISSED" right-aligned label
```

---

## 8. Iconography

All icons are 2pt-stroke line icons designed at 24pt grid, illustrated style. Key icons:

| Icon | Usage |
|------|-------|
| Sword crossed | Swordsman Guild |
| Bow | Archer Guild |
| Staff + flame | Battlemage Guild |
| Crossbow | Crossbowman Guild |
| Shield (solid) | Castle HP / defense |
| Heart | Ironholt HP |
| Coin (gold) | Gold counter |
| Waves/banner | Wave counter |
| Skull | Death / game over |
| Star | Challenge completion |
| Lock | Locked level / ability |
| Chain link | Synergy active |
| Scroll | Codex / lore |
| Pause bars | Pause button |
| Gear | Settings |
| Quill | Credits |
| Resistances | Per-type shield icons (brown/green/blue/grey) |

---

## 9. Motion & Animation

### Principles
- Motion serves information, not decoration.
- Transitions under 0.35s per NFR-011-003.
- No continuous ambient animations in the HUD that would distract during combat.

### Token: Duration

| Token | Value | Role |
|-------|-------|------|
| `motion.instant` | 0.1s | State badge swaps, number updates |
| `motion.fast` | 0.2s | Button press feedback, tooltip appear |
| `motion.standard` | 0.3s | Panel transitions, HP bar changes |
| `motion.slow` | 0.5s | Result screen element reveals |
| `motion.dramatic` | 0.8s | Victory screen XP bar fill, artifact reveal |

### Easing
- UI transitions: `easeInOut`
- Press feedback: `spring(response: 0.25, dampingFraction: 0.6)`
- Result reveals: `easeOut`
- Cooldown arcs: `linear` (must be exact countdown)

### Key Animations
- **HP bar decrease:** Instantaneous fill drop + 0.3s trailing red "bleed" bar (shows damage taken)
- **Level-up flourish:** Gold particle burst from Ironholt, 0.5s radiate out
- **Artifact reveal (results):** Card flips face-up from face-down, 0.8s, epic has extra glow pulse
- **Wave preview appear:** Icons slide down 8pt + fade in 0.3s
- **Boss HP bar:** Slides in from top-left, 0.4s ease out
- **Ability cooldown:** Real-time arc sweep — `CADisplayLink`-driven via custom SwiftUI animation modifier, not tween-based

---

## 10. Texture & Material Language

### Background Textures
- **Stone grain:** Used on main menu backgrounds, mission map border frames. Subtle noise overlay at 8% opacity.
- **Parchment grain:** Used on codex, skill tree backgrounds, narrative preambles. Warm yellow-tinted noise at 12% opacity.
- **Metal sheen:** Used on ability button backgrounds, artifact card frames (rare+). Subtle horizontal gradient shimmer.

### Border Language
- Panels use 1–2pt borders in color.border.gold.
- Inner panels (nested cards) use 1pt borders in color.gold.dim.
- Decorative corners: illustrated corner flourishes on main panels — small engraved knotwork or ironwork detail at the four corners of the primary modal panels. SVG, not bitmap.

### Implementation Note
All textures are applied as SwiftUI `.overlay()` composites on top of solid color fills. They are cached as `UIImage` and applied at 0.08–0.12 opacity so they never compete with content.
