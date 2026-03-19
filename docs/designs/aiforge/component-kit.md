# AIForge — Component Kit

**Version:** 1.0
**Date:** 2026-02-28
**Author:** Lumen (Design Specialist)
**Platform:** iOS 17+ SwiftUI

---

## Component Philosophy

All components are built from the design tokens defined in `brand-system.md`. No raw hex values, no hardcoded sizes. Each component has a finite set of states. Dark mode is not an afterthought — every component is specified for both modes simultaneously.

---

## 1. SessionCard

**Purpose:** The primary card on the Home / Today screen. Represents today's session in one of three states: not started, in progress, or complete.

**Layout:**
```
╔════════════════════════════════════╗
║ [Domain badge — top left]          ║
║                                    ║
║ [Concept title — typeTitle2]       ║
║ [Module label — typeSubheadline]   ║
║                                    ║
║ [Progress indicator (if started)]  ║
║ [Estimated time — typeCaption1]    ║
║                                    ║
║ [Primary CTA button]               ║
╚════════════════════════════════════╝
```

**Dimensions:** Full width minus 2 × space4 horizontal margin. Height: 180–220pt depending on content. Corner radius: `radiusL`.

**States:**

| State | Background | CTA Label | CTA Style |
|-------|------------|-----------|-----------|
| `notStarted` | `backgroundRaised` | "Begin Session" | Primary amber |
| `inProgress` | `backgroundRaised` | "Continue →" | Primary amber |
| `complete` | `backgroundRaised` | "View Summary" | Secondary outline |

**Complete state decoration:** A subtle `statusCorrect` (15% opacity) left border — 3pt — indicates today is done.

**Dark mode:** `backgroundRaised` = `ironRaised`. Border: `ironBorder`. No shadow.
**Light mode:** `backgroundRaised` = `steelRaised`. Shadow: `elevationRaised`.

---

## 2. GameCard

**Purpose:** Displays game type info on the Round Intro Card and game-related list items.

**Layout (intro card variant):**
```
╔════════════════════════════════════╗
║ [Game type name — typeTitle2]      ║
║ [Domain badge]  [Tier badge]       ║
║                                    ║
║ [One-line instruction — typeBody]  ║
╚════════════════════════════════════╝
```

**Dimensions:** Full-width minus space4 margin. Height: 140pt. Corner radius: `radiusL`.
**Background:** `backgroundRaised`.
**Animation:** Slides up from y+40, opacity 0→1, 300ms spring on appear.

**States:**

| State | Use |
|-------|-----|
| `intro` | Shown at round start — auto-dismisses after 1.5s |
| `roundResult` | Result header card on round summary |

---

## 3. XPBar

**Purpose:** Shows XP progress toward the next level. Used on session summary, home screen, and session complete.

**Layout:**
```
[Level N]  ════════════░░░░  [Level N+1]
           [NNNN / MMMM XP — typeCaption1]
```

**Dimensions:** Full width of containing card minus internal padding. Bar height: 8pt. Corner radius: `radiusFull`.

**States:**

| State | Bar Fill | Behavior |
|-------|----------|----------|
| `static` | `amberCore` to `amberLight` gradient | No animation |
| `animating` | Spring fill from previous value to new value | 600ms spring on appear |
| `levelUp` | Bar fills to 100%, then pulses | Fill + amber glow pulse |

**Dark mode:** Track fill: `ironBorder`. Fill: amber gradient. Label: `textSecondary`.
**Light mode:** Track fill: `steelMuted`. Fill: amber gradient. Label: `textSecondary`.

---

## 4. StreakBadge

**Purpose:** Displays current streak count with flame icon. Used on home screen, session summary, and widget.

**Layout:**
```
[flame.fill — amberCore]  [N day streak — typeHeadline]
```

**Variants:**

| Variant | Size | Use |
|---------|------|-----|
| `hero` | 40pt icon + typeScoreLarge | Session summary headline |
| `standard` | 24pt icon + typeHeadline | Home screen streak display |
| `compact` | 20pt icon + typeSubheadlineSemibold | Widget small, list items |
| `widget` | 20pt icon + typeStreakHero | Widget streak number |

**Animation:** On new streak increment: icon scales 1.0→1.25→1.0 over 200ms spring.
**Colors:** Icon and number both use `streakFlame` (amberCore). Background: none (text-only) unless inside a badge pill.

**Badge pill variant (compact):**
Background: `amberSubtle`. Foreground: `amberCore`. Corner radius: `radiusFull`. Padding: space1 × space2.

---

## 5. DomainRadar

**Purpose:** Pentagon radar chart of 5 domain mastery scores. Used on metrics screen, medium widget, and skill tree header.

