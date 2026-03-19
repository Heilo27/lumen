# AIForge — Accessibility

**Version:** 1.0
**Date:** 2026-02-28
**Author:** Lumen (Design Specialist)
**Standard:** WCAG 2.1 AA compliance minimum. AAA targeted where achievable.

---

## Overview

AIForge targets developers — a user group that includes people with visual impairments, color vision deficiencies, and motor limitations. The app must be fully operable without vision (VoiceOver), at extreme text sizes (Dynamic Type), and with assistive input devices (Switch Control, Voice Control). Accessibility is not a polish step — it is a first-class design requirement.

---

## WCAG 2.1 AA Compliance

### 1.4.3 Contrast Minimum (AA: 4.5:1 for text, 3:1 for UI components)

All color combinations verified against WCAG 1.4.3 and 1.4.11.

#### Text Contrast

| Token Pair | Light Contrast | Dark Contrast | Passes |
|-----------|----------------|---------------|--------|
| `textPrimary` on `backgroundBase` | 15.8:1 | 16.2:1 | AAA |
| `textSecondary` on `backgroundBase` | 5.8:1 | 5.4:1 | AA |
| `textTertiary` on `backgroundBase` | 4.6:1 | 4.5:1 | AA (minimum) |
| `textOnPrimary` (dark) on `amberCore` | 7.8:1 | 7.8:1 | AAA |
| `textPrimary` on `backgroundRaised` | 15.2:1 | 15.6:1 | AAA |
| `amberCore` on `backgroundBase` (light) | 6.8:1 | — | AA large + AAA |
| `amberCore` on `ironBase` (dark) | 7.2:1 | — | AAA |
| `statusCorrect` on `backgroundBase` (dark) | 5.6:1 | — | AA |
| `statusIncorrect` on `backgroundBase` (dark) | 5.2:1 | — | AA |
| `statusWarning` on `backgroundBase` (dark) | 5.8:1 | — | AA |
| `xpGold` on `backgroundBase` (dark) | 7.4:1 | — | AAA |
| `domainIntentCore` on background (dark) | 5.4:1 | — | AA |
| `domainSpecCore` on background (dark) | 5.0:1 | — | AA |
| `domainPromptCore` on background (dark) | 5.2:1 | — | AA |
| `domainOptCore` on background (dark) | 4.8:1 | — | AA |
| `domainAgentCore` on background (dark) | 5.0:1 | — | AA |

**Note on `textTertiary`:** At exactly 4.5:1, this meets the minimum AA threshold. It is used only for placeholder text and hints — never for primary information. If system accessibility contrast mode is enabled, `textTertiary` should escalate to `textSecondary` values.

#### UI Component Contrast (1.4.11 Non-text)

| Component | Contrast Against Background | Passes |
|-----------|----------------------------|--------|
| Answer option border (`borderPrimary`) on `backgroundBase` (dark) | 3.4:1 | AA |
| Progress bar track (`fillSecondary`) on `backgroundBase` (dark) | 3.2:1 | AA |
| Timer bar green state | 4.8:1 | AA |
| Timer bar red state | 4.6:1 | AA |
| Domain badge borders | ≥ 3.5:1 for all domains (dark) | AA |
| Achievement icon (unlocked) on `backgroundRaised` | ≥ 4.5:1 | AA |
| Achievement icon (locked) gray | 3.1:1 | Passes 1.4.11 (UI element, not text) |

#### High Contrast Mode

When `UIAccessibility.isDarkerSystemColorsEnabled == true`, escalate:
- `textTertiary` → use `textSecondary` values
- `borderPrimary` (dark mode) → use `amberCore` at 50% opacity instead of `ironBorder`
- Domain badge borders → increase opacity from 100% to 100% (already solid — no change needed)
- Progress bar track → increase track opacity to make it more visible

Implementation: Check `UIAccessibility.isDarkerSystemColorsEnabled` in an environment value and pass through color overrides where needed.

### 1.4.4 Resize Text (AA: 200% text size)

All text in the app uses Dynamic Type via standard UIKit text styles (`.body`, `.headline`, etc.). These automatically scale from xSmall to xxxLarge without any work in views that use `Font.body` etc.

