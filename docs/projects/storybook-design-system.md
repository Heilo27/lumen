# StoryBook Design System Reference

Component-first macOS app for Swift component catalogs and visual development tooling.
**Project path:** `~/Documents/Development/StoryBook`

## Quick Rule

Before any design work on StoryBook, read this file. Design tokens live in
`Packages/ComponentKit/Sources/ComponentKit/Foundation/`. Never invent values.

---

## Import

```swift
import ComponentKit
```

---

## Color Tokens (`SBColors`)

**Source:** `Packages/ComponentKit/Sources/ComponentKit/Foundation/Theme/SBColors.swift`

| Token | Usage |
|-------|-------|
| `SBColors.primary` | Primary interactive elements, buttons |
| `SBColors.secondary` | Secondary elements |
| `SBColors.destructive` | Destructive actions |
| `SBColors.background` | App background |
| `SBColors.surface` | Card/panel backgrounds |
| `SBColors.text` | Primary text |
| `SBColors.success` | Success states |
| `SBColors.warning` | Warning states |

> **Lumen:** Read the actual `SBColors.swift` source for exact values before specifying.
> Never use `Color.white`, `Color.blue`, `.yellow`, etc. — always map to the token above.

---

## Spacing Tokens (`SBSpacing`)

**Source:** `Packages/ComponentKit/Sources/ComponentKit/Foundation/Tokens/SBSpacing.swift`

| Token | Usage |
|-------|-------|
| `SBSpacing.xxs` | Tightest spacing |
| `SBSpacing.xs` | Extra small |
| `SBSpacing.sm` | Small |
| `SBSpacing.ms` | Medium-small |
| `SBSpacing.md` | Default padding (approx 16pt) |
| `SBSpacing.ml` | Medium-large |
| `SBSpacing.lg` | Large sections |
| `SBSpacing.xl` | Extra large |
| `SBSpacing.xxl` | Maximum |

> Never use `.padding(8)`, `.padding(12)`, `.padding(16)` etc. Use `SBSpacing` tokens.

---

## Radius Tokens (`SBRadius`)

**Source:** `Packages/ComponentKit/Sources/ComponentKit/Foundation/Tokens/SBRadius.swift`

| Token | Usage |
|-------|-------|
| `SBRadius.sm` | Small radius (replaces 4-6pt) |
| `SBRadius.md` | Default radius (replaces 8pt) |
| `SBRadius.lg` | Large radius (replaces 12pt) |
| `SBRadius.xl` | Extra large (full pill or modal) |

---

## Typography Tokens (`SBTypography`)

**Source:** `Packages/ComponentKit/Sources/ComponentKit/Foundation/Theme/SBTypography.swift`

> Read source for full list. Use these instead of `.font(.caption)`, `.font(.headline)` etc.

---

## Shadow Tokens (`SBShadow`)

**Source:** `Packages/ComponentKit/Sources/ComponentKit/Foundation/Tokens/SBShadow.swift`

---

## Available Components (11 stable)

**Source of truth:** `Packages/ComponentKit/COMPONENTS.md`
**Component source:** `Packages/ComponentKit/Sources/ComponentKit/Components/`

| Component | Category | Use Instead Of |
|-----------|----------|----------------|
| `SBButton(label, style:) { action }` | Buttons | Bare `Button` |
| `SBIconButton(systemImage:) { action }` | Buttons | Icon-only buttons |
| `SBCard { content }` | Cards | Manual `RoundedRectangle` backgrounds |
| `SBTextField(placeholder, text:)` | Inputs | `.textFieldStyle(.roundedBorder)` |
| `SBSearchBar(text:)` | Inputs | `.searchable()` overlay components |
| `SBToggle(label, isOn:)` | Inputs | Bare `Toggle` |
| `SBStack(axis:) { content }` | Layout | Manual `VStack/HStack` with default spacing |
| `SBListItem(title:, subtitle:)` | Layout | Manual HStack rows |
| `SBDivider()` | Layout | `Divider()` |
| `SBBadge(text:, style:)` | Feedback | Manual capsule badge views |
| `SBEmptyState(title:, message:)` | Feedback | `ContentUnavailableView` or manual empty states |

---

## Component-First Rule

```
Need UI? → Check Packages/ComponentKit/COMPONENTS.md → Exists? → Use it
                                                          ↓
                                                       Doesn't exist? → Add to ComponentKit → Then use it
```

New components must:
1. Be created in `Packages/ComponentKit/Sources/ComponentKit/Components/`
2. Use design tokens (no hardcoded values)
3. Have `SB` prefix
4. Have a `+Stories.swift` file with Storyable conformance
5. Be added to `COMPONENTS.md`

---

## Platform

- **macOS 14.0+** only (no iOS target for the app itself)
- SwiftUI throughout — no AppKit unless necessary
- Respect system accent color
- Menu bar and keyboard shortcuts expected
- Dark mode support required

---

## What StoryBook Is

StoryBook is NOT a visual editor (not like Sketch or Interface Builder).
StoryBook IS a component catalog / Storybook.js-equivalent for Swift. It:
- Auto-discovers SwiftUI `#Preview` macros via SwiftSyntax
- Provides a 3-column browser: Sidebar (list) / Canvas (preview) / Inspector (properties)
- Runs visual regression tests between baseline screenshots
- Audits accessibility compliance
- Tracks component preview coverage

---

*Last updated: 2026-02-24*
