# HTW macOS Design Critique

**Date:** 2026-02-13
**Reviewer:** Jarvis
**Subject:** Hide The Word — macOS app design quality assessment
**Verdict:** The macOS app is an iOS app in a trench coat. It needs a ground-up rethink of navigation, chrome, and interaction patterns to feel like a real Mac app.

---

## Executive Summary

HTW is a well-crafted iOS app that happens to compile for macOS. Nearly every design decision — navigation, layout, controls, windowing, information architecture — follows iOS conventions. The macOS adaptations amount to `#if os(macOS)` frame constraints and a single platform-specific file. The result is an app that feels foreign on a Mac: oversized touch targets, card-based mobile layouts, bottom tab navigation, no real toolbar, a nearly empty menu bar, and settings buried in a "Profile" tab instead of a proper Preferences window.

This isn't about polish — it's structural. The app violates fundamental macOS HIG principles at every level.

---

## What Good macOS Design Looks Like

Before cataloging problems, here's the standard we're measuring against (from Apple HIG and exemplar Mac apps like Mail, Notes, Finder, Things, Craft):

### Core Principles
1. **Sidebar-driven navigation.** macOS apps use a leading sidebar for top-level navigation, not a bottom tab bar. Sidebars float above content in Liquid Glass and support collapsing/expanding.
2. **Toolbar for frequent actions.** The toolbar sits at the top of the window frame with buttons for common actions. Users can customize it. Items are also available in the menu bar.
3. **Complete menu bar.** Every command should be in the menu bar. Standard menus (File, Edit, View, Window, Help) with standard keyboard shortcuts.
4. **Settings window.** Preferences live in a dedicated Settings window (Cmd+,), not buried in content views.
5. **Information density.** Mac users sit 1-3 feet from the screen and use precise input (mouse/trackpad). Controls can be smaller and more densely packed than on iOS.
6. **Multi-window support.** People work with multiple windows, resize them freely, and expect content to adapt. Opening content in a new window is natural.
7. **Keyboard-first.** Power users navigate entirely by keyboard. Shortcuts for everything.
8. **Native controls.** Standard macOS buttons, segmented controls, popup menus, popovers, inspectors. Not custom capsule buttons and card grids.
9. **Split views with inspectors.** Detail views often appear as a trailing inspector pane, not a sheet or full-screen modal.
10. **Avoid modality.** macOS has the screen real estate to show things side by side. Sheets should be rare, not the default interaction pattern.

---

## Issue Catalog

### 1. Navigation: Tab Bar Instead of Sidebar

**Severity: Critical**

`MainTabView.swift` uses a `TabView` with 5 tabs (Home, Practice, Study, Stacks, Profile). On iOS, this renders as a familiar bottom tab bar. On macOS, SwiftUI renders this as a macOS-style tab view — but it's still fundamentally wrong for a Mac app.

**What HTW does:**
```swift
TabView(selection: $navigationState.selectedTab) {
    Tab("Home", systemImage: "house.fill", value: .home) { HomeView() }
    Tab("Practice", systemImage: "checkmark.circle.fill", value: .practice) { PracticeView() }
    // ...
}
```

**What it should do:** `NavigationSplitView` with a sidebar listing sections, a content area for lists (stacks, verses), and a detail area for focused content. This is the canonical Mac app pattern.

**Impact:** The app immediately looks and feels like an iPad app. Mac users expect to see a sidebar, not tabs.

---

### 2. Menu Bar: Nearly Empty

**Severity: Critical**

The app defines a single custom `CommandMenu("View")` with 4 tab-switching shortcuts.

**What's missing:**
- **File menu:** No New Stack, Import Stack, Export Stack commands
- **Edit menu:** No standard editing commands surface
- **View menu:** Should include Show/Hide Sidebar, zoom controls, filter toggles — not just tab switching
- **Window menu:** No window management commands (though system provides some)
- **Help menu:** Nothing
- **App-specific menus:** No "Practice" or "Study" menu with relevant commands
- **Standard shortcuts:** No Cmd+N (new stack), Cmd+F (search/find), Cmd+, (settings)

**Apple HIG says:** "Make every toolbar item available as a command in the menu bar" and "Provide app-specific menus for custom commands. People look in the menu bar when searching for app-specific commands."

**Impact:** A Mac user who goes to the menu bar to learn what the app can do sees... almost nothing. The app appears feature-poor despite being feature-rich.

---

### 3. No Settings/Preferences Window

