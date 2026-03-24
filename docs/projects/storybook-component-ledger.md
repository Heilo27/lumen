# StoryBook Component Ledger

**Project:** StoryBook (macOS component browser)
**Design System:** `SB*` tokens at `~/Development/StoryBook/Packages/ComponentKit/Sources/ComponentKit/Foundation/Tokens/`
**Component Library:** `~/Development/StoryBook/Packages/ComponentKit/Sources/ComponentKit/Components/`
**Component Manifest:** `~/Development/StoryBook/Packages/ComponentKit/COMPONENTS.md`
**Registration:** `ComponentKit.swift` → `registerAllComponents()`
**Last Updated:** 2026-03-24

> **Lumen reads this before designing any new screen in StoryBook.**
> Before writing a single line of SwiftUI, scan this ledger. Use existing `SB*` components
> and tokens exactly as defined. If something you need isn't here, add it to ComponentKit
> AND this ledger first — then use it.

---

## Tokens (Quick Reference)

| Decision | Token | Notes |
|----------|-------|-------|
| Primary action color | `SBColors.primary` | `Color.accentColor` — adapts to system |
| Secondary color | `SBColors.secondary` | `Color.secondary` |
| Destructive | `SBColors.destructive` | `Color.red` |
| App background | `SBColors.background` | `NSColor.windowBackgroundColor` |
| Card / panel surface | `SBColors.surface` | `NSColor.controlBackgroundColor` |
| Elevated (modal/popover) | `SBColors.surfaceElevated` | `NSColor.windowBackgroundColor` |
| Primary text | `SBColors.textPrimary` | `Color.primary` |
| Secondary text | `SBColors.textSecondary` | `Color.secondary` |
| Tertiary / placeholder | `SBColors.textTertiary` | `NSColor.tertiaryLabelColor` |
| Text on primary bg | `SBColors.onPrimary` | `.white` (hardcoded — dark accents assumed) |
| Border / separator | `SBColors.border` | `NSColor.separatorColor` |
| Border focused | `SBColors.borderFocused` | `Color.accentColor` |
| Hover state | `SBColors.hover` | `Color.primary.opacity(0.1)` |
| Pressed state | `SBColors.pressed` | `Color.primary.opacity(0.2)` |
| Disabled | `SBColors.disabled` | `Color.secondary.opacity(0.5)` |
| Success | `SBColors.success` | `Color.green` |
| Warning | `SBColors.warning` | `Color.orange` |
| Error | `SBColors.error` | `Color.red` |
| Info | `SBColors.info` | `Color.blue` |

**Spacing scale** (read `SBSpacing.swift` for full values):
`SBSpacing.xxs` → `xs` → `sm` → `ms` → `md` → `ml` → `lg` → `xl` → `xxl` → `xxxl`

**Radius** (read `SBRadius.swift`):
Semantic: `SBRadius.button`, `SBRadius.card`, `SBRadius.input`, `SBRadius.modal`, `SBRadius.avatar`
Scale: `.none` → `.xs` → `.sm` → `.md` → `.lg` → `.xl` → `.xxl` → `.full`

**Typography** (read `SBTypography.swift`):
Display, heading1–4, body, bodySmall, label, labelSmall, caption, code, button, buttonSmall, buttonLarge

---

## Components

### Buttons

| Component | File | Variants | When to Use |
|-----------|------|----------|-------------|
| `SBButton` | `Buttons/SBButton.swift` | `.primary` `.secondary` `.tertiary` `.destructive` × `.small` `.medium` `.large` + `isLoading` + `icon` | All tappable actions |
| `SBIconButton` | `Buttons/SBIconButton.swift` | Icon-only | Toolbar actions |

### Cards & Containers

| Component | File | Variants | When to Use |
|-----------|------|----------|-------------|
| `SBCard<Content>` | `Cards/SBCard.swift` | `.flat` `.raised` (elevation) | Content grouping, sections |

### Inputs

| Component | File | Variants | When to Use |
|-----------|------|----------|-------------|
| `SBTextField` | `Inputs/SBTextField.swift` | Optional icon support | Single-line text entry |
| `SBSearchBar` | `Inputs/SBSearchBar.swift` | Clear button built-in | Search interfaces |
| `SBToggle` | `Inputs/SBToggle.swift` | — | Boolean settings |

### Layout

| Component | File | Variants | When to Use |
|-----------|------|----------|-------------|
| `SBStack<Content>` | `Layout/SBStack.swift` | `.vertical` `.horizontal` + token spacing | Replace VStack/HStack |
| `SBListItem` | `Layout/SBListItem.swift` | leadingIcon, subtitle, trailing, chevron | List rows |
| `SBDivider` | `Layout/SBDivider.swift` | `.horizontal` `.vertical` + optional label | Section separators |

### Feedback & Indicators

| Component | File | Variants | When to Use |
|-----------|------|----------|-------------|
| `SBBadge` | `Feedback/SBBadge.swift` | `.default` `.error` + count or dot | Count indicators, status |
| `SBEmptyState` | `Feedback/SBEmptyState.swift` | icon + title + body + optional action | Empty lists, error placeholders |

---

## Visual Decisions Log

| Decision | Choice | Rationale | First Used |
|----------|--------|-----------|------------|
| Button corner radius | `SBRadius.button` (semantic token) | Defined by theme — don't hardcode | SBButton.swift |
| Card elevation | `.raised` = light shadow, `.flat` = border | Flat for list context, raised for standalone | SBCard.swift |
| List separator | `SBDivider()` | Never manual `Divider()` | SBListItem |
| Disabled opacity | `0.5` on component | Defined by `SBColors.disabled` | SBButton.swift |
| Focus border | `SBColors.borderFocused` = accentColor | HIG compliant | SBTextField |
| macOS platform | `NSColor` system colors | No hardcoded hex — respects appearance | SBColors.swift |

---

## Extraction Log

*(Populated as new components are created.)*

| Date | Component | Category | Added To ComponentKit | Stories File | Registered in ComponentKit.swift |
|------|-----------|----------|-----------------------|--------------|----------------------------------|
| — | — | — | — | — | — |

---

## Rules for StoryBook

- **macOS 14.0+ only** — no iOS target for the browser app itself
- **Respect system accent color** — `SBColors.primary = Color.accentColor` — never hardcode
- **Menu bar and keyboard shortcuts** — every major action needs one
- **Dark mode required** — all components use adaptive NSColor system colors
- **No hardcoded hex values** — all colors through SBColors enum
- **SB prefix mandatory** — every component in ComponentKit carries this prefix
- **One component per file** — keep it organized; +Stories.swift is separate
- **Register in `registerAllComponents()`** — required for StoryBook browser discovery
