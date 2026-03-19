# Ironholt Chronicles — Screen Specifications

**Phase:** 6 — UI/UX (Lumen)
**Status:** Approved Design Deliverable
**Date:** 2026-02-17
**Layout canvas:** Landscape. Primary reference: iPhone 16 Pro (430×932pt logical, 393pt safe width). Secondary: iPhone SE 3rd gen (375×667pt logical, 343pt safe width).

All measurements in logical points (pt). Safe area insets assumed: top ~0pt (landscape, no notch penalty on landscape), bottom 21pt (home indicator), left/right dynamic island avoidance ~14pt each side on Pro models.

---

## Layout Conventions

**Safe canvas for content (iPhone 16 Pro landscape):**
- Width: 393pt (after 14pt side insets per side on dynamic island models; on non-notch models, full 430pt)
- Height: 895pt (after 21pt bottom, 0pt top in landscape)

**Safe canvas (iPhone SE landscape):**
- Width: 375pt (no side insets on SE)
- Height: 646pt (after 21pt bottom)

All HUD layouts are validated at both sizes. Constraints flag when elements would overlap at SE width.

---

## SCR-001 — Splash / Loading Screen

**Purpose:** App initialization. Shown for 1–3 seconds on cold launch.

**Layout:**
```
[Full screen — color.bg.primary]
│
├── [CENTER] Game logo lockup
│     ├── Ironholt Chronicles wordmark (type.display.hero, color.gold.primary)
│     └── Ironholt crest illustration (hero asset, ~120pt wide)
│
└── [BOTTOM-CENTER, 40pt from safe bottom]
      └── Loading spinner (custom illustrated — rotating sword wheel, 24pt diameter)
```

**States:**
- Loading: spinner visible
- Complete: spinner fades out (0.2s), transitions to Main Menu with 0.3s fade

---

## SCR-002 — Main Menu

**Purpose:** Primary entry point. Sets tone for the entire game.

**Background:** Full-bleed illustrated scene — Castle Ironholt at dusk, siege fires in the distance. Static image. Atmospheric, painted.

**Layout (landscape):**
```
[Full screen illustrated background]
│
├── [LEFT HALF — vertically centered]
│     ├── Game logo lockup (type.display.hero, 48pt, color.gold.primary)
│     │     └── Crest illustration above wordmark (~100pt crest)
│     │     └── Subtitle: "Act I: The Siege of Ironholt" (type.body.secondary, color.text.secondary)
│     │
│     ├── [gap: space.xl (32pt)]
│     │
│     ├── PRIMARY BUTTON: "PLAY" (min 180pt wide × 52pt tall)
│     ├── [gap: space.md (16pt)]
│     ├── SECONDARY BUTTON: "SETTINGS"
│     ├── [gap: space.sm (8pt)]
│     └── SECONDARY BUTTON: "CREDITS"
│
├── [RIGHT HALF] — Illustrated castle scene (no UI elements)
│
└── [BOTTOM-RIGHT, 12pt from bottom safe area, 20pt from right]
      └── Version number (type.label.caption, color.text.disabled) — "v1.0.0"
```

**First Launch:** Logo animation plays (assembles piece by piece over 3–5s). Skippable by tap. On subsequent launches: logo appears immediately.

**States:**
- Default: as above
- Logo animating: play button absent until animation completes or is skipped

**Vision Test — every element:**
- Logo: Yes — identity and title
- Play button: Yes — primary action
- Settings, Credits: Yes — utility navigation
- Version: Yes — support/debug utility
- Background illustration: Yes — premium signal, world-building

---

## SCR-003 — Mission Map

**Purpose:** Campaign navigation. The hub players return to between missions.

**Background:** Illustrated painted map of the Ironholt region. Parchment-warm tones, hand-drawn style borders.

**Layout (landscape):**
```
[Full screen illustrated map — scrollable vertically]
│
├── [TOP-LEFT, 16pt from top-left]
│     └── BACK button / Main Menu icon (44×44pt hit area, sword icon)
│
├── [TOP-RIGHT, 16pt from top-right]
│     └── "PROGRESSION HUB" button (secondary style, ~140pt wide × 44pt tall)
│
├── [MAP CANVAS — full screen, vertically scrollable]
│     └── Level nodes 1–10 (see Node spec below)
│           Arranged along a winding illustrated path
│           Path connects nodes with illustrated road/trail
│           Nodes scale: primary ~72pt diameter tap targets
│
└── [BOTTOM, pinned above safe area]
      └── [No persistent bottom bar — clean map view]
```