**Severity: High**

There is no `Settings` scene in the app. Settings are buried inside the Profile tab as a scrollable list of card-styled buttons. On macOS, users expect Cmd+, to open a dedicated Preferences window.

**What HTW does:** Settings (font selection, study set browsing, iCloud sync, data refresh) are cards in ProfileView's `SettingsSection`.

**What it should do:** A `Settings` scene with standard macOS preferences layout — either a sidebar-driven or toolbar-driven preferences window. Font, sync, data management, and general preferences.

**Impact:** Settings are undiscoverable. Mac users will never look in a "Profile" tab for preferences.

---

### 4. No Real Toolbar

**Severity: High**

The only toolbar usage across the entire app is `HTWStudySetMenu` placed in `.navigation` and occasional `.confirmationAction` items. There are no toolbar buttons for frequent actions.

**Missing toolbar actions:**
- Start Practice / New Session
- Search (quick access)
- Create Stack
- Filter controls
- Study Set switcher (should be more prominent)

**Apple HIG says:** "A toolbar provides convenient access to frequently used commands, controls, navigation, and search."

**Impact:** The app's most important actions (start a practice session, create a stack, search verses) require navigating through cards and sheets instead of being one click away in the toolbar.

---

### 5. Sheets for Everything / Excessive Modality

**Severity: High**

The app presents nearly every secondary interaction as a sheet:
- Study Set Picker → sheet
- Study Set Enrollment Browser → sheet
- Study Set Creator → sheet
- Stack Import Preview → sheet
- Stack Picker → sheet
- Font Selection → sheet
- Enrolled Study Sets → sheet
- Duplicate Cleanup → sheet
- Practice Sessions → sheet (macOS) / fullScreenCover (iOS)
- Focused Verse View → sheet (macOS) / fullScreenCover (iOS)
- Edit Display Name → sheet

**Count: 11+ different sheet presentations** from the main navigation alone.

**What it should do:** On macOS, many of these should be:
- **Inline navigation** (push onto the NavigationSplitView content or detail column)
- **Inspector panels** (verse detail, stats)
- **Separate windows** (practice sessions)
- **Popovers** (quick pickers, study set switching)
- **Standard dialogs** (confirmations)

**Impact:** The app feels claustrophobic and modal. Mac users expect to see content side by side, not buried under layers of sheets.

---

### 6. Mobile-First Design System

**Severity: High**

The entire HTWTheme is designed for iOS:

| Token | Value | macOS Standard |
|-------|-------|----------------|
| `minTouchTarget` | 44pt | ~22-28pt for click targets |
| `cardRadius` | 16pt | 8-12pt more typical |
| `horizontal` margins | 16pt | List insets, not card margins |
| `cardPadding` | 16pt | Tighter on Mac |
| Typography scale | Mobile-optimized | Mac uses smaller text |
| Button style | Custom capsule buttons | Standard macOS buttons |
| Cards | Material-backed rounded rects | Standard list rows / group boxes |
| Filter chips | Custom capsule toggles | Segmented controls / popup menus |

**Specific violations:**
- `HTWCard` with `.ultraThinMaterial` everywhere — this creates an iOS "frosted glass" look that's not native on macOS
- 44pt minimum touch targets on all interactive elements — wastes space on a precision-input platform
- Capsule-shaped "Choose Study Set" buttons instead of standard `Button("Choose Study Set") {}`
- Custom `HTWFilterChip` capsules instead of `Picker` with `.segmented` style
- `HTWProgressRing` and `HTWStreakBadge` at mobile sizes
- `HTWBackground` gradient backgrounds — Mac apps use standard window backgrounds

---

### 7. Cards Instead of Native Lists

**Severity: Medium-High**

Every section of every screen wraps content in `HTWCard` — a custom rounded rectangle with material background. This creates the "stack of cards" mobile aesthetic.

**Examples:**
- Profile header → card
- Goals → cards
- Recent activity → cards
- Statistics → card grid
- Settings → cards that look like buttons
- Verses → cards in a list

**What macOS does:** Standard `List` with grouped sections, standard `Form` for settings, standard sidebar items. Content uses the window background, not layered materials.

**Impact:** The app looks like a blown-up iPhone app. The card metaphor adds visual noise and takes up space without adding clarity.

---

### 8. Missing Keyboard Navigation

**Severity: Medium**

