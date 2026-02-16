# HTW macOS Design Review — Feb 14, 2026

Systematic review of HideTheWord macOS app against Apple HIG and best-in-class macOS app patterns.

## Summary

The app is functional and the sidebar restructure (Phase 1-5) is a major improvement over the iOS-tab-bar layout. But it still reads as "iOS Catalyst" rather than "native macOS." The issues fall into three categories: **iOS patterns leaking to macOS**, **density/spacing mismatch**, and **missing macOS-native affordances**.

---

## Critical Issues (Ship-blockers)

### C1. Practice view is 100% iOS layout
**Files:** `FlashcardModeCard.swift`, `MacPracticeView.swift`, `PracticeView.swift`

The Practice detail pane uses shared iOS components without macOS adaptation:
- 48pt icon squares with rounded corners and gradient fills = iOS app icon aesthetic
- `chevron.right` on every row = iOS UITableViewCell disclosure indicator
- `HTWCard` glass wrappers with generous padding = iOS card design
- Touch-target row height (~64pt) = iOS minimum, 2x what macOS needs

**Fix:** Create `MacPracticeCard` — compact row with inline SF Symbol (no background), title + subtitle on same line where possible, no chevrons. Or use a LazyVGrid for a mode-picker grid (like Xcode's template chooser).

### C2. No `InspectorCommands` registered
**File:** `HideTheWordApp.swift`

Missing standard keyboard shortcut registration. The Cmd+Option+I shortcut works via custom `.onKeyPress` but doesn't appear in menu bar. HIG: "All toolbar commands must also appear in menu bar."

**Fix:** Add `.commands { InspectorCommands() }` to the App scene.

### C3. Study set switcher at sidebar bottom edge
**File:** `SidebarView.swift:156`

HIG explicitly: "Avoid critical info/actions at the bottom of sidebar — users often hide the bottom edge of windows." The study set switcher is the most important navigation context, and it's at the very bottom where users routinely hide it behind the Dock.

**Fix:** Move the study set indicator to the sidebar top — either integrate with `SidebarStatusHeader` or place it just below as a second `safeAreaInset(edge: .top)` element.

---

## High-Priority Issues (Visual quality)

### H1. Disclosure chevrons throughout
**Files:** `FlashcardModeCard.swift:37`, `UnifiedStackPicker.swift:77,106,141`

10+ instances of `Image(systemName: "chevron.right")` in macOS-visible views. This is the iOS navigation indicator. macOS doesn't use disclosure chevrons for action triggers — clicking the row is the action.

**Fix:** Wrap all `chevron.right` usage in `#if os(iOS)` or remove from macOS rendering path.

### H2. HTWBackground may interfere with sidebar vibrancy
**File:** `HTWBackground.swift`

The gradient uses `Color(nsColor: .windowBackgroundColor)` which is correct, but applying a `LinearGradient` with accent opacity on top may fight the system's sidebar vibrancy compositing. The detail pane should use system materials where possible.

**Fix:** Test with `NSVisualEffectView` / `.background(.ultraThinMaterial)` instead of custom gradient on macOS. Keep `HTWBackground` for iOS only.

### H3. Sidebar "New Stack..." is a navigable list item
**File:** `SidebarView.swift:73-75`

"New Stack..." is tagged as `SidebarSelection.createStack`, meaning it gets selection highlight and changes the detail pane. Actions shouldn't be selectable list items. In Bear/Things 3, the "+" is a toolbar button.

**Fix:** Make "New Stack..." a `Button` that posts `.newStackRequested` notification (which already exists and triggers a popover in the plan). Remove `.tag()` so it doesn't participate in selection.

### H4. Settings General tab is 90% empty space
**File:** `MacSettingsView.swift`

The General tab has exactly 2 controls (Display Name, Scripture Font) in a 600x450 frame. This looks broken — huge void below.

**Fix:** Either add more settings to General (daily goal target, notification preferences, appearance) or reduce frame to `(width: 500, height: 350)` and let tabs resize the window.

### H5. "1 days" pluralization bug
**File:** `MacSettingsView.swift` (Statistics tab), `SidebarStatusHeader.swift`

The Statistics tab shows "1 days" instead of "1 day". Visible in screenshot.

**Fix:** Use proper pluralization: `"\(streak.currentStreak) day\(streak.currentStreak == 1 ? "" : "s")"` — check if already present in SidebarStatusDetail (it is, line 155), so the bug may be in StatisticsSettingsTab display only.

---

## Medium-Priority Issues (Polish)

### M1. Inspector uses too many dividers
**File:** `VerseInspectorPanel.swift`

Five `Divider()` calls between sections (reference, text, mastery, stacks, actions). Native macOS inspectors (Xcode, Keynote) use section spacing and headers, not heavy dividers between every section.

**Fix:** Remove dividers. Use `VStack(spacing: 20)` with section headers as visual separators.

### M2. Inspector action buttons are iOS-sized
**File:** `VerseInspectorPanel.swift:233-269`

Full-width `.bordered` buttons for "Mark as Learned," "Copy Reference," "Copy Text." This is iOS action button layout. macOS inspectors use smaller, text-labeled buttons or segmented controls.

**Fix:** Use `.controlSize(.small)` on inspector buttons. Consider making "Copy Reference" and "Copy Text" a single segmented picker or just context menu items (they're already in the context menu).

### M3. Stack verse list section header is redundant
**File:** `MacStackDetailView.swift:192`

Section header shows "X verses" but this count is already visible in the sidebar badge next to the stack name.

**Fix:** Remove the section header, or move it into the toolbar subtitle area.

### M4. Missing `backgroundExtensionEffect()`
**Whole app**

HIG for Liquid Glass: "Content should extend beneath the sidebar using `backgroundExtensionEffect()` to reinforce the floating appearance." Not present anywhere in the codebase.

**Fix:** Add `.backgroundExtensionEffect()` to the detail view content so it extends under the sidebar's Liquid Glass layer.

### M5. `HTWTheme.Spacing` shared between iOS and macOS
**File:** `HTWTheme.swift` (shared)

Spacing constants like `.section`, `.horizontal`, `.interCard` are tuned for iOS touch targets. macOS needs tighter spacing throughout.

**Fix:** Make spacing platform-conditional:
```swift
static let section: CGFloat = {
    #if os(macOS)
    return 16
    #else
    return 24
    #endif
}()
```

### M6. Practice "Quick Drills" cards are oversized
**Screenshot observation**

The 2x2 Quick Drills grid uses cards with large icons and generous padding. On macOS with a 1296pt-wide window, these should be more compact — perhaps a horizontal strip of 4 items instead of a 2x2 grid.

**Fix:** Use a single-row `LazyHGrid` or `HStack` for Quick Drills on macOS, with smaller icon + label layout.

---

## Low-Priority Issues (Nice-to-have)

### L1. No drag-and-drop from sidebar stacks to practice
HIG: "Consider supporting drag-and-drop between panes for moving content." Could drag a stack to the practice area to start a session.

### L2. No hover tooltip on sidebar status header
The compact progress ring is dense. A tooltip on hover explaining "68 of 516 verses learned" would help discoverability.

### L3. Toolbar inspector toggle should use `sidebar.trailing` symbol
**File:** `MainMacView.swift:158`

Currently uses `sidebar.trailing` — this is correct. Verified.

### L4. Missing Cmd+Shift+R for "Repeat last session"
Plan Phase 5.3 specified this shortcut but it wasn't implemented.

### L5. Study view inline search field styling
The inline `TextField` for macOS search may not match the native `.searchable()` appearance. Should verify it looks correct.

---

## Prioritized Fix Order

1. **C1** — Practice view macOS layout (biggest visual impact)
2. **C3** — Study set switcher position (HIG violation, usability)
3. **H1** — Remove iOS chevrons (quick win, big visual improvement)
4. **H3** — Fix "New Stack..." interaction model
5. **H4** — Settings sizing
6. **H5** — Pluralization bug
7. **C2** — InspectorCommands
8. **M1-M2** — Inspector polish
9. **M4** — backgroundExtensionEffect
10. **M5** — Platform-conditional spacing
11. **M3, M6** — Stack header, drill layout
12. **L1-L5** — Nice-to-haves

---

## Reference Apps for Comparison

| App | Pattern Worth Studying |
|-----|----------------------|
| Bear | Sidebar density, editor-first, no wasted space |
| Things 3 | Sidebar sections, inline creation, keyboard shortcuts |
| Craft | Inspector integration, rich content in lists |
| Xcode | Inspector panel layout, compact controls, toolbar zones |
| Apple Notes | NavigationSplitView reference implementation |