**Level Node Spec:**
```
Diameter: 72pt (illustrated shield icon as base, level number centered)
States:
  Locked:
    - Icon: 40% opacity, desaturated
    - Lock badge: 20pt lock icon overlay (bottom-right)
    - Border: color.interactive.disabled
    - No stars

  Unlocked / Not Completed:
    - Icon: full color, guild type or level icon
    - Border: color.gold.primary, 2pt, pulsing glow (1 Hz, subtle)
    - Stars: 3 empty star outlines below node (20pt each)
    - "New" badge if freshly unlocked (color.gold.bright, top-right)

  Completed:
    - Icon: full color
    - Border: color.border.gold (static, no pulse)
    - Stars: 0–3 filled stars (color.gold.bright filled / color.gold.dim empty)
    - Completion ribbon overlay (small illustrated check ribbon, bottom of node)
    - "Hard" badge if Hard difficulty completed (crimson badge, top-left)
```

**Locked level tap:** Tooltip appears 8pt above node: "Complete [Level N-1] to unlock" — type.body.secondary, dark pill background, auto-dismisses after 2s.

**Completed/unlocked level tap:** Opens Level Detail Panel (SCR-004 — slide-up sheet).

**Scrollability:** Map is 1.5× screen height in scroll content. Inertia scroll. Current progress position auto-scrolls to last unlocked node on open.

---

## SCR-004 — Level Detail Panel

**Purpose:** Level overview before committing. Presented as a bottom sheet sliding up over the Mission Map.

**Panel size:** 380pt wide × 280pt tall (centered over map, not full screen)
**Background:** color.bg.elevated, border color.border.gold, radius.lg corners
**Corner flourishes:** Illustrated engraved ironwork at four corners

**Layout:**
```
[Panel — 380 × 280pt]
│
├── [TOP STRIP — 40pt tall]
│     ├── [LEFT] Level number + name: "1 — The First Watch" (type.heading.panel)
│     └── [RIGHT] Difficulty badge: "NORMAL" / "HARD" toggle chips (44×32pt each)
│
├── [gap: space.sm]
│
├── [BODY — two-column]
│     ├── [LEFT COL — 55% width]
│     │     ├── Description text (type.body.secondary, 3 lines max)
│     │     ├── [gap: space.sm]
│     │     ├── Enemy preview label: "Enemies:" (type.body.secondary)
│     │     └── Enemy icon row (24pt icons, horizontal, max 5 visible + overflow indicator)
│     │
│     └── [RIGHT COL — 45% width]
│           ├── "Challenges:" label (type.body.secondary)
│           ├── Challenge row 1 (40pt height, icon + label + status)
│           ├── Challenge row 2
│           ├── Challenge row 3
│           └── [if completed] "Best score" row
│
├── [gap: space.md]
│
└── [BOTTOM STRIP — 52pt]
      ├── [LEFT] "DISMISS" secondary button (120pt wide)
      └── [RIGHT] "BEGIN MISSION" primary button (180pt wide)
```

**States:**
- Locked level: No Begin button; shows "LOCKED" disabled chip instead; no challenge checkboxes (show lock icons)
- First play: challenges all unchecked
- Replay: completed challenges show filled stars

---

## SCR-005 — Narrative Preamble

**Purpose:** Level story moment. Sets context before gameplay.

**Layout:**
```
[Full screen — black background]
│
├── [LEFT ~50%] Full-height illustrated art panel (painted scene, no border)
│
└── [RIGHT ~50%] Text panel
      ├── [TOP] Level name (type.display.level, color.gold.primary)
      ├── [gap: space.md]
      ├── Dialogue text (type.body.primary, color.text.primary, 4 lines max)
      │     Attributed to character: e.g., "Lord Ironholt:" (type.body.secondary, gold)
      ├── [gap: space.xl]
      └── [BOTTOM] "BEGIN" primary button (160pt wide)
            Below: "Tap anywhere to skip" (type.label.caption, color.text.secondary)
```

**States:**
- Auto-advances after 5s (no player action required)
- Tap "BEGIN" or anywhere outside text: advances immediately
- Replay: preamble available from Level Detail Panel but does not auto-play on retry

---

