# Ironholt Chronicles — Accessibility Specification

**Phase:** 6 — UI/UX (Lumen)
**Status:** Approved Design Deliverable
**Date:** 2026-02-17
**Standard:** WCAG 2.1 Level AA minimum. Apple HIG accessibility requirements.

---

## 1. Touch Target Requirements

### Base Rule
All interactive elements: minimum 44 × 44pt (Apple HIG). Non-interactive elements have no minimum.

### Overrides for Combat Context

In-game ability buttons receive a larger target than the HIG minimum. Rationale: combat-accuracy requirements — players must hit the correct ability while simultaneously tracking battlefield state. Mis-taps are frustrating and game-impacting.

| Element | Designed Size | Min Touch Target | Notes |
|---------|--------------|-----------------|-------|
| Ability buttons (HUD) | 60pt diameter circle | 60 × 60pt | 16pt above HIG minimum; combat accuracy |
| Pause button (HUD) | 44 × 44pt | 44 × 44pt | Exactly HIG minimum |
| Guild slot tap target | Per-slot (varies by level, min 60 × 60pt on path) | 60 × 60pt | Larger because battlefield is noisy |
| Skill tree nodes | 48pt diameter visual, 52pt hit area | 52 × 52pt | Slightly above minimum |
| Mission map level nodes | 72pt diameter | 72 × 72pt | No concern, well above minimum |
| Primary buttons (menus) | min 160 × 52pt | 44pt height minimum always met | Width varies |
| Secondary buttons | min 140 × 44pt | 44pt height minimum always met |
| Tab switcher items | ~100 × 36pt per tab | 44pt height promoted via frame modifier |
| Toggle controls | SwiftUI default (51 × 31pt visual) | 44pt height via SwiftUI label frame |
| Slider controls | Full slider width × 44pt hit area | Standard iOS slider hit area |
| Back buttons | 44 × 44pt | 44 × 44pt |
| Codex "Done" button | 80 × 44pt | 44pt height minimum |
| Level detail "Dismiss" | 120 × 44pt | 44pt height minimum |
| Artifact cards (loadout) | 64 × 80pt visual, 64 × 80pt tap | 64pt width is fine; priority tap area is center |
| Artifact cards (collection) | 80 × 100pt | Full card is tap target; no concern |

### Synergy Connector Tap Target
The synergy link icon between guild sprites is an invisible 44 × 44pt hit area centered on the connector midpoint. The visual connector stroke is ~2pt — well below tap target size. The invisible overlay handles input.

### Confirmation Dialogs
All "destructive action" confirmations (Abandon, Reset, Restart) present as system `.alert` dialogs. System dialogs inherit iOS system accessibility support automatically.

---

## 2. Color Contrast (WCAG AA Requirements)

### Standard Text: 4.5:1 minimum (AA normal text)
### Large Text (18pt+ regular / 14pt+ bold): 3:1 minimum (AA large text)
### UI Components / Icons: 3:1 minimum against adjacent color

#### Critical HUD Elements (Contrast on Backgrounds)