**Geometry:**
- 5 axes at 72° increments, starting from top
- Each axis: 0.0 (center) to 1.0 (edge)
- Minimum spoke length: 10% (always visible even at 0 mastery)
- Filled polygon: domain color at 30% opacity
- Stroke polygon: domain colors per axis OR single accent color

**Variants:**

| Variant | Size | Use |
|---------|------|-----|
| `full` | 240×240pt | Metrics screen, skill tree |
| `medium` | 120×120pt | Widget medium, progress tab |
| `mini` | 64×64pt | Session summary side element |

**Full variant specs:**
- Axis labels: abbreviations (Intent, Spec, Prompt, Opt, Agent) — `typeCaption1`, `textSecondary`
- Score annotations: percentage at each vertex — `typeCaption2`, domain color
- Background grid: 3 concentric pentagons at 33%, 66%, 100% — `borderPrimary` at 30% opacity
- Fill: `amberCore` at 25% opacity for single-color mode; per-domain colors for domain-colored mode
- Stroke: `amberCore` 1.5pt for single-color; per-domain for domain-colored

**Empty state:** Zero-filled pentagon with dashed stroke, `borderPrimary` color, "Complete lessons to see your domain radar." label beneath.

**Dark mode:** Grid lines: `ironBorder`. Labels: `textSecondary`. Background: none (transparent over card surface).
**Light mode:** Grid lines: `steelBorder`. Labels: `textSecondary`.

---

## 6. AchievementBadge

**Purpose:** Displays individual achievement badges. Used in the Badges screen and session summary achievement reveal.

**Layout:**
```
╔═══════════╗
║  [Icon]   ║
║  [Name]   ║
╚═══════════╝
```

**Dimensions:** 72×88pt (icon area: 40×40pt, label below). Corner radius: `radiusM`.

**States:**

| State | Background | Icon Color | Label Color |
|-------|------------|------------|-------------|
| `unlocked` | `backgroundRaised` | `amberCore` | `textPrimary` |
| `locked` | `backgroundRaised` | `textTertiary` | `textTertiary` |
| `celebrating` | `amberSubtle` | `amberCore` | `textPrimary` |

**Locked state:** Icon rendered as SF Symbol with opacity 0.3. Name visible. Condition visible on tap (inline expand).

**Celebrating state:** Slides in from bottom (+40pt y offset, 0 opacity), spring animation, brief `amberSubtle` background pulse.

**Grid layout (Badges screen):** 4 columns on iPhone, 6 columns on iPad. Minimum column width: 72pt. Gap: `space3`.

---

## 7. TimerRing

**Purpose:** Visual countdown timer for game rounds. Appears as a horizontal progress bar at top of game screen (per FRD-007).

**Layout:**
```
[Full-width bar — top of game screen]
[Drains left-to-right over 120s]
```

**Dimensions:** Full screen width. Height: 4pt. No corner radius on the drain bar itself; contained in a full-width frame.

**Color states:**

| Time Remaining | Bar Color | Animation |
|---------------|-----------|-----------|
| > 60s | `statusCorrect` (green) | None |
| 31–60s | `statusWarning` (amber) | None |
| ≤ 30s | `statusTimerRed` | Pulse opacity 1.0→0.6→1.0 at 0.5Hz |

**Paused state:** Bar freezes color and position. No visual difference — timer pause is behavioral only.
**Expired state:** Bar at 0, brief red flash on the screen frame (border briefly flashes red at 30% opacity).

**Alternative — CircularTimer variant (optional extension, not in v1.0 game view):** 64×64pt circular arc. Reserved for future use.

---

## 8. AnswerOption

**Purpose:** Tappable card used for MCQ answers, game option selection, and recall answers. The most frequently used component in the app.

**Layout:**
```
╔════════════════════════════════════╗
║ [Option text — typeBody]           ║
║ [Optional: sub-label — typeCaption]║
╚════════════════════════════════════╝
```

**Dimensions:** Full width minus space4 margin. Minimum height: 52pt (touch target). Corner radius: `radiusM`. Internal padding: space3 vertical, space4 horizontal.

**States:**