## SCR-006 — Pre-Mission Loadout

**Purpose:** Artifact equip before starting a level. The strategic setup moment.

**Background:** color.bg.primary with parchment texture overlay

**Layout (landscape):**
```
[Full screen]
│
├── [LEFT PANEL — 45% width, full height]
│     ├── [TOP] "LOADOUT" heading (type.heading.section, gold)
│     ├── Ironholt illustrated portrait (200pt tall)
│     ├── Hero stats preview:
│     │     HP: [value] | Attack: [value] | Aura: [value]
│     │     (type.body.secondary rows, icon + stat label + value)
│     └── [BOTTOM] Mission info:
│           Level name + difficulty badge
│
├── [RIGHT PANEL — 55% width, full height]
│     ├── [TOP] "ARTIFACTS" heading (type.heading.section, gold)
│     │
│     ├── [SLOTS ROW — 4 artifact slots, horizontal]
│     │     Each slot: 64 × 80pt card
│     │     Empty state: dashed gold border, "+" icon (28pt, color.gold.dim)
│     │     Equipped state: artifact card with art
│     │     Tap slot: opens collection scroll below to select
│     │     Tap equipped slot: removes artifact from slot
│     │
│     ├── [gap: space.md]
│     │
│     ├── [COLLECTION SCROLL — remaining height, vertically scrollable]
│     │     Label: "Your Collection ([N] artifacts)" (type.body.secondary)
│     │     Grid: 3 columns of artifact cards (80 × 100pt each)
│     │     Already-equipped cards: 40% opacity, no tap
│     │     Empty collection: "Complete levels to earn artifacts." (type.body.secondary, centered)
│     │
│     └── [BOTTOM, pinned] "BEGIN MISSION" primary button (full right panel width)
│
└── [BACK BUTTON, top-left, 44×44pt] "← Back to Map"
```

**States:**
- No artifacts: all 4 slots empty, collection empty, begin enabled (artifacts are optional)
- Partially filled: mixed equipped/empty
- Full: all 4 equipped; begin prominently available

---

## SCR-007 — In-Game HUD (SwiftUI overlay on SpriteKit scene)

**Purpose:** The active combat interface. Every element must survive the Vision Test.

**Critical constraint:** HUD must not occlude the path or any guild placement slots. SpriteKit scene fills 100% of screen. SwiftUI overlay is positioned in corners and edges only.

**Layout (landscape — full screen, 430×932pt physical canvas illustrated at 393pt logical):**

```
SpriteKit Scene (full screen — battlefield, path, troops, enemies)
SwiftUI HUD Overlay (ZStack on top):

┌─────────────────────────────────────────────────────────────┐
│ [TOP-LEFT]          [TOP-CENTER]              [TOP-RIGHT]   │
│ Gold Counter        Castle HP Bar             Wave Counter  │
│                                               Wave Preview  │
│                                                             │
│                                                             │
│              [BATTLE SCENE — untouched]                     │
│                                                             │
│              [Ironholt HP bar follows sprite — in SpriteKit]│
│                                                             │
│ [BOTTOM-LEFT]                            [BOTTOM-RIGHT]     │
│ Pause Button                             Ability Buttons    │
└─────────────────────────────────────────────────────────────┘
```

### HUD Element Specifications

#### Gold Counter (Top-Left)
```
Position: top-left, 16pt from left safe edge, 12pt from top safe edge
Size: 88pt wide × 36pt tall (min)
Background: color.bg.overlay (pill shape, radius.pill)
Border: 1pt color.border.gold
Layout: [coin icon 20pt] [space.xs] [number value type.mono.stat 16pt]
Color: number in color.gold.bright
Update: animates numeric count-up/count-down over 0.3s on change
Vision Test: YES — players spend gold to place guilds; must always know current balance
```

#### Castle HP Bar (Top-Center)
```
Position: top-center, horizontally centered, 12pt from top safe edge
Width: 180pt (iPhone SE: 150pt)
Height: 40pt total container
Background: color.bg.overlay (rounded rect, radius.sm)
Border: 1pt color.border.gold
Layout (vertical stack):
  [TOP] "IRONHOLT KEEP" label (type.label.caption, color.text.secondary) — 14pt
  [BELOW] HP bar (12pt tall, full container width - 12pt padding each side)
  [BELOW, right-aligned] Numeric: "[current] / [max]" (type.mono.stat 14pt, color.text.primary)
Fill color: transitions per HP thresholds (green → amber → crimson)
Low HP: container border pulses crimson at <25%
Boss wave: this bar remains visible; boss HP bar appears additionally (see boss spec)
Vision Test: YES — castle reaching 0 ends the mission; primary loss condition
```

