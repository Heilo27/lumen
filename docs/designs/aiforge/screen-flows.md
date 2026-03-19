# AIForge — Screen Flows

**Version:** 1.0
**Date:** 2026-02-28
**Author:** Lumen (Design Specialist)
**Platform:** iOS 17+ SwiftUI

All measurements assume 390pt iPhone 14 Pro width as baseline. All screens respect safe area insets.

---

## Navigation Structure

**Tab Bar:** 4 tabs. Tab bar uses system material with `backgroundSheet` tint.

| Tab | Icon | Label |
|-----|------|-------|
| Today (home) | `bolt.fill` | Today |
| Progress | `chart.bar.fill` | Progress |
| Metrics | `waveform.path.ecg` | Metrics |
| Settings | `gearshape` | Settings |

The game and lesson flows are full-screen modal presentations, not tab-navigated. The session engine owns navigation during an active session.

---

## Screen 1: Onboarding — Welcome

**When shown:** First launch only. Never shown again after onboarding completes.
**Navigation:** No tab bar visible.

**Layout (full screen):**
```
[backgroundBase — full screen]

[Top 60% — visual/hero zone]
  [Centered: hammer.fill SF Symbol — 72pt — amberCore]
  [Below: "AIForge" — typeLargeTitle, Bold]
  [Below: "Build better. Prompt better. Think better." — typeBody, textSecondary, centered]

[Bottom 40% — content zone]
  [Headline: "The 15-minute daily gym" — typeTitle2]
  [3-line description:]
    "10 minutes of structured lesson."
    "5 minutes of skill games."
    "Built for AI builders who ship."
    [All typeBody, textSecondary, left-aligned]

[Bottom safe zone]
  [PrimaryButton: "Get Started →" — primary variant, full width]
  [Below: "No account needed. No cloud required." — typeCaption1, textTertiary, centered]
```

**Interactions:** CTA advances to screen 1b. No swipe back.
**Animation on appear:** Title and description fade in sequentially with 200ms stagger.

**Dark mode:** Iron-deep background. Amber icon radiates gently (no actual glow effect — just the icon color contrast).
**Light mode:** Steel background. Amber icon vibrant against neutral background.

---

## Screen 2: Onboarding — Skill Self-Assessment

**When shown:** After welcome. One of three onboarding steps.
**Purpose:** Establishes a baseline perception of skill, sets difficulty context, and gives the user a sense of what they'll train. Does NOT gate content.

**Layout:**
```
[Progress indicator: step 2 of 3 — top, 3 dots]

[Title: "Where are you right now?" — typeTitle2]
[Subtitle: "Be honest. The app trains all levels." — typeBody, textSecondary]

[4 AnswerOption cards — stacked vertically, space2 gap:]
  "Just getting started with AI prompts"
  "I write prompts regularly but results are inconsistent"
  "I build with AI — I need to get better at architecture"
  "I'm experienced — I want sharper instincts"

[Bottom safe zone]
[PrimaryButton: "Continue →" — disabled until one option selected]
```

**Interactions:** Tapping an option selects it (selected AnswerOption state), enables CTA. Selection stored as `UserProfile.selfAssessmentLevel` — used only for initial game difficulty seeding.

**Empty state:** CTA stays disabled. No error shown.
**Dark / light:** Standard card presentation.

---

## Screen 3: Onboarding — Daily Reminder Setup

**When shown:** Third onboarding step. After skill assessment.

**Layout:**
```
[Progress indicator: step 3 of 3]

[Title: "Build the habit." — typeTitle2]
[Subtitle: "When do you want your daily reminder?" — typeBody, textSecondary]

[Time picker: iOS native DatePicker — .hourAndMinute mode]
[Default: 8:00 AM]

[Large streak badge preview:]
  [flame.fill — 44pt — amberCore]
  ["Day 1" — typeScoreMedium — amberCore]
  ["Your journey starts here." — typeBody, textSecondary]

[Bottom safe zone]
[PrimaryButton: "Start Training →" — always enabled]
[Below: "You can change this in Settings." — typeCaption1, textTertiary, centered]
```

