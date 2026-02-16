# WKS Play Tab — Design Review

**Date:** 2026-02-15
**Reviewer:** Lumen
**Scope:** Play tab root (PlayTabView), active game (ActiveGameViewForged), score entry (ScoreEntryView)
**Design System:** WKS tokens (WKSPalette, WKSFont, WKSSpacing, WKSRadius)
**Active View:** `ActiveGameViewForged` (loaded via `ActiveGameLoadingView`)

---

## Summary

The Play tab is a well-structured scoring experience with strong design system compliance, thorough accessibility labeling, and a clean adaptive layout for iPhone/iPad. Token usage is consistent across the board. The main areas for improvement are: a handful of raw font values that bypass `WKSFont`, inconsistent button patterns in the empty state vs. the design system's `WKSPrimaryButtonStyle`, and the ScoreEntryView having the most token drift of any file.

**Overall:** Solid. A few targeted fixes would bring it to full compliance.

---

## 1. Layout Hierarchy

**Score: 8/10**

### What works
- **PlayTabView:** Clear VStack → ScrollView → sections hierarchy. Active and completed games are visually separated with section headers. ZStack with `WKSBackground()` at root — correct pattern.
- **ActiveGameViewForged:** Clean separation between scoreboard panel, score entry panel (iPad), and action dock. `safeAreaInset(edge: .bottom)` for the dock is the right pattern — keeps content scrollable above the fixed control bar.
- **iPad adaptive layout:** `HStack(spacing: 0)` with `Divider()` and fixed 380pt score entry panel is a reasonable split-view. Compact falls back to sheet presentation.

### Issues
- **`ActiveGameViewForged` scoreboard panel** is missing `.padding(.top, WKSSpacing.small)` that the original `ActiveGameView` has (line 140 of `ActiveGameView` vs. line 118 of `ActiveGameViewForged`). The forged version jumps straight into the round header without top breathing room inside the scroll view.
- **Score entry panel width** is hardcoded to `380pt` (line 100). This doesn't scale with Dynamic Type or adapt to different iPad sizes. A `minWidth` / proportional approach would be more resilient.
- **`ScoreEntryView`** uses `Spacer()` between component editor and actions (line 134), which pushes the action buttons to the bottom. On `.medium` presentation detent this can leave a large empty gap. Consider a `ScrollView` wrapper or adjusting the spacer behavior per detent.

---

## 2. Typography Usage

**Score: 7/10**

### What works
- Scoreboard rows use `WKSFont.headline()`, `WKSFont.title3(.bold)`, `WKSFont.title2(.bold)` — all from the design system.
- Round header uses `WKSFont.title(.bold)` / `WKSFont.title(.semibold)` — correct for section headers.
- Dock buttons use `WKSFont.caption2()` — appropriate scale for secondary controls.
- `PlayTabView` game rows use `WKSFont.title(.bold)`, `WKSFont.body()`, `WKSFont.body(.semibold)` — consistent.

### Issues

| File | Line | Raw Value | Should Be |
|------|------|-----------|-----------|
| `PlayTabView` | 201 | `.font(.subheadline)` | `WKSFont.subheadline()` |
| `PlayTabView` | 209 | `.font(.caption)` | `WKSFont.caption()` |
| `PlayTabView` | 258 | `.font(.subheadline)` | `WKSFont.subheadline()` |
| `PlayTabView` | 265 | `.font(.caption)` | `WKSFont.caption()` |
| `PlayTabView` | 192 | `.font(.caption)` (play icon) | `WKSFont.caption()` |
| `PlayTabView` | 248 | `.font(.caption)` (trophy icon) | `WKSFont.caption()` |
| `ActiveGameView` | 158 | `.font(.caption)` | `WKSFont.caption()` |
| `ActiveGameViewForged` | 219 | `VStack(spacing: 4)` — `4` is not a spacing token | `WKSSpacing.xSmall` (6pt) or accept the visual trade-off |
| `ScoreEntryView` | 166 | `.font(.title2.weight(.semibold))` | `WKSFont.title2(.semibold)` |
| `ScoreEntryView` | 173–175 | `.font(.subheadline)`, `.font(.subheadline.weight(.medium))` | `WKSFont.subheadline()` / `WKSFont.subheadline(.medium)` |
| `ScoreEntryView` | 119, 127, 237, 306 | `.font(.subheadline)` | `WKSFont.subheadline()` |
| `ScoreEntryView` | 236 | `.font(.caption.weight(.semibold))` | `WKSFont.caption(.semibold)` |
| `ScoreEntryView` | 387 | `.font(.subheadline.weight(.semibold))` | `WKSFont.subheadline(.semibold)` |

The difference is functional — `WKSFont` applies `.rounded` design to all text, which is the WKS brand identity. Raw `.font(.subheadline)` uses the default system design. This is a brand consistency issue, not just a token hygiene issue.