#### Wave Counter (Top-Right)
```
Position: top-right, 16pt from right safe edge, 12pt from top safe edge
Size: 100pt wide × 36pt tall
Background: color.bg.overlay (pill, radius.pill)
Border: 1pt color.border.gold
Label: "WAVE [X] / [Y]" (type.mono.stat 16pt, color.text.primary)
  "WAVE" prefix in color.text.secondary (12pt)
Vision Test: YES — players need to know how many waves remain to plan resource use
```

#### Wave Preview (Below Wave Counter)
```
Position: directly below wave counter, 4pt gap
Appears: 5 seconds before next wave spawns
Auto-hides: when wave begins spawning
Size: variable (up to 5 enemy icons)
Layout: horizontal row of enemy thumbnail icons (see Component 7.7)
Animation: slide-down 8pt + fade-in 0.3s on appear; fade-out 0.2s on dismiss
Vision Test: YES — allows preparation before wave arrives; addresses DC2's trial-and-error criticism
```

#### Ironholt HP Bar (Follows Sprite — SpriteKit)
```
Implementation: SKSpriteNode positioned above Ironholt's sprite in SpriteKit
  (NOT SwiftUI — moves with character)
Width: 60pt
Height: 8pt
Track: color.hp.trough
Fill: same threshold color system as Castle HP bar
Offset: 8pt above top of Ironholt sprite (z-position: above all troops)
Visible: always (FR-004-006)
Stun state: bar replaced by stun timer (radial arc, 5-second countdown)
Vision Test: YES — Ironholt can stun if HP hits 0; players need to manage his position
```

#### Ability Buttons (Bottom-Right)
```
Position: bottom-right corner
Bottom edge: 16pt above safe area bottom
Right edge: 16pt from safe area right edge
Layout: 3 buttons in horizontal row, left-to-right (Ability A | B | C)
Each button: 60pt diameter circle (see Component 7.5)
Inter-button spacing: 12pt
Total footprint: 60 + 12 + 60 + 12 + 60 = 204pt wide
  (at 375pt SE width: this leaves 375 - 204 - 16 = 155pt for pause button — sufficient)

Button order:
  [1] Warden's Strike (left) — always available from level 1
  [2] Rally Cry (center) — locked until Hero Level 3 (shows lock icon)
  [3] Shield Wall (right) — locked until Hero Level 6 (shows lock icon)

Locked button state: icon shows level requirement ("LVL 3"), fully dimmed, not tappable

Cooldown arc: full-circle mask sweeps away clockwise as cooldown expires
Countdown label: centered in button, type.mono.stat (14pt), color.text.primary
  Only shown when cooldown > 0
  "12" → "11" → ... → "0" (disappears at ready)

Vision Test: YES — core active gameplay interaction; ability timing is skill expression
```

#### Pause Button (Bottom-Left)
```
Position: bottom-left
Bottom edge: 16pt above safe area bottom
Left edge: 16pt from safe area left edge
Size: 44 × 44pt (minimum; exactly meets HIG)
Background: color.bg.overlay (circle)
Icon: parallel bars pause symbol, 20pt, color.text.primary
Border: 1pt color.border.gold
Vision Test: YES — only exit to pause menu; essential navigation
```

#### Boss HP Bar (Top, Boss Waves Only)
```
Position: top-left to top-right, below castle HP area, 4pt gap
Width: full safe width
Height: 28pt bar + 16pt label above = 44pt total container
Background: color.bg.overlay
Border: 1pt color.crimson.primary (distinguishes from castle bar)
Label: boss name all-caps (type.label.button 12pt, color.crimson.text) — left-aligned
Bar: color.crimson.primary fill, color.crimson.dim track
Phase indicator: phase name badge on right side ("PHASE 1" / "PHASE 2")
Appears: boss wave begins (slides down 0.4s from top)
Hides: boss defeated (fades out 0.3s)
Vision Test: YES — boss HP is strategic information; knowing when phase change occurs
```

### HUD Overlap Validation