**Interactions:** Time picker controls reminder time. CTA completes onboarding, navigates to Home. Notification permission is requested after the FIRST session, not here.

**Dark / light:** Standard. Streak badge preview demonstrates what they'll earn.

---

## Screen 4: Home / Today Screen

**When shown:** Main tab. Default view.

**Layout:**
```
[Navigation bar: "Today" — typeTitle2, leading]
[Trailing: Level badge — "Lv. [N]" pill — levelTier color, typeCaption1 semibold]

[Scroll view — vertical]

[1. Streak row]
  [StreakBadge — standard variant]
  [Trailing: "Best: [N]" — typeCaption1, textSecondary]

[2. XPBar — full width with current level progress]

[3. SessionCard — full width]
  [State A: "Begin Session"]
  [State B: "Continue →"]
  [State C: "View Summary"]

[4. "Today's Concept" row — visible when session not yet started]
  [Module badge]
  [Concept title — typeHeadline]
  [Estimated time: "~17 min" — typeCaption1, textSecondary]

[5. Next Milestone Preview (if within 500 XP of milestone)]
  [Small card: milestone name, XP needed]
  [Progress bar toward milestone]

[6. Quick Stats row — 3 columns]
  [Sessions total | Avg score | Games played]
  [Each: typeScoreMedium / typeCaption1 label]

[7. Weakness Spotlight (compact) — 1 lesson, 1 game]
  [Two compact rows — concept name + mastery % + domain badge]
  [Ghost button: "See All Weaknesses" → Progress tab]
```

**When session complete (State C):**
- SessionCard shows "View Summary" CTA and a `statusCorrect` 3pt left border.
- "Today's Concept" row replaced by "Next Concept" preview (tomorrow).
- Weakness Spotlight refreshes to post-session data.

**Empty state (first launch, before first session):** Streak shows "0", XP bar shows Lv. 1 with 0/100 XP, Quick Stats all zeroed, Weakness Spotlight shows onboarding placeholder.

**Dark / light:** `backgroundBase` scroll background. Cards use `backgroundRaised`.

---

## Screen 5: Lesson Half — Recall

**When shown:** First screen of session when an SRCard is due. Skipped if none due.
**Navigation:** No back button. Progress flows forward only.

**Layout:**
```
[Navigation: X dismiss (exits session, saves state) — trailing]
[Lesson half progress bar — 3 segments: [●Recall] [○Lesson] [○Check]]

[Phase label: "Quick Recall" — typeCaption1, textSecondary, center]

[CardFlip component — question side]
  [Domain badge — top of card]
  [Concept name: "The Intent Gap" — typeTitle2]
  ["Question" label — typeSubheadline, textSecondary]
  [Question text — typeBody]

[AnswerOption cards — 3 or 4 options, stacked below card]

[After answer — revealed:]
  [Selected option: correct or incorrect state]
  [Correct option highlighted in green (if user was wrong)]
  [Hint card: explanation text — typeBody, slightly inset card]
  [PrimaryButton: "Continue →" — appears after 400ms delay]
```

**Interactions:** Single tap selects answer, immediately locks all options, reveals state. No going back. "Continue →" navigates to lesson reading.

**Loading state:** CardFlip shows skeleton shimmer while content loads.
**Error state:** "Couldn't load recall question. [Continue to lesson →]" — skip recall gracefully.

**Dark mode:** Card on `ironRaised` surface. Domain badge uses domain colors.
**Light mode:** Card on `steelRaised` with `elevationRaised` shadow.

---

## Screen 6: Lesson Half — Lesson Reading

**When shown:** After recall (or directly if no recall due).

