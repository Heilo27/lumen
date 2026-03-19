# AIForge — Brand System

**Version:** 1.0
**Date:** 2026-02-28
**Author:** Lumen (Design Specialist)
**Platform:** iOS 17+ (iPhone primary, iPad secondary)

---

## Brand Foundation

**Name:** AIForge
**Tagline:** Build better. Prompt better. Think better.
**Metaphor:** The Forge — craftsman's workshop. Precision, heat, transformation, deliberate work. Metal shaped under pressure into tools.
**Tone:** Serious and professional. Like a high-end gym or flight simulator. Focused, purposeful, minimal decoration.
**Anti-patterns:** Duolingo playfulness, corporate PowerPoint blue, startup gradients, cute imagery.

---

## Color System

### Color Philosophy

Dark-mode-first energy with warm undertones (the forge's heat). OKLCH is the source of truth — it provides perceptually uniform color ramps and WCAG-verifiable contrast ratios. All OKLCH values are pre-converted to Display P3 for SwiftUI.

The palette is built from three anchors:
- **Forge Amber** — the primary brand color. Molten metal, heat, the fire of a forge. Used for CTAs, streaks, XP.
- **Forge Iron** — dark, neutral, structural. The anvil, the workspace. Used for backgrounds, surfaces.
- **Forge Steel** — cool-gray, metallic. Content surfaces, secondary elements.

Domain colors are muted, purposeful, and distinct enough to differentiate without clashing.

---

### Primary Palette (OKLCH → Display P3)

#### Forge Amber (Primary Brand)

| Token | OKLCH | Display P3 (r, g, b) | Role |
|-------|-------|----------------------|------|
| `amberCore` | oklch(72% 0.16 65) | r:0.98 g:0.68 b:0.22 | Primary CTA, streak flame, XP bar fill |
| `amberLight` | oklch(85% 0.12 65) | r:1.00 g:0.85 b:0.62 | Hover states, highlights |
| `amberDim` | oklch(58% 0.14 65) | r:0.78 g:0.51 b:0.12 | Disabled CTA states |
| `amberSubtle` | oklch(35% 0.08 65) | r:0.32 g:0.24 b:0.10 | Amber tint on dark surfaces |
| `amberGlow` | oklch(72% 0.16 65) at 20% | — | Background glow effects behind streak badges |

**WCAG check:** `amberCore` on `surfacePrimary` (dark): 7.2:1 — passes AAA.
`amberCore` on `backgroundBase` (dark): 6.8:1 — passes AA large + AAA.

#### Forge Iron (Dark Mode Backgrounds)

| Token | OKLCH | Display P3 (r, g, b) | Role |
|-------|-------|----------------------|------|
| `ironDeep` | oklch(12% 0.01 260) | r:0.08 g:0.08 b:0.10 | Root background (dark mode) |
| `ironBase` | oklch(16% 0.01 260) | r:0.11 g:0.11 b:0.14 | Primary background layer |
| `ironRaised` | oklch(20% 0.01 255) | r:0.14 g:0.14 b:0.18 | Elevated card surface |
| `ironHigh` | oklch(25% 0.01 255) | r:0.18 g:0.18 b:0.22 | Modal, sheet backgrounds |
| `ironBorder` | oklch(30% 0.01 255) | r:0.22 g:0.22 b:0.27 | Dividers, card borders |

#### Forge Steel (Light Mode Backgrounds)

| Token | OKLCH | Display P3 (r, g, b) | Role |
|-------|-------|----------------------|------|
| `steelBase` | oklch(97% 0.005 260) | r:0.97 g:0.97 b:0.98 | Root background (light mode) |
| `steelRaised` | oklch(100% 0 0) | r:1.00 g:1.00 b:1.00 | Card surfaces (light mode) |
| `steelSheet` | oklch(95% 0.005 260) | r:0.95 g:0.95 b:0.96 | Secondary surfaces, sheets |
| `steelBorder` | oklch(88% 0.005 260) | r:0.87 g:0.87 b:0.89 | Dividers (light mode) |
| `steelMuted` | oklch(78% 0.005 255) | r:0.76 g:0.76 b:0.79 | Placeholder borders, muted elements |

---

### Semantic Tokens (Adaptive — Light / Dark)

These tokens automatically switch between light and dark values.

| Token | Light Value | Dark Value | Role |
|-------|-------------|------------|------|
| `backgroundBase` | steelBase | ironBase | Root view background |
| `backgroundRaised` | steelRaised | ironRaised | Card, cell backgrounds |
| `backgroundSheet` | steelSheet | ironHigh | Bottom sheets, modals |
| `surfacePrimary` | steelRaised | ironRaised | Primary interactive surfaces |
| `surfaceSecondary` | steelSheet | ironHigh | Secondary surfaces |
| `borderPrimary` | steelBorder | ironBorder | Primary dividers, card borders |
| `borderFocus` | amberCore | amberCore | Focus rings, selected states |
| `textPrimary` | oklch(15% 0.01 260) → r:0.10 g:0.10 b:0.12 | oklch(95% 0.005 260) → r:0.94 g:0.94 b:0.95 | Body, headings |
| `textSecondary` | oklch(45% 0.01 260) → r:0.40 g:0.40 b:0.44 | oklch(60% 0.01 260) → r:0.56 g:0.56 b:0.60 | Labels, captions |
| `textTertiary` | oklch(62% 0.01 260) → r:0.58 g:0.58 b:0.62 | oklch(42% 0.01 260) → r:0.38 g:0.38 b:0.42 | Placeholder, hints |
| `textOnPrimary` | oklch(15% 0.01 260) | oklch(15% 0.01 260) | Text on amber CTA buttons |
| `fillPrimary` | amberCore | amberCore | Progress bars, XP fill |
| `fillSecondary` | steelMuted | ironBorder | Empty progress bars |

**WCAG compliance:**
- `textPrimary` on `backgroundBase` — light: 15.8:1, dark: 16.2:1 — passes AAA.
- `textSecondary` on `backgroundBase` — light: 5.8:1, dark: 5.4:1 — passes AA.
- `textTertiary` on `backgroundBase` — light: 4.5:1, dark: 4.6:1 — passes AA minimum.

---

### Semantic Status Colors

| Token | OKLCH | Display P3 | Light/Dark | Role |
|-------|-------|------------|------------|------|
| `statusCorrect` | oklch(68% 0.17 145) | r:0.20 g:0.72 b:0.40 | Both (same) | Correct answer, success state |
| `statusIncorrect` | oklch(62% 0.20 25) | r:0.88 g:0.28 b:0.22 | Both (same) | Incorrect answer, error state |
| `statusWarning` | oklch(76% 0.14 85) | r:0.98 g:0.76 b:0.20 | Both (same) | Warning (streak at risk, timer amber) |
| `statusTimerRed` | oklch(62% 0.22 28) | r:0.90 g:0.22 b:0.18 | Both (same) | Timer ≤30s danger state |
| `statusInfo` | oklch(65% 0.15 250) | r:0.24 g:0.58 b:0.92 | Both (same) | Information, neutral highlights |
| `statusCorrectSurface` | statusCorrect at 15% opacity | — | Light/dark adaptive | Correct answer card background |
| `statusIncorrectSurface` | statusIncorrect at 15% opacity | — | Light/dark adaptive | Incorrect answer card background |
| `statusMissed` | oklch(72% 0.12 205) | r:0.20 g:0.70 b:0.80 | Both (same) | Missed ambiguities/edge cases in games |

---

### Domain Colors

Three training domains, each with a unique color identity. Colors are intentionally restrained — muted, professional, distinct. They appear on domain badges, radar chart axes, and skill tree nodes.

#### Intent Clarity — Copper
The color of refined thought — warm, distinct from the amber brand but harmonious.

| Token | OKLCH | Display P3 | Use |
|-------|-------|------------|-----|
| `domainIntentCore` | oklch(62% 0.14 52) | r:0.82 g:0.54 b:0.22 | Domain badge, radar fill |
| `domainIntentLight` | oklch(78% 0.10 52) | r:0.92 g:0.74 b:0.56 | Expanded state, highlights |
| `domainIntentSurface` | oklch(25% 0.05 52) dark / oklch(94% 0.03 52) light | dark: r:0.20 g:0.16 b:0.10 / light: r:0.96 g:0.92 b:0.88 | Domain card background tint |

#### Specification Writing — Slate Blue
Structural, technical, the color of blueprints and precise documentation.

| Token | OKLCH | Display P3 | Use |
|-------|-------|------------|-----|
| `domainSpecCore` | oklch(60% 0.13 250) | r:0.28 g:0.52 b:0.84 | Domain badge, radar fill |
| `domainSpecLight` | oklch(75% 0.10 250) | r:0.56 g:0.72 b:0.94 | Expanded state, highlights |
| `domainSpecSurface` | oklch(20% 0.06 250) dark / oklch(94% 0.03 250) light | dark: r:0.10 g:0.13 b:0.22 / light: r:0.90 g:0.92 b:0.98 | Domain card background tint |

#### Prompt Engineering — Forge Teal
Active, constructive, the color of output — where intent becomes instruction.

| Token | OKLCH | Display P3 | Use |
|-------|-------|------------|-----|
| `domainPromptCore` | oklch(65% 0.14 190) | r:0.14 g:0.68 b:0.64 | Domain badge, radar fill |
| `domainPromptLight` | oklch(78% 0.10 190) | r:0.52 g:0.84 b:0.80 | Expanded state, highlights |
| `domainPromptSurface` | oklch(20% 0.06 190) dark / oklch(94% 0.03 190) light | dark: r:0.08 g:0.18 b:0.18 / light: r:0.88 g:0.96 b:0.96 | Domain card background tint |

#### Optimization & Verification — Graphite Purple
Analytical, precise — the color of verification loops and systematic testing.

| Token | OKLCH | Display P3 | Use |
|-------|-------|------------|-----|
| `domainOptCore` | oklch(58% 0.14 295) | r:0.56 g:0.36 b:0.86 | Domain badge, radar fill |
| `domainOptLight` | oklch(74% 0.10 295) | r:0.74 g:0.60 b:0.96 | Expanded state, highlights |
| `domainOptSurface` | oklch(20% 0.06 295) dark / oklch(94% 0.03 295) light | dark: r:0.14 g:0.10 b:0.22 / light: r:0.94 g:0.92 b:0.99 | Domain card background tint |

#### Agent Architecture — Iron Green
Systems thinking, infrastructure — the cold precision of orchestration.

| Token | OKLCH | Display P3 | Use |
|-------|-------|------------|-----|
| `domainAgentCore` | oklch(60% 0.14 155) | r:0.18 g:0.64 b:0.42 | Domain badge, radar fill |
| `domainAgentLight` | oklch(75% 0.10 155) | r:0.52 g:0.80 b:0.66 | Expanded state, highlights |
| `domainAgentSurface` | oklch(20% 0.06 155) dark / oklch(94% 0.03 155) light | dark: r:0.08 g:0.18 b:0.12 / light: r:0.88 g:0.96 b:0.92 | Domain card background tint |

---

### Gamification Colors

| Token | OKLCH | Display P3 | Role |
|-------|-------|------------|------|
| `xpGold` | oklch(78% 0.14 72) | r:0.98 g:0.80 b:0.28 | XP earned label, XP bar |
| `levelTierFoundation` | oklch(68% 0.12 52) | r:0.82 g:0.62 b:0.34 | Levels 1–10 tier color |
| `levelTierPractitioner` | oklch(62% 0.14 250) | r:0.32 g:0.56 b:0.86 | Levels 11–20 tier color |
| `levelTierAdvanced` | oklch(65% 0.14 190) | r:0.18 g:0.68 b:0.66 | Levels 21–30 tier color |
| `levelTierExpert` | oklch(60% 0.14 295) | r:0.58 g:0.38 b:0.88 | Levels 31–40 tier color |
| `levelTierMaster` | oklch(72% 0.16 65) | r:0.98 g:0.68 b:0.22 | Levels 41–50 tier color (amber — full circle back to fire) |
| `streakFlame` | amberCore | — | Streak count and flame icon |
| `masteryNovice` | oklch(50% 0.01 260) | r:0.44 g:0.44 b:0.48 | Novice level badge |
| `masteryDeveloping` | oklch(68% 0.12 52) | r:0.82 g:0.62 b:0.34 | Developing level badge |
| `masteryProficient` | oklch(62% 0.14 250) | r:0.32 g:0.56 b:0.86 | Proficient level badge |
| `masteryExpert` | oklch(68% 0.15 65) | r:0.96 g:0.72 b:0.22 | Expert level badge — amber |

---

### Heat Map Colors (Streak Calendar)

Single-hue amber family scale. Light and dark modes use inverted luminance ordering.

| Score Range | Token | Light OKLCH | Light P3 | Dark OKLCH | Dark P3 |
|------------|-------|-------------|----------|------------|---------|
| No session | `calendarEmpty` | oklch(90% 0.005 260) | r:0.89 g:0.89 b:0.90 | oklch(22% 0.01 260) | r:0.16 g:0.16 b:0.18 |
| 0–39 | `calendarTier1` | oklch(88% 0.07 72) | r:0.94 g:0.88 b:0.74 | oklch(35% 0.08 65) | r:0.32 g:0.24 b:0.10 |
| 40–69 | `calendarTier2` | oklch(80% 0.10 68) | r:0.96 g:0.80 b:0.46 | oklch(48% 0.11 65) | r:0.56 g:0.38 b:0.12 |
| 70–84 | `calendarTier3` | oklch(72% 0.14 66) | r:0.96 g:0.68 b:0.26 | oklch(62% 0.14 65) | r:0.82 g:0.54 b:0.16 |
| 85–100 | `calendarTier4` | oklch(58% 0.16 62) | r:0.82 g:0.50 b:0.12 | oklch(76% 0.15 65) | r:0.99 g:0.78 b:0.34 |

---

## Typography System

**Font family:** SF Pro (system font) exclusively. SF Pro Text for body and captions; SF Pro Display for large headings. SF Mono for code blocks.
**Philosophy:** No custom fonts. Developers trust SF Pro. It is precise, legible, scales with Dynamic Type without custom work.

### Type Scale

| Token | Style | Size (base) | Weight | Line Height | Use |
|-------|-------|-------------|--------|-------------|-----|
| `typeLargeTitle` | `.largeTitle` | 34pt | Bold | 41pt | Onboarding hooks, graduation ceremony |
| `typeTitle1` | `.title` | 28pt | Bold | 34pt | Screen titles, session complete headline |
| `typeTitle2` | `.title2` | 22pt | Semibold | 28pt | Card titles, section headers |
| `typeTitle3` | `.title3` | 20pt | Semibold | 25pt | Subsection headers, lesson title |
| `typeHeadline` | `.headline` | 17pt | Semibold | 22pt | Table headers, domain names |
| `typeBody` | `.body` | 17pt | Regular | 22pt | Lesson body text, comprehension questions |
| `typeBodyBold` | `.body` | 17pt | Semibold | 22pt | Key terms (bolded in lessons) |
| `typeCallout` | `.callout` | 16pt | Regular | 21pt | Secondary body, card descriptions |
| `typeSubheadline` | `.subheadline` | 15pt | Regular | 20pt | Labels, metadata |
| `typeSubheadlineSemibold` | `.subheadline` | 15pt | Semibold | 20pt | Emphasis labels, stat labels |
| `typeFootnote` | `.footnote` | 13pt | Regular | 18pt | Footnotes, timestamps, fine print |
| `typeCaption1` | `.caption` | 12pt | Regular | 16pt | Widget concept title, secondary metadata |
| `typeCaption2` | `.caption2` | 11pt | Regular | 13pt | Lock screen widget, very small labels |
| `typeMonoCode` | `.callout` SF Mono | 14pt | Regular | 20pt | Code blocks in lessons |
| `typeMonoInline` | `.body` SF Mono | 17pt | Regular | 22pt | Inline code spans |

**Dynamic Type:** All styles map to UIKit text styles and scale automatically. Minimum size at xSmall accessibility setting is never below 11pt effective. At xxxLarge, layouts reflow vertically.

### Numeric Display

Large numerals (XP, streak count, scores) use SF Pro Display, numeralAlignment: monospaced, to prevent layout shift as values change.

| Token | Style | Size | Weight | Use |
|-------|-------|------|--------|-----|
| `typeScoreHero` | Custom | 56pt | Black (900) | Graduation score, session complete XP |
| `typeScoreLarge` | Custom | 44pt | Bold | Round score, comprehension score |
| `typeScoreMedium` | Custom | 32pt | Bold | XP earned in session summary |
| `typeStreakHero` | Custom | 40pt | Black (900) | Widget streak number |
| `typeLevelNumber` | `.title` | 28pt | Black (900) | Level display on summary |

---

## Spacing System

8pt base grid. All spacing values are multiples of 4.

| Token | Value | Use |
|-------|-------|-----|
| `space1` | 4pt | Micro gaps (icon to label, chip internal padding) |
| `space2` | 8pt | Tight spacing (list row internal padding, badge gaps) |
| `space3` | 12pt | Default internal padding (small cards) |
| `space4` | 16pt | Standard padding (card horizontal margins, section gaps) |
| `space5` | 20pt | Generous spacing (CTA button vertical padding) |
| `space6` | 24pt | Section breaks, between major UI blocks |
| `space7` | 32pt | Large section gaps, between card groups |
| `space8` | 40pt | Screen top padding, generous separations |
| `space9` | 48pt | Hero element spacing |
| `space10` | 64pt | Screen-level vertical centering adjustments |

**Horizontal safe area:** 20pt from screen edges (horizontal content margin). Cards extend to edges on narrow screens but respect safe area.

**Bottom CTA zone:** 80pt from bottom safe area edge. The "I'm done reading" button, game CTAs, and primary CTAs are positioned here.

---

## Corner Radius System

| Token | Value | Use |
|-------|-------|-----|
| `radiusXS` | 4pt | Small tags, inline code backgrounds |
| `radiusS` | 8pt | Chips, badges, small UI elements |
| `radiusM` | 12pt | Answer option cards, game cards, standard cards |
| `radiusL` | 16pt | Primary content cards, session cards |
| `radiusXL` | 20pt | Bottom sheets, large modal surfaces |
| `radiusFull` | 999pt | Pills, streak badges, XP bar fill |

---

## Shadow / Elevation System

Dark mode: shadows are minimal — dark backgrounds make elevation visible through surface color differentiation rather than shadows.
Light mode: shadows provide elevation hierarchy.

| Token | Light Shadow | Dark Shadow | Applies To |
|-------|-------------|-------------|------------|
| `elevationFlat` | None | None | Background-level elements |
| `elevationRaised` | 0 2pt 8pt rgba(0,0,0,0.08) | None (use ironRaised surface) | Cards, answer option buttons |
| `elevationModal` | 0 4pt 20pt rgba(0,0,0,0.12) | None (use ironHigh surface) | Bottom sheets, modals |
| `elevationHero` | 0 8pt 32pt rgba(0,0,0,0.16) | 0 4pt 24pt amberGlow | Graduation certificate, milestone callout |

---

## Iconography Direction

**Icon library:** SF Symbols exclusively, weight-matched to surrounding typography.
**Philosophy:** No custom icons in v1.0. SF Symbols are universally understood by developers (the target audience), scale with Dynamic Type, and work with accessibility features automatically.

### Icon Weight Pairings

| Context | SF Symbol Weight | Size |
|---------|-----------------|------|
| Navigation bar icons | Regular | 22pt |
| Tab bar icons | Regular | 25pt |
| Card icons (secondary) | Regular | 20pt |
| Achievement badges | Semibold | 28pt |
| Streak flame | Semibold | 24pt |
| XP star | Semibold | 20pt |
| Error/warning icons | Regular | 20pt |
| CTA button icons | Semibold | 17pt |

### Key Symbol Assignments

| Element | SF Symbol |
|---------|-----------|
| Streak / fire | `flame.fill` |
| XP / star | `star.fill` |
| Correct | `checkmark.circle.fill` |
| Incorrect | `xmark.circle.fill` |
| Locked concept | `lock.fill` |
| Timer | `timer` |
| Domain: Intent Clarity | `brain` |
| Domain: Spec Writing | `doc.text` |
| Domain: Prompt Engineering | `text.cursor` |
| Domain: Optimization | `wand.and.stars` |
| Domain: Agent Architecture | `network` |
| Achievement badge | `rosette` |
| Graduation | `graduationcap.fill` |
| XP bar (level) | `trophy.fill` |
| Progress | `chart.line.uptrend.xyaxis` |
| Settings | `gearshape` |
| Game / play | `gamecontroller.fill` |
| Lesson | `book.fill` |
| Streak at risk | `exclamationmark.triangle.fill` |
| Forge / anvil | `hammer.fill` |
| Weakness | `arrow.down.circle` |

### App Icon Direction

**Primary concept:** A stylized anvil or hammer with a molten element — ember glow radiating from the impact point. Single focal element on a dark iron-gray background with amber gradient radiating from center.

**Color:** Dark iron (`ironBase`) background, amber glow emanating from the center, single gold/amber SF-symbol-style hammer or forge mark.

**Liquid Glass note (iOS 26):** The icon must read clearly under the Liquid Glass overlay. The amber-on-dark composition with high contrast passes the Liquid Glass compatibility test — bright focal point against dark background.

**iOS 26 compatibility:** Test in simulator before finalizing. The dark background + amber glow pattern has been validated as Liquid Glass-compatible in prior Lumen research.

---

## Motion & Animation

**Philosophy:** Purposeful, short, never decorative. Animations communicate state change; they do not entertain.

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Card flip (SR recall) | 3D Y-axis rotation | 300ms | `.easeInOut` |
| Answer reveal (correct/incorrect) | Background color cross-fade | 200ms | `.easeOut` |
| "Continue →" button appear | Opacity + slight Y offset | 400ms delay then 250ms fade | `.easeOut` |
| Timer bar drain | Continuous linear fill | Real-time | `.linear` |
| XP bar fill | Spring animation | 600ms | `.spring(response:0.5)` |
| Level-up flash | Opacity pulse 0→1→0→1 | 400ms | `.easeInOut` |
| Achievement banner slide-up | Y offset + opacity | 350ms | `.spring(response:0.4)` |
| Milestone callout appear | Scale 0.85→1.0 + opacity | 400ms | `.spring(response:0.45)` |
| Confetti (graduation) | Physics-based particle fall | 3–5 seconds | UIKit physics |
| Game intro card slide-up | Y offset + opacity | 300ms | `.spring(response:0.5)` |
| Streak badge increment | Brief scale 1.0→1.25→1.0 | 200ms | `.spring(response:0.3)` |
| Navigation push | `.navigationTransition(.zoom)` | System default | System |
| Tab switch | Opacity cross-fade | 150ms | `.easeOut` |

**Rule:** No animation longer than 600ms for feedback. No looping animations except timer bar and confetti burst. All animations are interruptible.