At 375pt width (iPhone SE):
- Gold counter: 88pt, left edge 16pt → occupies x: 16–104pt
- Pause button: 44pt, left edge 16pt, bottom: no horizontal conflict
- Ability buttons: 204pt wide, right edge 16pt → occupies x: 155–359pt
- Wave counter: 100pt, right edge 16pt → occupies x: 259–359pt, y: top (no conflict with abilities at bottom)
- Castle HP: 150pt centered at 187pt → x: 112–262pt, y: top (no conflict)
- Gold counter ends at 104pt, castle starts at 112pt — 8pt gap (acceptable)

No overlaps. SE layout validated.

---

## SCR-007a — Pause Menu

**Purpose:** Pause mid-mission. Access settings, skills, or exit.

**Implementation:** SwiftUI sheet presented over the paused SpriteKit scene. Scene is paused via `scene.isPaused = true`.

**Background:** color.bg.overlay (80% opacity) over full screen, then centered panel.

**Panel:** 320pt wide × 320pt tall, color.bg.elevated, radius.lg, border color.border.gold, corner flourishes.

**Layout:**
```
[PANEL — 320 × 320pt, centered]
│
├── [TOP — 40pt] "PAUSED" (type.heading.section, color.gold.primary, centered)
├── [gap: space.sm]
│
├── PRIMARY BUTTON: "RESUME" (full panel width - 32pt padding each side)
├── [gap: space.sm]
├── SECONDARY BUTTON: "SKILL TREE"
├── [gap: space.sm]
├── SECONDARY BUTTON: "RESTART LEVEL"
├── [gap: space.sm]
├── SECONDARY BUTTON: "SETTINGS"
├── [gap: space.sm]
└── DANGER BUTTON: "ABANDON LEVEL"
```

**Abandon confirmation:** Tapping "Abandon Level" presents an inline confirmation — the button label changes to "TAP AGAIN TO ABANDON" (same width, crimson), second tap confirms. Auto-resets after 3s if not confirmed.

**Restart confirmation:** Same pattern — "TAP AGAIN TO RESTART".

---

## SCR-008 — Progression Hub

**Purpose:** Dual progression management between missions. Read-only Hero tree; Army tree allows purchases.

**Background:** color.bg.primary with stone texture overlay

**Layout (landscape):**
```
[Full screen]
│
├── [TOP BAR — 52pt]
│     ├── [LEFT] Back button (44×44pt)
│     ├── [CENTER] "PROGRESSION HUB" (type.heading.section, color.gold.primary)
│     └── [RIGHT] Tab switcher: ["WARDEN" | "ARMY"] (segmented control, 200pt wide, 36pt tall)
│           Active tab: color.gold.primary fill, color.text.on-gold
│           Inactive: color.interactive.disabled, color.text.secondary
│
└── [CONTENT AREA — remaining height, full width]
      [Tab: WARDEN — Hero Skill Tree]
      │
      ├── [LEFT PANEL — 35% width]
      │     ├── Hero portrait (Ironholt illustrated, 120pt tall)
      │     ├── Level badge: "WARDEN LVL [N]" (type.heading.panel, gold)
      │     ├── XP bar (see Component 7.4 style) with numeric "XP: [current] / [next]"
      │     └── Skill points: "[N] points available" (type.body.primary)
      │           Available points in color.gold.bright if > 0
      │
      └── [RIGHT PANEL — 65% width, scrollable if needed]
            ├── Tree header: "HERO SKILL TREE" (type.body.secondary, color.text.secondary)
            └── Skill tree visualization (12 nodes, 3 branches A/B/C)
                  Branch A (Combat): left column, 4 nodes top-to-bottom
                  Branch B (Command): center column
                  Branch C (Endurance): right column
                  Root connector at top feeds all 3 branches
                  (Node visual spec: Component 7.11)

      [Tab: ARMY — Army Skill Tree]
      │
      ├── [LEFT PANEL — 35% width] (same layout as Warden panel but Army stats)
      │     ├── "Army Level [N]" (type.heading.panel, gold)
      │     ├── Army XP bar
      │     └── "[N] army points available"
      │
      └── [RIGHT PANEL — 65% width]
            └── Army skill tree (16 nodes, 4 branches S/A/B/C)
                  Each branch labeled with guild icon: Sword / Bow / Staff / Crossbow
                  Branches flow left-to-right, each 4-node chain top-to-bottom
                  Purchase button appears in node detail popover (only Army tab, not Hero mid-mission)
```