**Layout:**
```
[Sticky header — does not scroll]
  [Lesson title — typeHeadline, truncated if needed]
  [Module indicator — typeCaption1, textSecondary]
  ["~7 min read" — typeCaption1, textTertiary]
  [Scroll progress bar — 2pt, amberCore, below header]

[Scrollable content area — padding space4]
  [Rendered markdown:]
    H2: typeTitle3, amberCore (warm heading color for hierarchy signal)
    H3: typeSubheadlineSemibold, textPrimary
    Body: typeBody, textPrimary, 22pt line height
    Bold: typeBodyBold
    Italic: italic body
    Inline code: typeMonoInline, amberSubtle background, radiusXS
    Code block: typeMonoCode, backgroundRaised surface, radiusM, space3 padding, scrollable
    Blockquote: left border amberCore 3pt, textSecondary, slight indent
    Lists: bullet or numbered, space2 between items
    Divider: borderPrimary, 1pt
  [KeyTerm highlights: amberSubtle background on bolded key terms]
  [Bottom padding: 120pt — ensures last line is never behind CTA]

[Sticky bottom CTA]
  [Background: linear gradient — backgroundBase 0% to 100% over 60pt]
  [PrimaryButton: "I'm done reading" — full width, space4 margin]
```

**Scroll progress:** Updates in real-time as user scrolls. 100% when bottom is visible. Does not gate the CTA.

**Empty/error state:** "This lesson's content couldn't be loaded." with retry button. CTA disabled.

**Dark mode:** `ironBase` scroll background. Header: `ironHigh` background with bottom `ironBorder` hairline.
**Light mode:** `steelBase` scroll background. Header: `steelRaised` with `steelBorder` hairline.

---

## Screen 7: Lesson Half — Comprehension Check

**When shown:** After lesson reading, for each of 2 questions sequentially.

**Layout:**
```
[Header]
  [Progress: "Question [1 or 2] of 2" — typeCaption1, textSecondary]
  [Phase label: "Comprehension Check" — typeCaption1, textTertiary]

[Content — centered vertically in remaining space]
  [Question card — backgroundRaised, radiusL, space4 padding]
    ["Q[N]" label — typeCaption2, textTertiary]
    [Question text — typeBody, textPrimary, 22pt line height, no truncation]

  [4 AnswerOption cards — stacked, space2 gap]
    [Not randomized — authoring order]

[After answer:]
  [Selected option reveals correct/incorrect state]
  [Correct option highlighted if user was wrong]
  [Explanation card — backgroundRaised surface, space3 padding, typeBody textSecondary]
    ["Why:" label — typeCaption1, textTertiary]
    [Explanation text]
  [PrimaryButton: "Next →" (Q1) or "See Results →" (Q2) — appears after 400ms]
```

**No timer.** No going back. Explanation always shown regardless of correctness.

**Loading state:** Question card skeleton shimmer.
**Error state (questions missing):** "Comprehension check unavailable." — advance directly to Summary with score 0.

**Dark / light:** As per recall screen.

---

## Screen 8: Lesson Half — Summary

**When shown:** After both comprehension check questions answered.

**Layout:**
```
[Header: no navigation bar — full content]

[Score headline — center]
  [score == 100: "Perfect. You nailed it." — typeTitle2, textPrimary]
  [score == 50: "One right. Review below." — typeTitle2, textPrimary]
  [score == 0: "Tough one — that's what practice is for." — typeTitle2, textPrimary]

[Large score numeral — typeScoreLarge, amberCore]
["Comprehension" label — typeCaption1, textSecondary]

[Recall result row]
  [checkmark.circle.fill or xmark.circle.fill — 16pt]
  ["Recall: Correct" or "Recall: Missed" — typeSubheadline, textSecondary]

[XP earned row]
  [star.fill — xpGold, 16pt]
  ["[N] XP" — typeHeadline, xpGold]
  ["from this lesson" — typeCaption1, textSecondary]

[Divider]

["Key Concepts from today" — typeSubheadlineSemibold, textPrimary]
[Key term chips — horizontal wrapping flow]
  [Each chip: amberSubtle background, amberCore text, radiusFull, space1×space2 padding]
  [Tapping a chip expands definition inline]
  [Definition card: backgroundRaised, typeCallout, textSecondary, radiusM]

[Spacer to bottom safe area]

[PrimaryButton: "Start Games →" — full width]
```