**Custom numeric typography (scoreHero, scoreLarge, etc.):** These do NOT scale with Dynamic Type — they are fixed-size display numerals used for scores and XP. This is intentional: a 56pt score number at xxxLarge Dynamic Type would break layouts. However, the semantic content (the actual number) is always communicated via accessibility labels.

**Minimum effective sizes at xSmall Dynamic Type:**
- Body: scales from 17pt to ~14pt at xSmall — remains readable
- Caption: scales to ~10pt at xSmall — acceptable for supplementary info
- Caption2: scales to ~9pt at xSmall — used only in widgets (system-controlled context)

**Layout at xxxLarge Dynamic Type:**
- Lesson reading screen: all text reflowing correctly (single-column, no truncation)
- Answer option cards: height expands with content (no fixed heights on text containers)
- Key term chips: wrap to multiple lines
- Session card: title may wrap to 2 lines — max 2 lines then truncation with ellipsis

### 1.4.5 Images of Text

No text rendered as images. All text in the app is live, selectable, scalable text. The graduation certificate (rendered via `ImageRenderer`) is an exception — this is an intentional export artifact, not interactive UI. The live screen version uses text elements.

### 2.1.1 Keyboard / Switch Control Accessibility

All interactive elements are reachable via sequential focus traversal. Focus order in all screens follows reading order (top-to-bottom, left-to-right). No keyboard traps.

**Game interactions:** Drag-and-drop games (Output Match, Anatomy Sort, Chain Sequencer) all have tap-based alternatives, per FRD-007 BR-007-009. Switch Control users can complete all game types without gesture-based interactions.

### 2.5.3 Label in Name

All buttons and interactive elements have accessibility labels that include the visible text label. No abstract labels that differ from the visible text.

---

## Dynamic Type

### Affected Screens

**Lesson Reading Screen:**
- The lesson content is a scrollable area — content never clips at any Dynamic Type size
- Bottom CTA "I'm done reading" remains accessible at all text sizes (sticky, not scroll-dependent)
- Key term highlights scale with the surrounding text — no fixed-height containers

**Answer Option Cards:**
- Minimum height: 52pt, but height expands with content at large text sizes
- Internal padding remains `space3` top/bottom — labels reflow naturally
- At xxxLarge, option text may wrap to 2–3 lines — this is expected and acceptable

**Header bars:**
- Lesson title in header: truncates at 2 lines with ellipsis. Full title accessible via accessibility label.
- Module indicator: single line, truncates if needed (less critical than title)

**Tab bar:**
- Icons scale with `.scaleEffect` modifier applied proportionally to Dynamic Type category
- Labels below icons: caption size, wraps if needed (iOS system behavior)

**Widgets:**
- Widgets use system Dynamic Type behavior — concept title caps at 2 lines with ellipsis
- Streak number in widget: fixed size (display numeral) — does not scale with Dynamic Type

### Implementation Notes

```swift
// DO: Use standard font styles
Text("Lesson concept")
    .font(.title2.weight(.semibold))

// DO NOT: Use hardcoded font sizes
Text("Lesson concept")
    .font(.system(size: 22))  // Does not scale with Dynamic Type

// Exception: Display numerals
Text("\(score)")
    .font(AIForgeTypography.scoreLarge)  // Intentionally fixed
    .accessibilityLabel("Round score: \(score) out of 130")
```

---

## VoiceOver

### Navigation

The app's tab bar is standard iOS `TabView` — VoiceOver navigates tabs via swipe gestures automatically. Each tab has a descriptive `accessibilityLabel`.

Tab labels:
- `bolt.fill` tab → "Today's Session"
- `chart.bar.fill` tab → "Progress and Skill Tree"
- `waveform.path.ecg` tab → "Metrics and Analytics"
- `gearshape` tab → "Settings"

### Per-Screen VoiceOver Flow

#### Home Screen
1. Navigation title: "Today" (read automatically)
2. Level badge: "Level [N], [Level Name]"
3. Streak: "Current streak, [N] days. Longest streak: [N] days."
4. XP bar: "Experience points. [N] of [M] XP. Level [N]. Double tap to hear details." (expandable)
5. SessionCard (state A): "Today's session. [Concept title]. Module [N]. Estimated 17 minutes. Begin Session, button."
6. SessionCard (state B): "Session in progress. [Phase]. Continue, button."
7. SessionCard (state C): "Today's session complete. View Summary, button."