**Note (mid-mission access via Pause):** Hero tab shows "READ ONLY — Available between missions" banner across node popover purchase buttons. Army tab fully functional — purchases applied immediately on confirm.

---

## SCR-009W — Mission Results: Win

**Purpose:** Victory summary. Reward reveal. Progression feedback.

**Background:** color.bg.primary with dramatic illustrated victory art (Castle Ironholt with torch fires, banner raised). Full-bleed behind content panels.

**Layout:**
```
[Full screen — illustrated background]
│
├── [TOP-CENTER] "VICTORY" (type.display.result, color.gold.bright, centered)
│     Particle burst plays behind text (gold flecks, 0.8s, fades)
│
├── [CENTER — two-column content panel]
│     [LEFT COL — 50%]
│     │  Castle HP remaining:
│     │    Icon (shield) + "CASTLE HP REMAINING"
│     │    Animated count-up number (type.mono.stat.large, color.hp.full)
│     │    Count-up from 0 to [value] over 1.0s
│     │
│     │  Waves completed:
│     │    "Wave [X] / [Y] completed" (type.body.primary)
│     │
│     │  Challenge objectives:
│     │    3 rows (Component 7.12)
│     │    Newly completed this run: brief gold flash on row
│     │
│     └── Army XP earned:
│          "ARMY XP +" [value] (type.body.primary, color.gold.bright)
│          XP bar shows current level progress + fill animation (0.8s, ease out)
│
│     [RIGHT COL — 50%]
│     │  "ARTIFACTS EARNED" label (type.heading.panel)
│     │  [if artifact(s) earned]:
│     │    Card(s) face-down, then flip to reveal (0.8s each, staggered 0.4s apart)
│     │    Common: no extra effect
│     │    Rare: blue glow pulse on reveal
│     │    Epic: purple glow pulse + screen flash brief
│     │
│     └── [if no new artifact]: "No new artifacts this run." (type.body.secondary, centered)
│
└── [BOTTOM — button row]
      ├── [LEFT] SECONDARY: "RETURN TO MAP"
      └── [RIGHT] PRIMARY: "NEXT LEVEL" (disabled if final level of Act I completed)
```

---

## SCR-009L — Mission Results: Lose

**Purpose:** Defeat state. No punishment, just reframe and retry.

**Background:** color.bg.primary with darker illustrated art (castle in shadow, enemy silhouette).

**Layout:**
```
[Full screen — dark illustrated background]
│
├── [TOP-CENTER] "DEFEAT" (type.display.result, color.crimson.text, centered)
│
├── [CENTER — single content panel, 380pt wide × 220pt]
│     Background: color.bg.elevated, border color.crimson.primary (1pt), radius.lg
│     │
│     ├── Castle HP: 0 (Castle HP bar, fully drained, crimson fill shows empty)
│     ├── "Reached Wave [X] of [Y]" (type.body.primary, color.text.primary)
│     ├── [gap: space.md]
│     ├── Encouragement text (type.body.primary, color.text.secondary, italic, centered)
│     │     e.g., "Hold the line, Warden. Ironholt does not fall this day."
│     │     Text varies per level (defined in Levels.json)
│     │
│     └── [gap: space.md]
│
└── [BOTTOM — button row]
      ├── [LEFT] SECONDARY: "RETURN TO MAP"
      └── [RIGHT] PRIMARY: "RETRY"
            (Retry goes to Pre-Mission Loadout, not directly to game scene)
```

**Tone:** No skull imagery, no "YOU DIED" styling. The encouragement text maintains the game's serious-but-noble tone.

---

## SCR-008 (Hero Tab) / SCR-008 (Army Tab) — covered above

---

## SCR-010 — Settings Panel

**Purpose:** Audio, haptics, gameplay display prefs. Accessible from Main Menu and Pause.

**Presented as:** Modal sheet over whatever screen opened it. Not a full-screen navigation push.

**Panel:** 340pt wide × 380pt tall, color.bg.elevated, radius.lg, border color.border.gold, corner flourishes.