**Key term expand:** Tapping shows definition below chips in an expanding card. Only one open at a time.
**Empty key terms:** Section hidden if no key terms in lesson.

**Dark / light:** `backgroundBase`. Score numeral stands out.

---

## Screen 9: Game Half — Round Intro Card

**When shown:** Automatically for 1.5 seconds before first game question each round.

**Layout:**
```
[Full screen overlay — backgroundBase]

[Centered content]
  [Game type name — typeTitle1, textPrimary, bold]
  [Row: domain badge + tier badge — space2 gap]
  [Instruction line — typeBody, textSecondary]
    Example: "Find the broken part and fix it."

[Bottom: auto-advances in 1.5s — no CTA]
[Subtle progress indicator at bottom: thin line draining over 1.5s]
```

**Animation:** Card slides up from y+40, opacity 0→1, 300ms spring. Auto-dismisses after 1.5s.
**Non-skippable.** Per FRD-007 BR-007-003.

---

## Screen 10: Game Half — Round Screen

**Primary example: Fix the Prompt**

**Layout:**
```
[Timer bar — full width, 4pt, top of safe area]
  [Drains left-to-right over 120s]
  [Color: green → amber → red at thresholds]

[Header row]
  [Game type: "Fix the Prompt" — typeSubheadlineSemibold, textPrimary]
  [Score: "[N]" — typeSubheadlineSemibold, amberCore — trailing]
  [Streak badge (if streak ≥ 2): "🔥 ×N" — compact variant]

[Question counter: "1 / 3" — typeCaption1, textTertiary, center]

[Phase 1 — Identify the problem]
  [Label: "Tap the broken part" — typeCaption1, textSecondary]
  [Broken prompt — backgroundRaised card, radiusL, space4 padding]
    [Prompt text displayed in segments — each segment tappable]
    [Segment height: min 44pt tap target]
    [Selected segment: amberCore 2pt border, amberSubtle background]
  [Confirm button: "That's the problem →" — appears after segment selected, secondary variant]

[Phase 2 — Fix it (appears after Phase 1 confirmed)]
  [Label: "Now select the fix" — typeCaption1, textSecondary]
  [3–4 AnswerOption cards]

[After answer reveal]
  [Explanation card]
  [PrimaryButton: "Next →" or "See Results →"]
```

**Game-specific layouts (high-level):**

**Intent Decoder:** Vague request card + checklist of AnswerOption cards in multi-select mode (checkbox variant).

**Ambiguity Hunt:** Full-screen word grid (wrapping layout, each word a minimum 44pt tap target). "Done →" in header trailing. After submit: green/red/amber word highlights.

**Output Match:** 2-column drag matching. Left: 4 prompt cards. Right: 4 output cards. Each card: min 80pt height, truncated text. Tap-tap alternative: tap prompt, then tap output.

**Good or Slop?:** Full-screen prompt card. Two large buttons pinned to bottom: 👍 Good | 👎 Slop. Minimum button height: 72pt. Flash feedback: 300ms color overlay on the card.

**Anatomy Sort:** Draggable cards at top. 6 labeled drop zones below (Role / Context / Task / Constraints / Format / Examples). Each drop zone: at least 60pt height.

**Chain Sequencer:** Vertically reorderable list, drag handle at trailing edge. Standard iOS list reorder gesture.

**Error state (questions empty):** "Couldn't load this round." error card with "Try a Different Game" button.

**Timer expiry:** Round ends. Full-screen brief flash (red tint, 200ms). "Time's Up" label appears over the question area. Transitions to round summary.