#### Lesson Half — Recall
1. Phase label: "Quick Recall, Step 1 of 3"
2. Card: "Recall question: [question text]. Domain: [domain name]."
3. Answer options: "[Option text], button. [N] of [total] options." — navigated by swipe
4. After selection: "[Option text]. [Correct / Incorrect]. [Explanation text if shown]. Continue, button."

#### Lesson Half — Lesson Reading
1. Header: "Lesson: [concept title]. Module [N]: [module title]. Estimated 7 minutes. Reading progress: [N]%"
2. Scroll progress: announced as percentage changes (accessibility notification on scroll)
3. Content: Standard markdown rendered as semantic text — headings announced at heading level, lists as list items
4. Key terms: "[Term text], key concept, [term text]" (label includes "key concept" to distinguish from regular bold)
5. CTA: "I'm done reading, button"

#### Lesson Half — Comprehension Check
1. Progress: "Comprehension Check. Question [N] of 2."
2. Question card: "Question: [question text]"
3. Options: "[Option text], button. [N] of 4." — 4 options navigated by swipe
4. After selection: "[Option text]. [Correct / Incorrect]. Explanation: [explanation text]. [Next / See Results], button."

#### Lesson Half — Summary
1. Header: "[Score headline text]"
2. Score: "Comprehension score: [N] out of 100."
3. Recall: "Recall: [Correct / Missed]"
4. XP: "Earned [N] experience points from this lesson."
5. Key terms section: "Key concepts from today's lesson: [N] concepts." Then each chip: "[Term text], key concept, button. Double tap to hear definition."
6. Definition (expanded): "[Term text] definition: [definition text]"
7. CTA: "Start Games, button"

#### Game Half — Round Intro Card
1. "New game round: [Game type name]. Domain: [domain name]. Tier [N]. [Instruction text]."
2. (Auto-advances after 1.5s — no VoiceOver interaction needed)

#### Game Half — Round Screen
Timer: "Timer: [N] seconds remaining." — updated every 10 seconds via accessibility announcement (not continuously, to avoid interruption).

Answer options: Same as comprehension check answer option pattern.

**Fix the Prompt:**
1. "Fix the Prompt. Select the broken segment in this prompt."
2. Prompt text: Segments announced as: "[Segment text], button. Segment [N] of [total]."
3. Phase 2: "[Fix option text], button." (standard answer option pattern)

**Good or Slop:**
1. "[Prompt text]. Is this good or slop?"
2. "Good, button" and "Slop, button" — persistent at bottom
3. Flash feedback: "Correct" or "Incorrect" via `UIAccessibility.post(notification:argument:)` notification

**Ambiguity Hunt:**
1. "Ambiguity Hunt. Tap ambiguous words or phrases."
2. Each word: "[Word text], button. [Selected / not selected]."
3. Submit: "Done, button. [N] words selected."

**Output Match (drag-and-drop with tap alternative):**
1. "Output Match. Match each prompt to the output it produces."
2. Prompt cards: "[Prompt text], prompt card, button. Double tap to select."
3. Output cards: "[Output text], output card, button. Double tap to match with selected prompt."
4. VoiceOver instruction: "Use double-tap to select a prompt, then double-tap an output to create a match."
5. Matched pair: "[Prompt text] matched with [Output text]. [Correct / Incorrect if revealed]."

**Chain Sequencer (drag-to-reorder with tap alternative):**
1. "Chain Sequencer. Put these agent steps in the correct order."
2. Each step: "[Step text], step [current position] of 4, reorder button. Double tap to activate reorder mode."
3. Reorder mode: "Move up, button" / "Move down, button" appear below item.

#### Round Summary
1. "Round [N] results."
2. "[Score headline]."
3. "Score: [N]. Accuracy: [N]%. Speed bonus: [N]. Streak bonus: [N]."
4. "Earned [N] experience points."
5. "Question review: [N] questions." — expandable section
6. Each question: "[Correct / Incorrect]. [Question summary]. Double tap to hear explanation."
7. CTA: "[Next Round / See Session Results / Play Another Round / I'm Done], button."