**`ScoreEntryView` is the worst offender** — the majority of its typography bypasses `WKSFont` entirely.

---

## 3. Color & Token Compliance

**Score: 8/10**

### What works
- All views read `theme.palette` via `@Environment(\.wksTheme)` — correct access pattern.
- Scoreboard rows use `palette.accent`, `palette.surfaceMuted`, `palette.stroke` — fully compliant.
- Leader row gets `palette.accent.opacity(0.08)` background — matches `WKSScoreboardRow` pattern.
- Action dock uses `.ultraThinMaterial` with `palette.stroke` border and `palette.shadow` — matches glass card spec.
- Card containers use `.wksCard()` modifier in PlayTabView — correct.
- `WKSBackground()` is used at every screen root — correct.

### Issues
- **PlayTabView empty state button** (line 344): Uses `palette.accentWarm` as background with `.foregroundStyle(.black)`. The hardcoded `.black` foreground won't contrast well against light `accentWarm` values in some themes. Should use a dynamic foreground or `.white` — or better, use `WKSPrimaryButtonStyle` which handles this correctly.
- **PlayTabView header button** (line 309): Same issue — `palette.accent` background with `.foregroundStyle(.black)`. On the Berry Apricot theme in dark mode, `accent` is `rgb(0.98, 0.45, 0.14)` — orange on black text works, but on Mint Mango dark `accent` is `rgb(1.00, 0.30, 0.62)` — hot pink on black is lower contrast. Should use `WKSPrimaryButtonStyle`.
- **ScoreEntryView submit button** (line 665): Same `.foregroundStyle(.black)` on `palette.accent` background pattern.
- **Quick adjust chips** (line 390–398): Uses `Color.red.opacity(0.1)` and `.red` as hard-coded colors rather than semantic tokens. Red is used for "subtract" actions, which is reasonable as a semantic color, but should be documented as intentional rather than appearing as token drift.
- **ScoreEntryView color dot** (line 162): Uses hardcoded `frame(width: 14, height: 14)` — not `@ScaledMetric`. The ActiveGameViewForged version correctly uses `@ScaledMetric(relativeTo: .body) private var colorDotSize: CGFloat = 12`.
- **Win condition progress bar** (line 285): `playerColor.color.opacity(0.8)` — the 0.8 opacity is not a documented token value.

---

## 4. Spacing Consistency

**Score: 8/10**

### What works
- `WKSSpacing.large` (24pt) used consistently for horizontal padding, section spacing, and dock padding.
- `WKSSpacing.medium` (16pt) used for card padding (via `.wksCard()`), row spacing, and dock button vertical padding.
- `WKSSpacing.small` (10pt) used for compact spacing, HStack gaps, and chip spacing.
- `WKSSpacing.xSmall` (6pt) used for tight internal spacing within rows.
- `WKSSpacing.xLarge` (32pt) used for bottom padding in scroll content — correct for clearing the dock.

### Issues

| File | Line | Raw Value | Token |
|------|------|-----------|-------|
| `ActiveGameView` | 148 | `spacing: 2` | No token (2pt is below scale) |
| `ActiveGameView` | 368 | `spacing: 6` | `WKSSpacing.xSmall` (6pt) — use the token |
| `ActiveGameViewForged` | 219 | `spacing: 4` | Below scale — either use `xSmall` or document as intentional tight spacing |
| `ActiveGameViewForged` | 340 | `spacing: 4` | Same — dock button icon/label gap |
| `ScoreEntryView` | 169 | `spacing: 4` | Below scale |
| `ScoreEntryView` | 190 | `spacing: 8` | Between `xSmall` (6) and `small` (10) — not on scale |
| `ScoreEntryView` | 230–231 | `spacing: 4`, `spacing: 6` | Mixed raw values |
| `ScoreEntryView` | 436 | `spacing: 2` | Below scale |
| `ScoreEntryView` | 489 | `padding(.vertical, 8)` | Not on scale |
| `ScoreEntryView` | 531 | `spacing: 4` | Below scale |

Most of the off-scale values are 2pt and 4pt — below the smallest token (`xSmall` = 6pt). These are common for tight icon-to-label gaps where 6pt feels too loose. Consider adding a `xxSmall` = 4pt token if this pattern is pervasive. Otherwise, document these as intentional micro-spacing exceptions.

---

## 5. Accessibility

**Score: 9/10**