| State | Background | Border | Text Color | Icon |
|-------|------------|--------|------------|------|
| `default` | `backgroundRaised` | `borderPrimary` 1pt | `textPrimary` | None |
| `pressed` | `backgroundRaised` at 70% opacity | `borderFocus` 2pt | `textPrimary` | None |
| `selected` | `backgroundRaised` | `amberCore` 2pt | `textPrimary` | None |
| `correct` | `statusCorrectSurface` | `statusCorrect` 2pt | `textPrimary` | `checkmark.circle.fill` in `statusCorrect` |
| `incorrect` | `statusIncorrectSurface` | `statusIncorrect` 2pt | `textPrimary` | `xmark.circle.fill` in `statusIncorrect` |
| `correctRevealed` | `statusCorrectSurface` | `statusCorrect` 2pt | `textPrimary` | `checkmark.circle.fill` — shown for unselected correct option after user answer |
| `disabled` | `backgroundRaised` at 40% opacity | `borderPrimary` 1pt | `textTertiary` | None |
| `missed` | `statusMissed` at 15% opacity | `statusMissed` 2pt | `textPrimary` | None (gap game, ambiguity hunt) |

**Answer reveal animation:** 200ms color cross-fade on state change. Correct/incorrect icon fades in at 150ms delay.

**Multiple select variant:** `selected` state uses `amberCore` 2pt border + `amberSubtle` background tint. Checkmark appears at trailing edge.

**Dark mode:** `default` background: `ironRaised`. Border: `ironBorder`.
**Light mode:** `default` background: `steelRaised`. Shadow: `elevationRaised` subtle.

**Minimum touch target:** 52pt height, full width — always meets 44pt minimum (Apple HIG).

---

## 9. KeyTerm Highlight

**Purpose:** Visual treatment for key terms within lesson markdown rendering.

**Inline appearance:**
```
[Regular text] [█ key term █] [regular text continues]
```

**Specs:**
- Background: `amberSubtle` (OKLCH-derived warm tint) — 8pt corner radius, 2pt horizontal padding, 1pt vertical padding
- Text: `typeBodyBold` (semibold, same size as body)
- Color: `textPrimary` (standard body text color — do not override to amber, the background provides distinction)

**Dark mode:** `amberSubtle` background: oklch(35% 0.08 65) → r:0.32 g:0.24 b:0.10. Appears as a warm dark amber tint behind the bolded text.
**Light mode:** `amberSubtle` background: oklch(92% 0.04 65) → r:0.95 g:0.91 b:0.82. Warm parchment-like highlight.

**Tappable chips (Lesson Half Summary):**
- Pill shape: `radiusFull`, `amberSubtle` background, `amberCore` text, typeCaption1 semibold
- Height: 28pt, horizontal padding: space3
- Expanded state: expands a card below the chip row with definition text — typeCallout, `textSecondary`

---

## 10. CardFlip

**Purpose:** The spaced repetition recall card. Shows concept name on front, definition and judgment buttons on back.

**Dimensions:** Full width minus space4 margin. Height: 180pt. Corner radius: `radiusL`.

**Front face:**
```
╔════════════════════════════════════╗
║ [Small label: "Quick Recall"]      ║
║ [Concept name — typeTitle2]        ║
║ [Domain badge]                     ║
║ [Tap to flip — typeCaption1]       ║
╚════════════════════════════════════╝
```

**Back face (MCQ variant — actual implementation):**
Note: Per FRD-006, recall uses MCQ, not a flip-to-reveal. The CardFlip component IS the recall experience but the card does not need to flip — answers appear as AnswerOption components below the card displaying the question. The flip metaphor is referenced in brand language but the actual UX is question + answer options, consistent with SR card MCQ.

**Alternate flavor (visual only, for potential future free-recall mode):**

Back:
```
╔════════════════════════════════════╗
║ [Concept name — typeTitle3]        ║
║ [Full definition — typeBody]       ║
║                                    ║
║ [I knew it ✓]  [I missed it ✗]     ║
╚════════════════════════════════════╝
```

**Flip animation:** 3D Y-axis rotation, 300ms, `.easeInOut`. The flip happens when the user taps "Reveal" on a free-recall variant.

**Background:** `backgroundRaised`. A subtle amber gradient at top-right corner (radial: amber at 5% opacity) indicates this is a memory challenge card.

---

## 11. MilestoneCallout

**Purpose:** In-session callout that surfaces statistical milestones at session complete. Slides in from bottom above the session summary content.

**Layout:**
```
╔════════════════════════════════════╗
║ [Trophy/chart icon — amberCore]    ║
║ [Milestone name — typeTitle3]      ║
║ [Description — typeBody]           ║
║ [Stat highlight — typeLevelNumber] ║
╚════════════════════════════════════╝
```

**Dimensions:** Full width minus space4 margin. Minimum height: 120pt. Corner radius: `radiusL`.

**Background:** `amberSubtle` with an `amberCore` at 8% opacity radial gradient from top-right. Border: `amberCore` at 40% opacity, 1pt.

**Animation:** Scale from 0.85 to 1.0 + opacity 0 to 1.0 over 400ms spring. Haptic: `UINotificationFeedbackGenerator.success`.