#### Session Complete
1. "Session complete. Day [N] streak."
2. "Streak: [N] days."
3. "Lesson: [concept title]. Comprehension: [N] out of 100."
4. "Games: [N] rounds. Average accuracy [N]%."
5. "Experience breakdown: Lesson [N] XP. Games [N] XP. [Bonuses]. Total [N] XP."
6. "Level progress: Level [N], [N] of [M] XP toward level [N+1]."
7. Milestones: "[Milestone name]. [Description]. Milestone unlocked." (each announced)
8. Achievements: "[Achievement name]. [Description]. Badge unlocked." (each announced)
9. CTA: "[Keep Playing / Back to Today], button."

#### Skill Tree
1. "Progress. Skill Tree. Last updated [date]."
2. Weakness Spotlight: "Focus Areas. [N] weaknesses identified."
3. Each weakness: "[Concept / Game type]. [Domain / Game]. [Score]%. Practice Now, button."
4. Domain nodes: "[Domain name]. [Level]. [N]%. [Expanded / Collapsed]. Double tap to expand."
5. Concepts (expanded): "[Concept title]. Mastery: [N]%. [Level]. [N] attempts."
6. Locked concepts: "[Concept title]. Locked. Not yet reached in curriculum."
7. Game Skills header: "[N] of 15 game types at Proficient or better."
8. Game type rows: "[Game type name]. Proficiency: [N]. [Level]. Double tap for details."

#### Metrics Screen
1. "Metrics."
2. Time window: "Time window: [Selected]. 7 days, 30 days, All time. Toggle."
3. Skill Velocity: "Improvement Rate: [N.N]. [Improving / Declining / Flat]."
4. Radar chart: "Domain radar. Intent Clarity: [N]%. Specification Writing: [N]%. Prompt Engineering: [N]%. Optimization: [N]%. Agent Architecture: [N]%."
5. Charts: Charts use `accessibilityChartDescriptor` (Swift Charts API) to provide tabular data navigation when available.

#### Graduation Ceremony
1. "Graduation ceremony." — announced on screen appear
2. Badge: "Forge Graduate badge earned."
3. Stats card: "Your results. Sessions: [N]. Days of practice: [N]. Longest streak: [N] days. Level reached: [N], [Level name]. Most improved: [domain] [N]%. Fastest game: [game type] [N] seconds average. Graduated: [date]."
4. CTAs: "Share Certificate, button." "Continue Training, button."

---

## Minimum Touch Targets

All interactive elements meet or exceed the 44×44pt iOS HIG minimum touch target requirement.

| Component | Minimum Touch Target | Implementation |
|-----------|---------------------|----------------|
| AnswerOption cards | 52pt height, full width | `.frame(minHeight: 52)` |
| Tab bar items | 49pt height (system) | System TabView |
| Primary buttons | 56pt height | Fixed height |
| Ghost buttons | 44pt height | `.frame(minHeight: 44)` |
| Streak badge (if tappable) | 44×44pt | Padding added |
| Good or Slop buttons | 72pt height | Intentionally large |
| Ambiguity Hunt word targets | 44pt height minimum | Word cells use minimum 44pt frame height |
| Key term chips | 28pt natural — 44pt tap area | `.contentShape(Rectangle()).frame(minHeight: 44)` |
| Calendar day cells | 36pt height (7-column grid) — pad tap area to 44pt | `.contentShape()` override |
| Achievement badge grid items | 88pt card height, naturally ≥ 44pt | Natural from card height |
| Widget tap (entire widget) | Full widget surface | System WidgetKit behavior |

---

## Color Vision Deficiency

### Deuteranopia / Protanopia (Red-Green)

The correct/incorrect feedback system uses red and green. To support users with red-green color blindness:

1. **Shape redundancy:** Correct state always shows `checkmark.circle.fill` icon. Incorrect state always shows `xmark.circle.fill` icon. Color is never the ONLY differentiator.
2. **Label redundancy:** VoiceOver announces "Correct" or "Incorrect" — not relying on color perception.
3. **Position:** On the round summary, correct items are grouped separately from incorrect items with text labels.

### Domain Radar Chart

The 5 domain colors are chosen from distinct hue families (copper, slate blue, teal, purple, green). These are differentiable for the most common forms of color blindness:
- Copper (orange-warm) vs Slate Blue (cool blue): safe for protanopia/deuteranopia
- Teal vs Purple: distinguishable by lightness difference as well as hue
- Iron Green vs Teal: these are the most similar pair — differentiated by axis position in the radar and the axis label