### What works
- **Combined accessibility elements:** Scoreboard rows use `.accessibilityElement(children: .combine)` with descriptive labels including rank, name, and score.
- **Accessibility identifiers:** Comprehensive coverage — `AccessibilityID.Play.*`, `AccessibilityID.Scoring.*`, `AccessibilityID.GameBox.*` prefixes are used systematically.
- **Accessibility hints:** "Tap to add score", "Resume game", "View details" — actionable hints on interactive elements.
- **Decorative elements hidden:** Color dots use `.accessibilityHidden(true)` — correct.
- **Touch targets:** `.minimumTouchTarget()` applied to all interactive elements (buttons, rows, chips).
- **Score change labels:** `Strings.ActiveGame.pointsLabel(score:)`, `Strings.ActiveGame.rankLabel(rank:)` — screen reader gets semantic information.
- **Win condition progress bar** has an accessibility label: `"\(Int(progress * 100)) percent of target"`.
- **monospacedDigit:** Applied to all numeric displays — prevents layout jitter.
- **contentTransition(.numericText()):** Score values animate with numeric transition — respects Reduce Motion via `scoreChangeEffect`.

### Issues
- **ScoreEntryView component deck** scrolls horizontally but has no accessibility hint or rotor integration to communicate the scrollable region to VoiceOver users. Consider adding `.accessibilityScrollView(.horizontal)` or a hint.
- **ScoreEntryView exact value TextField** uses `.accessibilityIdentifier` but no `.accessibilityLabel` — the placeholder doubles as the label, which works, but an explicit label like "Enter exact score value" would be clearer.
- **Win condition progress bar** accessibility label uses string interpolation directly: `"\(Int(progress * 100)) percent of target"`. This should go through `Strings.*` for localization consistency.
- **Dock buttons** have accessibility identifiers but no accessibility labels beyond the visible text. The "End Round" button has no indication of what round will be started — consider adding dynamic context.

---

## 6. Dark Mode Readiness

**Score: 9/10**

### What works
- All color references go through `palette.*` tokens which have documented light/dark variants.
- `.ultraThinMaterial` for the action dock adapts automatically to dark mode.
- `.primary`, `.secondary`, `.tertiary` semantic colors are used for text hierarchy — system-adapted.
- `WKSBackground()` with its gradient and grid layers is theme-aware and appearance-aware.
- Card modifiers (`.wksCard()`, `.wksGlassCard()`) use palette tokens internally.

### Issues
- **`.foregroundStyle(.black)` on accent backgrounds** (PlayTabView lines 310, 345; ScoreEntryView line 665): In dark mode, `.black` foreground on the accent color will work visually (black on bright accent), but `.white` would be the expected convention for dark mode buttons. This is the same issue flagged in color compliance — use `WKSPrimaryButtonStyle` which likely handles this.
- **`Color.red` hardcoded** in quick adjust chips and the end game dock button tint: System `.red` does adapt to dark mode, so this works, but it's semantically outside the design system.
- **Score entry value display** (line 193): `.green` and `.red` for positive/negative signs — these are system adaptive, so they work, but should be validated against the WKS background colors for sufficient contrast in both modes.

---

## 7. Platform Conventions (iOS/iPadOS)

**Score: 9/10**

### What works
- **NavigationStack + NavigationTitle:** Large title display mode — standard iOS pattern.
- **Toolbar button placement:** `.primaryAction` for "New Game" — correct position.
- **TabView with `.sidebarAdaptable`:** Correct for iPadOS sidebar behavior.
- **Sheet presentation:** Score entry uses `.presentationDetents([.medium, .large])` with drag indicator — standard iOS sheet behavior.
- **Confirmation dialog:** Delete game uses `.confirmationDialog` with destructive role — correct pattern.
- **Alert:** End game and tie resolution use `.alert` — appropriate for binary decisions.
- **Pull-to-refresh:** `.refreshable` on the games list — standard pattern.
- **Swipe-to-delete:** `.swipeActions(edge: .trailing, allowsFullSwipe: true)` — correct.
- **Content unavailable:** Loading view uses `ContentUnavailableView` for error/not-found states — correct iOS 17+ pattern.
- **Tab bar hidden during gameplay:** `.toolbar(.hidden, for: .tabBar)` — correct for immersive scoring.
- **`.buttonStyle(.plain)`** on custom-styled buttons — prevents double-styling.

### Issues
- **ScoreEntryView hides navigation bar** (line 142): `.toolbar(.hidden, for: .navigationBar)` removes the standard dismiss affordance for the sheet. The view provides its own cancel button, but users expect a drag-to-dismiss or a standard "Done" in the nav bar. The drag indicator is visible, so drag-to-dismiss works, but the hidden nav bar feels non-standard.
- **iPad score entry panel** at fixed 380pt width with `Divider()` — this approximates a `NavigationSplitView` pattern but is hand-rolled. Consider using `NavigationSplitView` with `.detail` for the score entry panel if the layout warrants it — though the current approach works fine functionally.
- **No undo/redo UI exposed.** The `ActiveGameViewModel` has `undoLastAction()` and `redoLastAction()` methods but neither `ActiveGameView` nor `ActiveGameViewForged` surfaces them. iOS convention is to support shake-to-undo or toolbar buttons — users have no way to discover this feature.