**Dark / light:** `backgroundBase`. Timer bar and score are always amber.

---

## Screen 11: Game Half — Round Result

**When shown:** After all questions answered or timer expires.

**Layout:**
```
[Result headline — typeTitle2]
  [score ≥ 90: "Excellent round."]
  [score 70–89: "Solid round."]
  [score 50–69: "Getting there."]
  [score < 50: "Keep practicing."]

[Large score — typeScoreLarge, amberCore]
["Round [N] Score" — typeCaption1, textSecondary]
[If time's up: small "Time's Up" badge — statusTimerRed background]

[Stats row — 3 columns]
  [Accuracy: "88%"]  [Speed: "+18"]  [Streak: "×3"]
  [Each: typeScoreMedium value / typeCaption1 label]

[XP earned]
  [star.fill xpGold]
  ["[N] XP from this round"]

[Divider]

["Question Review" — typeSubheadlineSemibold]
[Question list — scrollable]
  [Each question row: expandable accordion]
    [Icon: checkmark or xmark + question summary — typeCallout]
    [Expanded: explanation text — typeBody, textSecondary]
    [Correct answer: highlighted in statusCorrectSurface card]

[Spacer]

[CTA at bottom]
  [After round 1: PrimaryButton "Next Round →"]
  [After round 2: PrimaryButton "See Session Results →"]
  [After round 3+: Two equal buttons: "Play Another" | "I'm Done"]
```

**Empty question list (data unavailable):** Question review section hidden, score and XP shown only.

**Dark / light:** Standard card presentation on `backgroundBase`.

---

## Screen 12: Session Complete

**When shown:** After round 2 completes, the "Keep Going?" prompt appears first, then after user taps "I'm Done" or after viewing summary.

**Keep Going? Prompt (bottom sheet, non-blocking):**
```
╔═══════════════════════════════════╗
║ "Session Complete!" — typeTitle2  ║
║                                   ║
║ "You've earned [N] XP today."     ║
║ "Your streak is safe." (if day ≥2)║
║                                   ║
║ [Round 1 score] [Round 2 score]   ║
║ Combined accuracy: [N]%           ║
║                                   ║
║ [Keep Playing] ← primary         ║
║ [I'm Done]     ← secondary/ghost ║
╚═══════════════════════════════════╝
```

**Session Summary Screen:**
```
[Header: "Day [N] Complete" — typeTitle1]
[StreakBadge — hero variant]

[Section 1: Lesson Half]
  [Concept title — typeHeadline]
  [Comprehension score: "[N] / 100" — typeTitle3, amberCore]
  [Key terms: horizontal chip row, first 3 shown]

[Section 2: Game Half]
  [Rounds completed: "[N] rounds"]
  [Avg accuracy: "[N]%"]
  [XP from games: "[N] XP"]

[Divider]

[XP Breakdown card — backgroundRaised]
  ["Lesson: [N] XP"]
  ["Games: [N] XP"]
  ["Streak bonus: +[N] XP ([N]%)"]
  ["Extended play: [N] XP"] (if applicable)
  ["Perfect bonuses: [N] XP"] (if applicable)
  [Divider]
  [Total: typeTitle2, amberCore, "[N] XP"]

[XPBar — animating to new total]
[Level label: "[Level N] — [Level Name]"]

[Milestone callouts — if any, stacked below XP bar]

[Achievement reveals — slide-up banners, queued if multiple]

[CTA zone]
  [PrimaryButton: "Keep Playing" — if extended play not started]
  [Ghost: "Back to Today"]
```

**Level up state:** If level crossed, XPBar fills to 100%, flashes amber, then transitions to new level bar. Level name appears with brief amberCore text glow animation.

**Dark / light:** Standard `backgroundBase`.

---

## Screen 13: Skill Tree / Progress

**When shown:** Progress tab. Scrollable list.