For VoiceOver users: the domain radar provides a fully verbal description (see Metrics VoiceOver flow above).

### Heat Map Calendar

The amber single-hue scale (lighter/darker variants) is differentiable by luminance alone — safe for all forms of color vision deficiency. Tapping a cell provides a text tooltip with the actual score value.

---

## Motion and Vestibular

Users with motion sensitivity should be able to disable animations. AIForge respects `UIAccessibility.isReduceMotionEnabled`.

### Reduced Motion Behavior

| Animation | Default | Reduced Motion |
|-----------|---------|----------------|
| Card flip (recall) | 3D Y-rotation | Crossfade in/out |
| Correct/incorrect reveal | Color crossfade | Immediate state change |
| Confetti (graduation) | Physics particle system | Replace with static amber starfield (no movement) or fade-in of the card only |
| Achievement banner slide | Slide from bottom | Fade in at final position |
| Milestone callout | Scale + fade | Fade only |
| XP bar fill | Spring animation | Immediate to final value |
| Game intro card | Slide up | Fade in |

**Implementation pattern:**
```swift
@Environment(\.accessibilityReduceMotion) var reduceMotion

var animation: Animation {
    reduceMotion ? .easeInOut(duration: 0.2) : AIForgeAnimation.achievementReveal
}
```

Confetti graduation ceremony: check `reduceMotion`. If true, skip confetti and display a static amber `graduationcap.fill` icon with the stats card. The emotional weight comes from the haptics and the stats, not just the animation.

---

## Screen Reader-Specific Notes

### Ordering of Accessibility Focus

The VoiceOver reading order in SwiftUI follows the view hierarchy by default. For complex screens (session summary, skill tree), use `.accessibilitySortPriority()` to ensure focus follows the visual and semantic order.

### Dynamic Content Updates

When content updates after an answer is selected (correct/incorrect reveal, explanation appears), post an accessibility notification:
```swift
UIAccessibility.post(notification: .layoutChanged, argument: explanationView)
```
This moves focus to the newly appeared explanation content.

### Charts

Swift Charts views should implement `AXChartDescriptor` for all charts on the Metrics screen. This provides tabular navigation for VoiceOver users who cannot interpret visual charts.

For the domain radar (Canvas-drawn): provide a `.accessibilityLabel` on the Canvas view with all 5 domain scores as a descriptive string: "Domain skill radar. Intent Clarity [N]%, Specification Writing [N]%, Prompt Engineering [N]%, Optimization [N]%, Agent Architecture [N]%."

### Drag and Drop Games

All drag-and-drop interactions (Output Match, Anatomy Sort, Chain Sequencer) must implement the tap-based alternative as the primary interaction path for VoiceOver. When VoiceOver is active, the drag gesture should be suppressed and the tap-based flow should be the only available path (prevents gesture conflicts).

Implementation: detect `UIAccessibility.isVoiceOverRunning` and conditionally suppress `.gesture()` modifiers for drag interactions.

---

## Implementation Checklist

Use this checklist before shipping each screen.

- [ ] All text uses semantic Dynamic Type styles (no hardcoded sizes)
- [ ] All interactive elements have minimum 44×44pt touch targets
- [ ] All color pairs pass WCAG 2.1 AA contrast (4.5:1 text, 3:1 UI)
- [ ] `.accessibilityLabel` set on all icon-only buttons
- [ ] Chart views have `.accessibilityChartDescriptor` or descriptive label
- [ ] All interactive game elements have VoiceOver-compatible alternatives
- [ ] Drag interactions suppressed when VoiceOver active
- [ ] `UIAccessibility.isReduceMotionEnabled` checked for all animations
- [ ] `UIAccessibility.isDarkerSystemColorsEnabled` checked for border contrast
- [ ] Newly appearing content triggers `.layoutChanged` accessibility notification
- [ ] Tab bar labels are descriptive (not just icon names)
- [ ] All informational color coding has a non-color redundant signal (icon, text, shape)
- [ ] Dark mode tested: all surfaces use semantic adaptive tokens, no hardcoded colors
- [ ] Graduation certificate image: alt text provided if ever presented as an image in-app
