# WKS Component Library Index

Quick reference for the Design Forge generator. Prefer these existing components over custom implementations.

## Components

| Component | Purpose | Key Params | When to Use |
|-----------|---------|------------|-------------|
| `WKSScoreboardRow` | Ranked player score row | `rank`, `playerName`, `playerColor`, `score`, `isCurrentPlayer` | Scoreboards, standings, leaderboards |
| `WKSEmptyStateView` | No-data state with icon, title, action | `title`, `systemImage`, `description`, `actionTitle?`, `action?` | Any screen that can be empty |
| `WKSStreakBadge` | Consecutive win/streak counter | `count`, `color?`, `accessibilityLabelFormat?` | Active games, stats |
| `WKSPlayerChip` | Compact pill: color dot + name | `name`, `color`, `isSelected` | Player selection, inline mentions |
| `WKSToolCard` | Card with tinted icon, name, description | `name`, `systemImage`, `description`, `tint` | Tool grids, feature cards |
| `WKSNumberPad` | Large-target score entry pad | `configuration?`, `actionStyle?`, `onValueChange?`, `onSubmit?` | Score input screens |
| `CelebrationView` | Confetti particle overlay | `colors`, `duration?`, `onComplete?` | Game completion, achievements |

## Card & Surface Modifiers

| Modifier | Effect | When to Use |
|----------|--------|-------------|
| `.wksCard()` | Solid card: surface bg, stroke, shadow, medium padding, large radius | Primary content containers |
| `.wksGlassCard()` | Frosted glass: ultraThinMaterial bg, soft shadow | Secondary/info containers, banners |

## Button Styles

| Style | Effect | When to Use |
|-------|--------|-------------|
| `WKSPrimaryButtonStyle()` | Accent bg, gradient overlay, 52pt height, full width | Primary CTA (1 per screen) |
| `WKSSecondaryButtonStyle()` | Muted bg, accent text, 44pt height, full width | Secondary actions |

## Touch & Layout Modifiers

| Modifier | Effect | When to Use |
|----------|--------|-------------|
| `.minimumTouchTarget()` | Expands tap area to 44pt, scales with Dynamic Type | All interactive elements |

## Animation Modifiers

| Modifier | Effect | When to Use |
|----------|--------|-------------|
| `.scoreChangeEffect(score:)` | Scale + color flash on score change | Live scoreboards |
| `.rankChangeEffect(rank:highlightColor:)` | Slide-up + highlight on rank improvement | Live scoreboards |
| `.podiumReveal(rank:totalPlayers:)` | Staggered reveal by rank (medals first) | Game complete standings |
| `.celebrationOverlay(isPresented:colors:duration:)` | Confetti burst | Game completion |
| `.conditionalAnimation(_:value:)` | Animation that respects Reduce Motion | Any animated element |
| `.conditionalTransition(_:)` | Transition that respects Reduce Motion | Insertions/removals |

## Theme System

**Access:** `@Environment(\.wksTheme) private var theme` → `theme.palette`

**Palette properties:**

| Property | Purpose |
|----------|---------|
| `accent` | Primary interactive color (dynamic light/dark) |
| `accentWarm` | Secondary warm accent |
| `background` | App background |
| `surface` | Card/container backgrounds |
| `surfaceMuted` | Muted container backgrounds |
| `stroke` | Border strokes |
| `shadow` | Drop shadows |

**Themes:** `mintMango` (default), `berryApricot`, `oceanCitrus`

## Typography

All use `.rounded` design. Access via `WKSFont.<style>(<weight>)`.

| Method | Default Weight | Use For |
|--------|---------------|---------|
| `display(_ size:)` | `.bold` | Hero numbers (custom size) |
| `largeTitle()` | `.bold` | Rarely — nav titles handle this |
| `title()` | `.semibold` | Section titles, prominent labels |
| `title2()` | `.semibold` | Secondary titles |
| `title3()` | `.regular` | Tertiary titles, large body |
| `headline()` | `.semibold` | Card titles, row labels |
| `body()` | `.regular` | Body text, descriptions |
| `subheadline()` | `.regular` | Supporting text |
| `caption()` | `.regular` | Metadata, timestamps |
| `caption2()` | `.regular` | Smallest text |

## Spacing & Radius

**WKSSpacing:** `xSmall=6`, `small=10`, `medium=16`, `large=24`, `xLarge=32`
**WKSRadius:** `small=12`, `medium=16`, `large=22`

## Scaled Dimensions

For Dynamic Type: `@ScaledMetric private var size = ScaledDimension.<name>`

| Name | Base Value | Use For |
|------|-----------|---------|
| `avatarSmall` | 32 | Small icons |
| `avatarMedium` | 44 | Medium icons, minimum touch target |
| `avatarLarge` | 64 | Large icons, hero elements |
| `minimumTouchTarget` | 44 | Touch target reference |

## Background

`WKSBackground()` — Layered gradient + procedural texture. Use as ZStack bottom layer. Ignores safe area.

## Accessibility IDs

Design system IDs use `designSystem.` prefix. App-level IDs use feature prefixes (`play.`, `gameSetup.`, `scoring.`, etc.). Check `AccessibilityID` enum in the app's Core/Accessibility/ for available identifiers.