Beyond Cmd+1-4 for tab switching:
- No Cmd+N for new stack
- No Cmd+F for search (uses .searchable, which does support Cmd+F on macOS — this one is partially handled)
- No Cmd+, for preferences
- No Cmd+R for refresh
- No arrow key navigation through verses
- No Enter/Return to open focused view
- No Escape to dismiss (sheets handle this, but in-view modals don't)
- No Cmd+Delete to remove learned verse status

**Impact:** Power users — who are typically Mac users — can't work efficiently.

---

### 9. Window Management

**Severity: Medium**

- Single `WindowGroup`, no secondary window types
- No `Settings` scene
- No ability to open a practice session in a separate window (should be possible — user might want to reference the Study tab while practicing)
- Default size 800×700 with minimum 500×600 is reasonable but limiting for a content-heavy app
- No support for full-screen mode adaptations

**Impact:** The app can't participate in macOS multitasking workflows.

---

### 10. iOS Idioms That Don't Translate

**Severity: Medium**

- **`.presentationDetents([.medium, .large])`** — iOS half-sheet sizes, ignored on macOS. Used in Study Set Switcher, Edit Display Name, Duplicate Cleanup.
- **`.navigationBarTitleDisplayMode(.inline)`** — iOS-only, guarded with `#if os(iOS)`. No equivalent macOS title strategy.
- **`.fullScreenCover` → `.sheet` fallback** — Practice sessions and focused verse view use `fullScreenCover` on iOS but fall back to sheets on macOS. Sessions should be separate windows on Mac.
- **Swipe-to-mark-learned** — Only accessible via gesture. Mac users need right-click context menus and keyboard shortcuts for the same actions.
- **`openAppSettings()`** — iOS-only, hidden with `#if os(iOS)`. But there's no macOS equivalent to manage the same settings.

---

### 11. Missing macOS Interactions

**Severity: Medium**

- **Hover states:** Only filter chips have `.onHover`. Cards, buttons, list items lack hover feedback.
- **Right-click/context menus:** Verse cards have a context menu for mark/unmark learned. But stacks, study sets, sessions, and most other interactive elements lack them.
- **Drag and drop:** No support for dragging verses between stacks, reordering, or drag-to-add.
- **Double-click to open:** Standard Mac pattern for opening detail views — not implemented.

---

### 12. The One macOS-Specific File

**Severity: Informational**

`StackCreatorView+macOS.swift` (570 lines) is the only dedicated macOS view file. It contains 7 macOS-specific components for stack creation, using `Form`, segmented pickers, and `nsColor` references. This file actually shows what macOS adaptation should look like — but it's the only one. The other ~138 Swift files are shared with zero macOS adaptation beyond `#if os(macOS)` frame constraints.

---

## Summary of Violations by HIG Section

| HIG Principle | Status | Notes |
|---|---|---|
| Sidebar navigation | Missing | Uses TabView |
| Toolbar | Missing | Only study set menu |
| Menu bar completeness | Failing | 1 custom menu, 4 items |
| Settings/Preferences window | Missing | Buried in Profile tab |
| Window management | Minimal | Single window, no Settings scene |
| Information density | Failing | iOS-sized targets and spacing |
| Keyboard navigation | Minimal | Only tab switching |
| Standard controls | Failing | Custom everything |
| Multi-window support | Missing | No separate windows |
| Avoid excess modality | Failing | 11+ sheet presentations |
| Hover states | Mostly missing | Only on filter chips |
| Context menus | Partial | Only on verse cards |
| Drag and drop | Missing | None |

---

## Recommendation

This isn't a "fix a few things" situation. The macOS app needs a structural redesign:

1. **Replace TabView with NavigationSplitView + sidebar** — This is the single most impactful change.
2. **Add a proper toolbar** with primary actions.
3. **Build out the menu bar** with all commands and keyboard shortcuts.
4. **Create a Settings window** and move all preferences there.
5. **Open sessions in separate windows** instead of sheets.
6. **Use inspectors/panels** for verse details instead of sheets.
7. **Create a macOS spacing/sizing variant** in the theme that uses appropriate Mac density.
8. **Replace custom controls** with standard macOS controls where possible.
9. **Add hover, double-click, drag-and-drop, and full keyboard nav**.
10. **Support multiple windows** for parallel workflows.

This is a significant effort. It's not a weekend project — it's an architectural change to the view layer. The data layer, models, and business logic are platform-agnostic and can be reused entirely.

---

*This review is based on code inspection. Visual verification via build + screenshot would strengthen specific findings.*