**Layout:**
```
[Navigation: "Progress" — typeTitle2]
[Trailing: "Updated [date]" — typeCaption1, textTertiary]

[Weakness Spotlight card — always visible]
  [Title: "Focus Areas" — typeHeadlineSemibold]
  [3 lesson weakness rows:]
    [Concept title | domain badge | "[N]%" mastery]
    ["Practice Now" button — ghost variant]
  [1 game weakness row:]
    [Game type | "Game" badge | "[N]" proficiency]
    ["Practice Now" button]

[Divider]

["Lesson Mastery" header]
  [5 Domain nodes — collapsible]
  [Each node:]
    [Leading: domain icon + name — typeHeadline]
    [Trailing: mastery %, MasteryLevelBadge, chevron]
    [ProgressBar — domain color fill]
    [Expanded: concept list sorted weakest first]
      [Each concept: title + mastery % + MasteryLevelBadge + attempts count]
      [Locked concepts: lock.fill icon, textTertiary, greyed]

[Divider]

["Game Skills" header]
  ["[N] / 15 Proficient" — typeSubheadlineSemibold, textSecondary]
  [15 game type rows sorted weakest first]
  [Each row:]
    [Game type name — typeCallout]
    [ProgressBar — proficiency color (grey → yellow → blue → green)]
    [Score: "[N]" — typeSubheadlineSemibold, trailing]
    [MasteryLevelBadge variant]

[Bottom: "View Graduation Progress →" — ghost button]
```

**Empty state (no sessions):** Domain nodes show 0% but are visible. Weakness Spotlight shows placeholder text. Game skills show "Not yet played" for all 15.

**"Practice Now" feedback:** Toast notification slides up from bottom: "Added to tomorrow's session." Button changes to "Scheduled" (disabled).

**Graduation Progress section (linked screen):**
```
[6 criteria cards]
  [Each: criterion name, current vs. target, ProgressBar, Met ✓ or Not Yet label]
[Estimated sessions remaining (rough range)]
```

---

## Screen 14: Metrics Screen

**When shown:** Metrics tab.

**Layout:**
```
[Navigation: "Metrics" — typeTitle2]
[Time window toggle: [7d] [30d] [All-time] — segmented control, top]

[Skill Velocity hero card]
  [typeScoreMedium: "[N.N]" — positive: statusCorrect / negative: statusIncorrect / flat: textSecondary]
  [Trend arrow: ▲ green / ▼ red / — grey]
  ["Improvement Rate" label — typeCaption1, textSecondary]

[Domain Radar — full variant, 240×240pt, centered]

[Overall Accuracy Curve — line chart]
  [Two lines: lesson (domainSpecCore blue) + game (domainIntentCore copper/amber)]
  [Legend below chart]
  [Most recent data point annotations]

[XP History — stacked bar chart]
  [Total XP label above chart: "[N] XP in last [window]"]
  [Bars: stacked lesson / game / bonus segments]

[Speed Curve — line chart]
  [Game type picker above chart — segmented or dropdown]
  [Fluency threshold reference line — dashed, amberCore]

[Game Type Breakdown — horizontal bar chart]
  [15 bars, sorted strongest first (descending for this view)]
  [Color: grey / amber / blue / green per tier]

[Streak Calendar — heatmap]
  [Streak count + longest streak above calendar]
  [Month-by-month, scrollable horizontal]

[Monthly Report Card — collapsible card]
  [Month name + year]
  [Stats grid]
  ["Share" button — secondary variant]
```

**Empty states:** Per component specs in brand-system.md. Each chart section shows meaningful placeholder when < minimum data.

**Dark / light:** Charts use semantic tokens. All backgrounds: `backgroundBase`. Chart canvas: `backgroundRaised`.

---

## Screen 15: Milestones & Achievements (Badges Screen)

**When shown:** Accessible from Settings or Progress tab "Badges" link.