**Multiple milestones:** Stack vertically with space3 gap. Each appears with 300ms delay after the previous.

**States:**

| State | Use |
|-------|-----|
| `appearing` | Animation in progress |
| `visible` | Fully shown, user reading |
| `dismissed` | User taps dismiss or navigates away |

**Dark mode:** Amber tint on iron surface — warm contrast against the dark background.
**Light mode:** Amber tint on white surface — warm accent against neutral card.

---

## 12. PrimaryButton

**Purpose:** Full-width CTA button used throughout the app.

**Dimensions:** Full width minus space4 margin. Height: 56pt. Corner radius: `radiusM`.

**Variants:**

| Variant | Background | Text Color | Border |
|---------|------------|------------|--------|
| `primary` | `amberCore` | `textOnPrimary` (dark) | None |
| `secondary` | Transparent | `textPrimary` | `borderPrimary` 1pt |
| `destructive` | `statusIncorrect` | White | None |
| `ghost` | Transparent | `amberCore` | None |

**States:**

| State | Effect |
|-------|--------|
| `default` | As specified above |
| `pressed` | Opacity 0.85, slight scale 0.98 |
| `disabled` | Opacity 0.40 |
| `loading` | Replaced by activity indicator, same background |

**Label:** `typeHeadline` semibold, centered. Optional leading SF Symbol at 17pt semibold weight.

**Dark mode:** Primary button uses `amberCore` background regardless of mode — it reads identically in both.

---

## 13. DomainBadge

**Purpose:** Small pill label showing which domain a lesson or game belongs to.

**Dimensions:** Height: 24pt, width: auto, minimum 60pt. Corner radius: `radiusFull`. Padding: space1 vertical, space2 horizontal.

**Layout:** `[icon — 12pt] [Domain Name — typeCaption1 semibold]`

**Colors:** Background: domain surface color (light or dark adaptive). Text and icon: domain core color.

| Domain | Background (dark) | Text (dark) | Background (light) | Text (light) |
|--------|-------------------|-------------|-------------------|--------------|
| Intent Clarity | `domainIntentSurface` | `domainIntentCore` | `domainIntentSurface` | `domainIntentCore` |
| Spec Writing | `domainSpecSurface` | `domainSpecCore` | `domainSpecSurface` | `domainSpecCore` |
| Prompt Eng. | `domainPromptSurface` | `domainPromptCore` | `domainPromptSurface` | `domainPromptCore` |
| Optimization | `domainOptSurface` | `domainOptCore` | `domainOptSurface` | `domainOptCore` |
| Agent Arch. | `domainAgentSurface` | `domainAgentCore` | `domainAgentSurface` | `domainAgentCore` |

---

## 14. MasteryLevelBadge

**Purpose:** Inline badge showing lesson mastery or game proficiency level.

**Dimensions:** Height: 22pt, width: auto. Corner radius: `radiusFull`. Padding: space1 × space2.

| Level | Background | Text |
|-------|------------|------|
| Novice | `masteryNovice` at 20% opacity | `masteryNovice` |
| Developing | `masteryDeveloping` at 20% opacity | `masteryDeveloping` |
| Proficient | `masteryProficient` at 20% opacity | `masteryProficient` |
| Expert | `masteryExpert` at 20% opacity | `masteryExpert` |

**Typography:** `typeCaption2` semibold.

---

## 15. ProgressBar (generic)

**Purpose:** Horizontal progress bar used for lesson progress indicator, XP bar segment (non-animated variant), and proficiency bars in game type breakdown.

**Dimensions:** Full width of containing frame. Height: 6pt. Corner radius: `radiusFull`.

**States:**

| State | Track | Fill |
|-------|-------|------|
| `default` | `fillSecondary` | `fillPrimary` |
| `domain` | `fillSecondary` | domain core color |
| `mastery` | `fillSecondary` | mastery level color |
| `empty` | `fillSecondary` at 50% | None |

**Scroll progress variant (lesson reader):** Height: 2pt. Fill: `amberCore`. Appears pinned to top of lesson reading screen below the header bar.

---

## Component Spacing Reference

All inter-component spacing uses tokens from brand-system.md.

| Spacing Context | Token |
|-----------------|-------|
| Between cards in a list | `space3` |
| Inside card (content to edge) | `space4` |
| Between stacked text blocks (question to options) | `space4` |
| Between AnswerOption rows | `space2` |
| Between achievement badges (grid gap) | `space3` |
| Screen edge to content | `space4` |
| CTA button from bottom safe area | `space6` |
| Section header to first content item | `space3` |
| Between domain cards in skill tree | `space2` |