---

## 8. View Architecture

**Score: 9/10**

### What works
- **MVVM separation:** `PlayTabViewModel` and `ActiveGameViewModel` cleanly separate data/logic from views. `@Observable` + `@MainActor` — correct modern pattern.
- **Composable views:** `PlayTabView` breaks down into `playContent`, `gamesList`, `inProgressRow`, `completedRow`, `playHeader`, `emptyStateCard`, `sectionHeader` — good decomposition.
- **Loading wrapper:** `ActiveGameLoadingView` handles the UUID → ViewModel bridge cleanly.
- **Score history:** `ScoreHistory` with command pattern for undo/redo — well-architected.
- **Repository abstraction:** `GameRepositoryProtocol` with preview implementation — testable.
- **Debounced save:** 500ms debounce on auto-save prevents persistence thrashing during rapid score entry.
- **Environment usage:** Theme, navigation state, model context all flow through SwiftUI environment — correct.

### Issues
- **Two active game views** (`ActiveGameView` and `ActiveGameViewForged`) co-exist. Only `ActiveGameViewForged` is used in production (confirmed via `ActiveGameLoadingView`). The original `ActiveGameView` should be removed or explicitly marked as deprecated to avoid confusion.
- **Duplicate code** between the two views: scoreboard row rendering, action dock, score entry panel — significant overlap that complicates maintenance.

---

## Scoring Summary

| Category | Score | Notes |
|----------|-------|-------|
| Layout Hierarchy | 8/10 | Strong structure; minor padding gap and hardcoded panel width |
| Typography | 7/10 | Good token use in game views; ScoreEntryView bypasses WKSFont extensively |
| Color/Token Compliance | 8/10 | Palette access pattern correct; `.black` foreground and raw `.red` drift |
| Spacing Consistency | 8/10 | Token use strong; many sub-scale raw values (2, 4, 8pt) in ScoreEntryView |
| Accessibility | 9/10 | Excellent coverage; minor gaps in scroll hints and localization |
| Dark Mode | 9/10 | Fully theme-aware; `.black` foreground edge case |
| Platform Conventions | 9/10 | Standard iOS patterns throughout; hidden nav bar and missing undo UI |
| View Architecture | 9/10 | Clean MVVM with good separation; dead code from original ActiveGameView |
| **Overall** | **8.4/10** | |

---

## Priority Recommendations

### P0 — Fix Now
1. **Replace `.foregroundStyle(.black)` with `WKSPrimaryButtonStyle`** on the PlayTabView header/empty state buttons and ScoreEntryView submit button. This is both a token compliance and potential contrast issue.

### P1 — Next Sprint
2. **Migrate ScoreEntryView typography to `WKSFont`** — this is the file with the most brand drift. Every `.font(.subheadline)` should become `WKSFont.subheadline()` to get the `.rounded` design.
3. **Add `.padding(.top, WKSSpacing.small)` to `ActiveGameViewForged` scoreboard panel** (line 118) to match the breathing room in the original view.
4. **Surface undo/redo** in the active game UI — the capability exists in the ViewModel but is inaccessible to users.

### P2 — Backlog
5. **Remove `ActiveGameView.swift`** — it's dead code. `ActiveGameViewForged` is the production view.
6. **Make ScoreEntryView color dot use `@ScaledMetric`** instead of hardcoded 14pt frame.
7. **Add `xxSmall` (4pt) spacing token** if the pattern of sub-6pt gaps continues to grow — or document these as intentional micro-spacing.
8. **Move win condition progress bar accessibility label** through `Strings.*` for localization.
9. **Consider `NavigationSplitView`** for iPad layout instead of manual HStack+Divider.

---

## Files Reviewed

| File | Path |
|------|------|
| PlayTabView | `apps/Sources/Features/Home/PlayTabView.swift` |
| PlayTabViewModel | `apps/Sources/Features/Home/PlayTabViewModel.swift` |
| ActiveGameView | `apps/Sources/Features/Scoring/ActiveGame/ActiveGameView.swift` |
| ActiveGameViewForged | `apps/Sources/Features/Scoring/ActiveGame/ActiveGameViewForged.swift` |
| ActiveGameViewModel | `apps/Sources/Features/Scoring/ActiveGame/ActiveGameViewModel.swift` |
| ActiveGameLoadingView | `apps/Sources/Features/Scoring/ActiveGame/ActiveGameLoadingView.swift` |
| ScoreEntryView | `apps/Sources/Features/Scoring/ActiveGame/ScoreEntryView.swift` |
| RootView | `apps/Sources/App/RootView.swift` |
| WKS Design System Reference | `docs/projects/wks-design-system.md` |