**Layout:**
```
[Navigation: "Badges" — typeTitle2]
[Subheading: "[N] / [Total] earned" — typeSubheadline, textSecondary]

[Achievement grid — 4 columns iPhone, 6 columns iPad]
  [Each: AchievementBadge component]
    [Unlocked: colored icon, full opacity]
    [Locked: grey silhouette, 30% opacity]
    [Tapping a locked badge: expands inline unlock condition card below the tapped row]
    [Tapping unlocked: shows earned date]

[Sections — grouped by category]
  [Streak Achievements]
  [Lesson Mastery]
  [Game Proficiency]
  [Level Achievements]
  [Rare Achievements]
  [Graduation]
```

**Celebrating state (newly unlocked):** Newly unlocked badges have `amberSubtle` background pulse for 3 seconds after the session summary.

---

## Screen 16: Graduation Ceremony

**When shown:** When user taps "You've done it. Graduation awaits." banner on home screen.

**Layout sequence:**

**Step 1 — Fade in (0–500ms):**
```
[backgroundBase full screen — fades from 0 opacity to full over 500ms]
```

**Step 2 — Confetti (500–4000ms):**
```
[Confetti particle system — burst from top]
[Particles: small rectangles, 6×12pt, random amber/gold/warm-white colors]
[Physics: gravity + slight horizontal spread]
[Count: ~120 particles per burst]
```

**Step 3 — Badge animate in (1000ms mark):**
```
[Centered: graduationcap.fill — 80pt — amberCore]
[Scale from 0.5→1.1→1.0, opacity 0→1, spring 500ms]
["Forge Graduate" — typeTitle1, centered]
```

**Step 4 — Stats card slides up (1600ms mark):**
```
[Card slides from y+80 to final position, 400ms spring]
╔══════════════════════════════════════╗
║  FORGE GRADUATE                      ║
║                                      ║
║  Sessions:      [N]                  ║
║  Days:          [N]                  ║
║  Longest streak: [N] days            ║
║  Level:          [N] — [Level name]  ║
║                                      ║
║  Most improved:                      ║
║  [Domain name]  +[N]%               ║
║                                      ║
║  Fastest game:                       ║
║  [Game name]  [N]s avg              ║
║                                      ║
║  Graduated: [Date]                   ║
╚══════════════════════════════════════╝
```

**Card specs:** `backgroundRaised` + `elevationHero`. Corner radius: `radiusL`. Padding: space6.
Typography: Label typeCaption1 textSecondary / Value typeHeadline textPrimary.
"FORGE GRADUATE" header: typeTitle2, amberCore.

**Step 5 — CTAs appear (2500ms mark):**
```
[PrimaryButton: "Share Certificate" — primary amber]
[Ghost button: "Continue Training" — below]
```

**Haptic sequence:** heavy×3 with 200ms gaps at step 3, then `.success` at badge settle.

**Dark / light:** Ceremony always runs on dark background (`ironDeep`) regardless of system setting. This is intentional — the ceremony is a cinematic moment.

---

## Screen 17: Settings

**When shown:** Settings tab.

**Layout:**
```
[Navigation: "Settings" — typeTitle2]

[Section: Training]
  [Daily Reminder toggle — label: "Daily Reminder"]
  [Time picker row — "Reminder time" + time display → taps to expand picker]
  [Streak alerts toggle — "Streak At Risk Alert"]
  [Weekly summary toggle — "Weekly Summary"]

[Section: Learning]
  [AI Feedback toggle — "AI-Powered Feedback"]
  [If enabled: API key entry row]
    [Masked display: "claude sk-••••••••...••••"]
    [Trailing: "Edit" text button]
    [Model picker: Haiku / Sonnet / GPT-4o-mini]
  [Feedback exercise types: multi-select row]

[Section: Appearance]
  [App Icon selector — horizontal scroll of icon options]
    [Each: 60×60pt icon preview]
    [Locked icons: grayscale + lock badge overlay]
    [Current: amberCore border 2pt]
    [Locked label: "Level [N] required"]

[Section: Data]
  [Export Data row — "Export session history (CSV)"]
  [Reset Progress row — destructive, red label]
    [Tapping: confirmation alert with two-step "Reset Everything" confirm]

[Section: About]
  [Version: "AIForge 1.0.0 (Internal)"]
  [Notifications disabled warning — if permission denied]
    [Banner: "Notifications disabled — enable in iOS Settings"]
    [Settings app link button]
```