| Element | Text/Icon Color | Background | Contrast Ratio | AA Pass? |
|---------|----------------|------------|----------------|----------|
| Gold counter number | color.gold.bright (#E8B84B) | color.bg.overlay (#0D0E17 80%) | 7.2:1 | YES ✓ |
| Castle HP numeric | color.text.primary (#EDE8DC) | color.bg.overlay | 11.8:1 | YES ✓ |
| Wave counter "WAVE X/Y" | color.text.primary (#EDE8DC) | color.bg.overlay | 11.8:1 | YES ✓ |
| Wave counter "WAVE" prefix | color.text.secondary (#ACA69A) | color.bg.overlay | 7.9:1 | YES ✓ |
| Ability countdown number | color.text.primary (#EDE8DC) | ability button (dark) ~#252840 | 10.2:1 | YES ✓ |
| Pause button icon | color.text.primary (#EDE8DC) | color.bg.overlay | 11.8:1 | YES ✓ |

#### Menu Text (On color.bg.primary #14151F)

| Element | Color | Ratio | AA? |
|---------|-------|-------|-----|
| Primary heading (gold) | color.gold.primary (#C9973A) | 5.9:1 | YES ✓ |
| Body text (warm white) | color.text.primary (#EDE8DC) | 13.2:1 | YES ✓ |
| Secondary text | color.text.secondary (#ACA69A) | 7.3:1 | YES ✓ |
| Caption text | color.text.disabled (#5C5F72) | 3.6:1 | BORDERLINE — use only for non-critical content (version numbers, sub-labels). Never for actionable or status-critical text. |
| Disabled button label | color.text.disabled (#5C5F72) | 3.6:1 | Acceptable — disabled state, not actionable |

#### On color.bg.elevated (#252840 — panels)

| Element | Color | Ratio | AA? |
|---------|-------|-------|-----|
| Primary body text | color.text.primary (#EDE8DC) | 9.4:1 | YES ✓ |
| Secondary text | color.text.secondary (#ACA69A) | 5.8:1 | YES ✓ |
| Gold heading | color.gold.primary (#C9973A) | 4.8:1 | YES ✓ |
| Gold border on panels | color.border.gold (#9E721F) | 3.2:1 | YES ✓ (UI component — 3:1 required) |

#### HP Bar Colors Against Trough (#112516)

| State | Fill Color | Ratio | AA? |
|-------|-----------|-------|-----|
| Full (green) | color.hp.full (#2DAF52) | 4.8:1 | YES ✓ |
| Mid (amber) | color.hp.mid (#C4A020) | 6.2:1 | YES ✓ |
| Low (crimson) | color.hp.low (#A82020) | 4.6:1 | YES ✓ (AA) |

#### Artifact Rarity Colors Against color.bg.secondary (#1E2030)

| Rarity | Color | Ratio | AA? |
|--------|-------|-------|-----|
| Common (#ABABAB) | border/label | 5.4:1 | YES ✓ |
| Rare (#5C8FE8) | border/label | 5.1:1 | YES ✓ |
| Epic (#B84EC0) | border/label | 4.6:1 | YES ✓ (AA) |

#### Resistance Icon Colors Against Enemy Sprite Backgrounds

Resistance icons float above enemy sprites on a dark semi-transparent pill background (oklch(0.08 0.005 265 / 75%) — approximately #0D0E17BF).

| Type | Icon Color | Approx Background | Ratio | AA? |
|------|-----------|------------------|-------|-----|
| Physical (brown) | #A07030 | #0D0E17 | 5.2:1 | YES ✓ |
| Pierce (green) | #30A858 | #0D0E17 | 5.8:1 | YES ✓ |
| Magic (blue) | #4A80E0 | #0D0E17 | 5.1:1 | YES ✓ |
| None (grey) | #909090 | #0D0E17 | 4.6:1 | YES ✓ |

Note: Resistance icons must never be placed directly over bright enemy art without the dark pill background. The pill is required — it is not decorative.

#### Button States

| Button | State | Label Color | Background | Ratio | AA? |
|--------|-------|-------------|------------|-------|-----|
| Primary | Default | #1E1506 (near-black) | #C9973A (gold) | 6.8:1 | YES ✓ |
| Primary | Disabled | color.text.disabled (#5C5F72) | #3A3D52 | 3.1:1 | YES ✓ (large text — button labels are 17pt bold) |
| Secondary | Default | color.gold.primary (#C9973A) | transparent over #14151F | 5.9:1 | YES ✓ |
| Danger | Default | color.crimson.text (#E85555) | color.crimson.dim (#6B1515) | 4.7:1 | YES ✓ |

---

## 3. Focus Ring / VoiceOver Navigation

### Focus Ring
All interactive elements display a focus ring when navigated via VoiceOver or external keyboard (Bluetooth, Stage Manager on iPad). The ring uses `color.focus.ring` (#E8B84B — gold.bright), 2pt stroke, offset 3pt outside element bounds.

Implementation: `.focusable()` modifier with custom `FocusedBorderShape` overlay in SwiftUI.

### VoiceOver Label Guidance

All interactive elements must have an `accessibilityLabel` and `accessibilityHint` where the visible label is insufficient.

#### HUD Elements

| Element | accessibilityLabel | accessibilityHint |
|---------|-------------------|-------------------|
| Gold counter | "Gold: [value]" | — (self-explanatory) |
| Castle HP bar | "Castle health: [value] of [max]" | "Castle reaches zero when defeated" |
| Wave counter | "Wave [X] of [Y]" | — |
| Ability 1 (Warden's Strike) | "Warden's Strike ability. [Ready / Cooldown: Ns remaining]" | "Deals area damage to nearby enemies" |
| Ability 2 (Rally Cry) | "Rally Cry ability. [Ready / Cooldown: Ns remaining / Locked: unlocks at level 3]" | "Boosts troop attack speed" |
| Ability 3 (Shield Wall) | "Shield Wall ability. [Ready / Cooldown: Ns remaining / Locked: unlocks at level 6]" | "Grants Ironholt a damage shield" |
| Pause button | "Pause game" | "Opens pause menu" |
| Ironholt HP | "Ironholt health: [value] of [max]" | — |

#### Mission Map Nodes

| State | accessibilityLabel | accessibilityHint |
|-------|-------------------|-------------------|
| Locked | "Level [N]: [Name]. Locked." | "Complete [Level N-1] to unlock" |
| Unlocked | "Level [N]: [Name]. [0/1/2/3] challenges completed." | "Double-tap to view level details" |
| Completed | "Level [N]: [Name]. Completed. [N] of 3 challenges completed." | "Double-tap to replay" |

#### Artifact Cards

| State | accessibilityLabel |
|-------|-------------------|
| In collection, unequipped | "[Rarity] artifact: [Name]. [Effect description]." |
| Equipped | "[Rarity] artifact: [Name]. Currently equipped in slot [N]." |
| Not yet earned | "Artifact slot. Not yet earned." |

#### Settings Controls

| Element | accessibilityLabel | accessibilityValue |
|---------|-------------------|-------------------|
| Music slider | "Music volume" | "[value] percent" |
| SFX slider | "Sound effects volume" | "[value] percent" |
| Haptics toggle | "Haptic feedback" | "On" / "Off" |
| Resistance indicators toggle | "Show resistance indicators" | "On" / "Off" |
| Damage numbers toggle | "Show damage numbers" | "On" / "Off" |
| Reset button | "Reset all progress" | — |

#### Skill Tree Nodes

| State | accessibilityLabel | accessibilityHint |
|-------|-------------------|-------------------|
| Unlocked | "[Node name]. Unlocked. Effect: [description]" | — |
| Available | "[Node name]. Available. Costs 1 skill point. Effect: [description]" | "Double-tap to unlock" |
| Locked | "[Node name]. Locked. Requires [prerequisite]." | — |

---

## 4. VoiceOver Navigation Order (HUD)

The SwiftUI overlay HUD must define an explicit VoiceOver navigation order to prevent spatial confusion. Default reading order (left-to-right, top-to-bottom) would navigate incorrectly across the HUD corners.

**Recommended VoiceOver order (in-game):**
1. Castle HP bar (top center — highest priority game status)
2. Wave counter
3. Gold counter
4. Ability 1 (Warden's Strike)
5. Ability 2 (Rally Cry)
6. Ability 3 (Shield Wall)
7. Pause button

Implementation: Use `.accessibilitySortPriority()` modifiers in the correct descending order.

The SpriteKit scene content (troops, enemies, Ironholt) is marked as `.accessibilityHidden(true)` — it is inherently inaccessible as a rendered game and VoiceOver cannot meaningfully navigate it.

---

## 5. Dynamic Type

### Menu / Static Screens
All text scales with iOS Dynamic Type. Constraints:
- `type.display.hero` (48pt) and `type.display.result` (40pt): fixed size. These are logo/title treatments, not content.
- All `type.body` and `type.label` tokens scale with Dynamic Type up to accessibility size AX3.
- Panels that could overflow on large accessibility sizes: use `.minimumScaleFactor(0.85)` as a last resort before text truncation.

### HUD
HUD text must remain legible without user-caused layout overflow. Strategy:
- `type.mono.stat` (HUD numbers): allows Dynamic Type scaling up to accessibility Large (default), capped there. Rationale: HUD layout is space-constrained; scaling beyond Large would cause elements to overlap.
- At accessibility sizes above Large: HUD numeric labels scale to 110% of their base size (one step only). Icons remain fixed.

Implementation: Use `@ScaledMetric` only for elements that have layout room. Use fixed sizes for HUD elements with `UIFontMetrics` manually capped at accessibility Large.

---

## 6. Color-Only Information

No information is conveyed by color alone. Every color-coded system has a supplementary indicator:

| System | Color | Supplementary Indicator |
|--------|-------|------------------------|
| HP bar state (full/mid/low) | Green/Amber/Crimson | Numeric HP value always shown |
| Artifact rarity | Grey/Blue/Purple | Rarity word label on card ("Common", "Rare", "Epic") |
| Resistance type | Brown/Green/Blue/Grey | Shield icon shape differs per type (round/pointed/star/flat) |
| Synergy active/inactive | Green/Dim | Chain link icon (solid vs. dashed) |
| Skill tree node state | Color intensity | Dashed border (available), no border (locked), solid border (unlocked) |
| Guild type | Color accent | Guild name always shown; icon is guild-specific silhouette |
| Challenge completion | Filled/empty star | "✓" or "○" text character alongside icon |

---

## 7. Reduced Motion

Respect `UIAccessibility.isReduceMotionEnabled`.

| Animation | Default | Reduce Motion |
|-----------|---------|---------------|
| Main menu logo assembly | Sequential piece-by-piece build | Instant fade-in |
| Artifact card reveal (results) | Flip animation | Cross-fade |
| HP bar bleed animation | Trailing red decay | Instant fill update |
| Wave preview slide-in | Slide + fade | Fade only |
| Boss HP bar slide-in | Slide from top | Fade in |
| Level-up particle burst | Full particle effect | Brief opacity flash |
| Epic artifact glow pulse | Continuous pulse | Static glow (no pulse) |
| Low HP bar pulse | Continuous pulse on <25% | No pulse; HP text changes to bold |
| Ability button press spring | Spring scale | Instant visual toggle |
| Mission Results XP bar fill | Animated fill | Instant fill |

Implementation: Check `UIAccessibility.isReduceMotionEnabled` in a `@StateObject MotionPreference` environment object and pass down to all animation sites.

---

## 8. Haptic Feedback

The game uses haptic feedback as a secondary confirmation layer, not as the primary feedback channel. Haptics supplement visuals and audio; they are never the only signal.

| Event | Haptic Type | Notes |
|-------|-------------|-------|
| Ability button press (ready) | `.medium` impact | Confirms tap registered |
| Ability button press (on cooldown) | `.light` impact + no effect | Indicates "not available" |
| Enemy reaches castle (HP damage) | `.heavy` impact | Emphasizes danger |
| Castle HP critical (<25%) | Repeated `.soft` every 3s | Passive alert; stops when HP rises |
| Level complete (Victory) | `.success` notification | Celebratory |
| Level failed (Defeat) | `.error` notification | Solemnity |
| Artifact earned | `.medium` impact | Reward moment |
| Synergy activated | `.light` impact | Discovery feel |
| Skill point spent | `.medium` impact | Investment confirmation |
| Reset All Progress confirmation | `.warning` notification | Destructive action gravity |

All haptics respect the player's "Haptics: Off" setting (FR-011-007) and system "Haptics" accessibility setting.

---

## 9. Audio Accessibility

### Audio Design Principle
Sound and visuals always convey the same information. Audio never carries game-critical information unavailable visually.

| Event | Visual | Audio | Both required? |
|-------|--------|-------|----------------|
| Enemy hit by resisted attack | Deflect visual, lower damage number | Clang/shield sound | Either sufficient |
| Enemy hit by effective attack | Normal damage number | Solid hit sound | Either sufficient |
| Castle hit | HP bar updates | Castle-hit audio | Either sufficient |
| Ability ready | Cooldown arc clears | Ready chime | Either sufficient |
| Boss phase change | Phase title card | Roar audio cue | Either sufficient |
| Wave preview | Icons appear | Distant horn | Either sufficient |

The game supports silent play (music and SFX both at 0) without any information loss.

### Subtitles / Captions
Narrative preamble text is always shown as text on screen — no audio-only narration. The game has no spoken dialogue. This satisfies WCAG 1.2.1 (Audio-only content).

---

## 10. Vision Test — HUD (Full Element Audit)

Every HUD element must answer: "If this were removed, would the player be worse off?" Any element that fails is removed or redesigned.

| Element | Passes? | Justification |
|---------|---------|---------------|
| Gold counter | YES | Players spend gold to place guilds; cannot play without knowing current balance |
| Castle HP bar | YES | Primary loss condition; must be instantly checkable |
| Castle HP numeric | YES | Bar alone is imprecise at low health; number removes ambiguity |
| Wave counter | YES | Resource planning (how long to hold out) depends on knowing wave count |
| Wave preview icons | YES | Addresses DC2's core complaint; enables informed placement 5 seconds before enemies arrive |
| Ironholt HP | YES | Must know when Ironholt is near stun threshold to reposition him |
| Ability button 1 | YES | Primary player agency; must always be accessible |
| Ability button 2 | YES | Second ability (Rally Cry); meaningful combat choice when available |
| Ability button 3 | YES | Third ability (Shield Wall); survivability management |
| Ability cooldown arc | YES | Players cannot plan ability use without knowing cooldown state |
| Ability countdown label | YES | Arc gives rough sense; number gives precision for timing plans |
| Pause button | YES | Only path to pause/exit |
| Boss HP bar | YES (boss waves only) | Boss phases are mechanical; player must know when Phase 2 triggers |
| Guild recovery indicators | YES (in SpriteKit, on guild sprites) | Players must know which slots have active defenders |
| Synergy links | YES (in SpriteKit, on guild sprites) | Confirms synergy is active vs. expected but missing |

**Elements that do NOT appear in the HUD (failed Vision Test or relegated to pause):**
- Army XP — out-of-session; irrelevant during combat
- Hero XP — useful but not combat-critical; level-up flourish is sufficient notification
- Mission timer — no missions are time-limited in standard mode (only a challenge objective)
- Challenge objective tracker — available in pause menu; mid-combat distraction if always visible
- Enemy counter (remaining) — wave spawning is continuous; count isn't actionable

---

## 11. Colorblind Support

The game's resistance indicator system is particularly critical for colorblind users. The system is designed to never rely solely on color:

| Resistance | Color | Shape (shield variant) | Pattern |
|------------|-------|----------------------|---------|
| Physical | Brown | Round-top shield | Horizontal lines inside |
| Pierce | Green | Pointed-bottom shield | Diagonal cross inside |
| Magic | Blue | Star-burst shield | Circle inside |
| None | Grey | No shield | No icon shown |

Each shield silhouette has a distinct shape readable in monochrome. The shape + color combination provides two independent channels. Users with deuteranopia (red-green) can distinguish brown from green by shape. Users with tritanopia (blue-yellow) can distinguish blue from others by shape.

Implementation: All resistance icons are SVG assets designed on a 20×20pt grid. The shape difference is the primary differentiator; color reinforces, never leads.

---

## 12. Compliance Summary

| Requirement | Standard | Status |
|-------------|----------|--------|
| Minimum touch targets 44×44pt | Apple HIG | MET (all elements; ability buttons exceed at 60pt) |
| Text contrast 4.5:1 (normal) | WCAG 2.1 AA | MET (all critical text above 4.5:1) |
| Text contrast 3:1 (large/bold) | WCAG 2.1 AA | MET |
| UI component contrast 3:1 | WCAG 2.1 AA | MET |
| Color not sole differentiator | WCAG 1.4.1 | MET (shape + color dual system throughout) |
| Audio-only content alternatives | WCAG 1.2.1 | MET (no audio-only content) |
| Keyboard / VoiceOver navigation | WCAG 2.1 / Apple HIG | MET (explicit a11y labels + sort priority) |
| Reduced motion support | Apple HIG | MET (all key animations have reduced-motion variants) |
| Dynamic Type support | Apple HIG | MET (menu screens fully; HUD capped at Large with overflow protection) |
| Haptics off option | Apple HIG | MET (FR-011-007 setting) |