**Layout:**
```
[PANEL — 340 × 380pt, centered]
│
├── [TOP] "SETTINGS" (type.heading.section, centered, color.gold.primary)
├── [divider: 1pt color.border.gold, 16pt horizontal margin]
│
├── SECTION: "AUDIO"
│     Music Volume: Slider (Component 7.10) — "Music" label + value readout
│     SFX Volume: Slider — "Sound Effects" label + value readout
│
├── [gap: space.md]
├── SECTION: "GAMEPLAY"
│     Haptics: Toggle — "Haptic Feedback"
│     Resistance Indicators: Toggle — "Show Resistance Icons"
│       Sub-label: "Enemy weakness indicators" (type.label.caption, color.text.secondary)
│     Damage Numbers: Toggle — "Show Damage Numbers"
│
├── [gap: space.lg]
├── [RESET ZONE]
│     DANGER BUTTON: "RESET ALL PROGRESS" (full panel width - 32pt padding)
│     Sub-label: "This permanently deletes all saves." (type.label.caption, color.crimson.text)
│
└── [BOTTOM]
      SECONDARY BUTTON: "DONE" (120pt, centered)
```

**Reset confirmation:** Tapping Reset opens a system-style alert (SwiftUI `.alert`) with title "Reset All Progress?" and body "This cannot be undone. All levels, artifacts, and progression will be lost." — actions: "Cancel" (default) and "Reset" (destructive role).

**Auto-save:** All settings changes take effect immediately (NFR-011-010).

---

## SCR-011 — Credits

**Purpose:** Attribution. Accessible from Main Menu only.

**Layout:**
```
[Full screen — color.bg.primary]
│
├── [TOP] "CREDITS" (type.heading.section, centered, color.gold.primary)
├── [TOP-LEFT] Back button (44×44pt)
│
└── [CENTER] Scrollable credit list
      Scroll content:
        "IRONHOLT CHRONICLES" (type.display.level, centered, gold)
        [gap: space.xl]

        "DESIGN & DEVELOPMENT"
        Ryan [Last Name] (type.body.primary, color.text.primary)

        "ART"
        [Artist Name] (type.body.primary)
        "Art direction: Illustrated, Kingdom Rush aesthetic"

        "ORIGINAL SCORE & SOUND"
        [Composer Name] (type.body.primary)

        [if applicable]
        "LICENSED ASSETS"
        [Asset name, license, URL] per line

        [gap: space.2xl]
        "Built with SpriteKit & SwiftUI"
        "iOS 26+ — Jamdог Software — 2026"

        [gap: space.xl]
        Game version (type.label.caption, color.text.disabled, centered)
```

---

## SCR-012 — Guild Codex

**Purpose:** In-game reference for all guild types, synergies, and artifact catalog. Accessible from Mission Map and Pause Menu.

**Presented as:** Full-screen modal (not navigation push from pause — presented as sheet).

**Layout:**
```
[Full screen modal — color.bg.primary with parchment texture]
│
├── [TOP BAR]
│     ├── "GUILD CODEX" (type.heading.section, color.gold.primary, centered)
│     └── [RIGHT] DONE button (secondary, 80pt)
│
├── [TAB ROW — horizontal, 3 tabs]
│     [GUILDS] [SYNERGIES] [ARTIFACTS]
│     Active: gold underline, type.label.button, color.gold.primary
│     Inactive: type.label.button, color.text.secondary
│
└── [TAB CONTENT — full remaining height]

      [GUILDS TAB]
        4 guild cards in 2×2 grid (or horizontal scroll on SE)
        Each guild card (160 × 200pt):
          Guild House illustration (top 60%)
          Guild name (type.heading.panel)
          Tier table: Tier | HP | DMG | Cost (type.body.secondary rows)
          Attack type chip (colored per type: Physical/Pierce/Magic)

      [SYNERGIES TAB]
        Scrollable list of all 9 synergy combinations
        Each row (64pt tall):
          [LEFT] Two guild icons connected by chain link
          [CENTER] Synergy name (type.body.primary) + effect (type.body.secondary, 2 lines)
          [RIGHT] "Discovered" badge (gold checkmark) or locked (if never triggered)
        Discovery note at bottom: "Synergies are discovered by placing adjacent guilds."

      [ARTIFACTS TAB]
        3-column grid of artifact cards (Component 7.6)
        Filter chips above: [ALL] [COMMON] [RARE] [EPIC]
        Locked artifacts (not yet earned): dark overlay with "?" art
        Earned artifacts: full art, tappable for name/description/flavor popover
        Collected count: "17 / 34 Collected" (type.body.secondary, top right)
```