**API key entry flow:** Tapping "Edit" presents a bottom sheet with a secure text field (UISecureTextField), "Save" and "Remove" CTAs. Key stored in Keychain, displayed masked.

**Reset progress confirmation:** Two-step. First tap: alert "Reset all progress? This cannot be undone." Buttons: Cancel | "Reset Everything" (red). Second: final confirmation alert.

**App icon selector:** Locked icons show grayscale preview with lock.fill badge. Tapping locked: toast "Unlock at Level [N]." Tapping unlocked current: no action. Tapping different unlocked: system icon change, haptic `.selection`.

---

## Screen 18–20: Widget Designs

### Widget Small (systemSmall)
```
╔─────────────────╗
║ [flame.fill 20pt]║
║                  ║
║ [14]             ║
║ day streak       ║
║                  ║
║ The Intent Gap   ║
║ (2 lines max)    ║
╚─────────────────╝
```

**Specs:**
- Background: `backgroundRaised` widget material
- Flame: `amberCore`, 20pt
- Streak number: `typeStreakHero`, `amberCore`
- "day streak": `typeCaption1`, `textSecondary`
- Concept title: `typeCaption1`, `textPrimary`, 2-line limit with ellipsis
- Padding: 12pt all sides (WidgetKit standard)

**Session complete state:** "day streak" label appended with checkmark: "day streak ✓", `statusCorrect` color.

### Widget Medium (systemMedium)
```
╔────────────────────────────────────╗
║ [flame 24pt] 14               [●●●]║
║              day streak      [●●●●]║
║                               [●●●]║
║ ✓ Session complete            [●●●]║
║   (or: "Tap to start →")     [●●●]║
╚────────────────────────────────────╝
```

**Specs:**
- Left column (60% width): streak badge standard variant + session state row
- Right column (40% width): DomainRadar mini variant (5-spoke Canvas)
  - Each spoke: domain color at 40% opacity fill
  - Stroke: `amberCore`
  - Labels: abbreviated, `typeCaption2`, `textSecondary`
  - No score annotations (insufficient space)
- Session complete: `checkmark.circle.fill` `statusCorrect` + "Session complete" `typeCallout` `textSecondary`
- Not yet complete: "Tap to start today's session" `typeCallout` `textSecondary`

### Widget Lock Screen (accessoryCircular)
```
    ┌─────┐
    │[🔥] │
    │ 14  │
    └─────┘
```

**Specs:**
- Circular frame, system vibrancy
- `flame.fill`: top, 14pt
- Streak number: `typeCaption1` semibold, bold
- No concept title, no session state
- Uses system rendering (no custom background color on lock screen)

---

## Empty / Loading / Error States Summary

| Screen | Loading | Empty | Error |
|--------|---------|-------|-------|
| Home | SessionCard skeleton shimmer | First-launch placeholder text | "Session unavailable" with retry |
| Recall | Card shimmer | Skipped automatically | Skip gracefully with log |
| Lesson Reading | Content area skeleton lines | "Content unavailable" with retry | Block until retry succeeds |
| Comprehension | Card shimmer | Skip check, score=0, log | Show 0 and advance |
| Skill Tree | List skeleton rows | Placeholder text per section | Pull-to-refresh |
| Metrics | Chart placeholders | Empty state messages per chart | Pull-to-refresh |
| Badges | Grid skeleton | All locked silhouettes | Pull-to-refresh |
| Graduation | — | — | Resume on next foreground |
| Widget | Placeholder values | Streak=0, concept="—" | Placeholder, no error shown |
