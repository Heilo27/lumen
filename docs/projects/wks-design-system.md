# WKS Design System Reference

Complete specification for the Who's Keeping Score design system. Extracted from the production codebase.

## Theme System

### Access Pattern

```swift
@Environment(\.wksTheme) private var theme
let palette = theme.palette
```

### Available Themes

The system provides three theme variants, each with distinct color palettes for light and dark modes:

| Theme Selection | Display Name | RGB Values (Light / Dark) |
|----------------|--------------|---------------------------|
| `mintMango` | Marquee Glow | Magenta/Cyan accent pair |
| `berryApricot` | Sorcerer Ember | Orange/Yellow accent pair |
| `oceanCitrus` | Pin-Bot Split | Blue/Pink accent pair |

**Default theme:** `berryApricot`

### Background Style Options

```swift
@Environment(\.wksBackgroundStyle) private var backgroundStyle
```

- `.proceduralGrid` - Grid texture with subtle radial accents
- `.hybrid` - Grid + noise texture (default)

## Color Palette

All colors are dynamic, adapting to light/dark appearance automatically.

### Mint Mango (Marquee Glow)

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `accent` | `rgb(0.82, 0.00, 0.43)` | `rgb(1.00, 0.30, 0.62)` | Primary interactive elements |
| `accentWarm` | `rgb(0.00, 0.78, 0.90)` | `rgb(0.40, 0.93, 1.00)` | Secondary accent, highlights |
| `background` | `rgb(0.97, 0.97, 0.98)` | `rgb(0.05, 0.05, 0.06)` | App background |
| `surface` | `rgb(1.00, 1.00, 1.00)` | `rgb(0.11, 0.11, 0.12)` | Card backgrounds |
| `surfaceMuted` | `rgb(0.94, 0.94, 0.96)` | `rgb(0.16, 0.16, 0.18)` | Secondary surfaces |
| `stroke` | `rgba(0, 0, 0, 0.08)` | `rgba(1, 1, 1, 0.08)` | Border strokes |
| `shadow` | `black @ 0.18 opacity` | (same) | Drop shadows |

### Berry Apricot (Sorcerer Ember)

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `accent` | `rgb(0.76, 0.25, 0.05)` | `rgb(0.98, 0.45, 0.14)` | Primary interactive elements |
| `accentWarm` | `rgb(0.98, 0.80, 0.08)` | `rgb(0.99, 0.88, 0.28)` | Secondary accent, highlights |
| `background` | `rgb(0.98, 0.97, 0.98)` | `rgb(0.06, 0.05, 0.07)` | App background |
| `surface` | `rgb(1.00, 1.00, 1.00)` | `rgb(0.12, 0.11, 0.13)` | Card backgrounds |
| `surfaceMuted` | `rgb(0.95, 0.94, 0.96)` | `rgb(0.17, 0.16, 0.19)` | Secondary surfaces |
| `stroke` | `rgba(0, 0, 0, 0.08)` | `rgba(1, 1, 1, 0.08)` | Border strokes |
| `shadow` | `black @ 0.18 opacity` | (same) | Drop shadows |

### Ocean Citrus (Pin-Bot Split)

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `accent` | `rgb(0.11, 0.31, 0.85)` | `rgb(0.38, 0.65, 0.98)` | Primary interactive elements |
| `accentWarm` | `rgb(0.96, 0.25, 0.37)` | `rgb(0.98, 0.44, 0.52)` | Secondary accent, highlights |
| `background` | `rgb(0.96, 0.97, 0.98)` | `rgb(0.05, 0.06, 0.07)` | App background |
| `surface` | `rgb(1.00, 1.00, 1.00)` | `rgb(0.12, 0.12, 0.14)` | Card backgrounds |
| `surfaceMuted` | `rgb(0.93, 0.94, 0.96)` | `rgb(0.18, 0.18, 0.20)` | Secondary surfaces |
| `stroke` | `rgba(0, 0, 0, 0.08)` | `rgba(1, 1, 1, 0.08)` | Border strokes |
| `shadow` | `black @ 0.18 opacity` | (same) | Drop shadows |

## Typography Scale

All type uses `.rounded` design with Dynamic Type support.

### Font Methods

```swift
// Access via WKSFont
Text("Score").font(WKSFont.headline(.semibold))
```

| Method | Base Style | Default Weight | Use For |
|--------|-----------|---------------|---------|
| `display(_ size:)` | Custom size | `.bold` | Large numbers, hero content |
| `largeTitle()` | `.largeTitle` | `.bold` | Screen titles (rare - use nav title) |
| `title()` | `.title2` | `.semibold` | Section headers |
| `title2()` | `.title2` | `.semibold` | Secondary titles |
| `title3()` | `.title3` | `.semibold` | Tertiary titles |
| `headline()` | `.headline` | `.semibold` | Card titles, labels |
| `body()` | `.body` | `.regular` | Body text |
| `subheadline()` | `.subheadline` | `.regular` | Supporting text |
| `caption()` | `.caption` | `.regular` | Metadata |
| `caption2()` | `.caption2` | `.regular` | Smallest text |

**All weights accept custom values:**

```swift
WKSFont.body(.bold)
WKSFont.caption(.medium)
```

## Spacing & Layout

### Spacing Scale

```swift
// Access via WKSSpacing
.padding(WKSSpacing.medium)
```

| Token | Value | Usage |
|-------|-------|-------|
| `xSmall` | 6pt | Tight internal spacing |
| `small` | 10pt | Compact padding |
| `medium` | 16pt | Standard padding (default for cards) |
| `large` | 24pt | Section spacing |
| `xLarge` | 32pt | Major section breaks |

### Border Radius

```swift
// Access via WKSRadius
RoundedRectangle(cornerRadius: WKSRadius.large)
```

| Token | Value | Usage |
|-------|-------|-------|
| `small` | 12pt | Small elements |
| `medium` | 16pt | Medium containers |
| `large` | 22pt | Cards, major containers (default) |

### Scaled Dimensions

For Dynamic Type support, use `@ScaledMetric` with these base values:

```swift
@ScaledMetric private var iconSize = ScaledDimension.avatarSmall
```

| Token | Base Value | Use For |
|-------|-----------|---------|
| `avatarSmall` | 32pt | Small icons |
| `avatarMedium` | 44pt | Medium icons, minimum touch target |
| `avatarLarge` | 64pt | Large icons, hero elements |
| `minimumTouchTarget` | 44pt | HIG compliance |

## Card Modifiers

### Solid Card

```swift
VStack {
    // content
}
.wksCard()
```

**Effect:**
- Background: `palette.surface`
- Border: 1pt stroke in `palette.stroke`
- Corner radius: `WKSRadius.large` (22pt)
- Padding: `WKSSpacing.medium` (16pt)
- Shadow: `palette.shadow`, radius 12, offset (0, 8)

**When to use:** Primary content containers, game cards, player lists

### Glass Card

```swift
VStack {
    // content
}
.wksGlassCard()
```

**Effect:**
- Background: `.ultraThinMaterial` (frosted glass)
- Border: 1pt stroke in `palette.stroke @ 0.9 opacity`
- Corner radius: `WKSRadius.large` (22pt)
- Padding: `WKSSpacing.medium` (16pt)
- Shadow: `palette.shadow @ 0.6 opacity`, radius 16, offset (0, 10)

**When to use:** Secondary/info containers, overlays, banners

## Button Styles

### Primary Button

```swift
Button("Add Score") { action() }
    .buttonStyle(WKSPrimaryButtonStyle())
```

**Specifications:**
- Background: `palette.accent` with gradient overlay
- Border: `palette.accentWarm @ 0.45 opacity`
- Text: White, `.headline` weight
- Height: 52pt (full width)
- Corner radius: `WKSRadius.large` (22pt)
- Shadow: `palette.accent @ 0.22 opacity`, radius 12, offset (0, 8)
- Interaction: Scale to 0.98, opacity 0.9 on press

**When to use:** Primary CTA (limit to 1 per screen)

### Secondary Button

```swift
Button("Cancel") { action() }
    .buttonStyle(WKSSecondaryButtonStyle())
```

**Specifications:**
- Background: `palette.surfaceMuted`
- Border: 1pt stroke in `palette.stroke`
- Text: `palette.accent`, `.subheadline.weight(.semibold)`
- Height: 44pt (full width)
- Corner radius: `WKSRadius.large` (22pt)
- Interaction: Scale to 0.99, opacity 0.85 on press

**When to use:** Secondary actions, cancel buttons

## Components

### WKSScoreboardRow

Ranked player score row for leaderboards.

```swift
WKSScoreboardRow(
    rank: 1,
    playerName: "Alice",
    playerColor: .blue,
    score: 142,
    isCurrentPlayer: true
)
```

**Parameters:**
- `rank: Int` - Player's current rank
- `playerName: String` - Player's display name
- `playerColor: PlayerColor` - Color identifier
- `score: Int` - Current score (monospacedDigit)
- `isCurrentPlayer: Bool` - Highlights with color tint background

**Features:**
- 44pt minimum touch target
- Color dot indicator (12pt, scaled)
- Rank column (28pt width, centered, monospacedDigit)
- Background highlight for current player (color @ 0.08 opacity)
- Combined accessibility element

**When to use:** Scoreboards, standings, leaderboards

**When NOT to use:** Player selection (use WKSPlayerChip), non-competitive lists

---

### WKSEmptyStateView

No-data state with icon, title, description, and optional action.

```swift
// With action
WKSEmptyStateView(
    title: "No Active Games",
    systemImage: "play.circle",
    description: "Start a new game to begin scoring",
    actionTitle: "New Game"
) { startGame() }

// Without action
WKSEmptyStateView(
    title: "No Players",
    systemImage: "person.crop.circle.badge.xmark",
    description: "Add players to continue"
)
```

**Parameters:**
- `title: String` - Primary message
- `systemImage: String` - SF Symbol name
- `description: String` - Supporting text
- `actionTitle: String?` - Button label (optional)
- `action: (() -> Void)?` - Button action (optional)

**Features:**
- Uses `ContentUnavailableView` foundation
- 48pt scaled icon size
- Supports custom action view builder

**When to use:** Any screen that can be empty (game list, player list, history)

**When NOT to use:** Loading states (use progress indicator), error states (use dedicated error view)

---

### WKSStreakBadge

Consecutive win/streak counter with fire icon.

```swift
WKSStreakBadge(count: 3)
WKSStreakBadge(count: streak, color: .red, accessibilityLabelFormat: "Scoring streak of %d")
```

**Parameters:**
- `count: Int` - Current streak value
- `color: Color` - Badge color (default: `.orange`)
- `accessibilityLabelFormat: String` - Label template with `%d` placeholder (default: "Winning streak of %d")

**Features:**
- Capsule shape with 12% opacity color background
- 16pt scaled fire icon
- `.caption.weight(.bold)` monospacedDigit text
- 8pt horizontal, 4pt vertical padding
- Spring bounce animation on increment (scale to 1.2, respects Reduce Motion)

**When to use:** Active games, player stats, live scoreboards

**When NOT to use:** Static historical data (no animation value)

---

### WKSPlayerChip

Compact pill showing color dot and player name.

```swift
WKSPlayerChip(name: "Alice", color: .blue, isSelected: true)
```

**Parameters:**
- `name: String` - Player's display name
- `color: PlayerColor` - Color identifier
- `isSelected: Bool` - Visual selection state (default: false)

**Features:**
- Capsule shape with 32pt minimum height
- 10pt scaled color dot
- `.subheadline` text
- Selected: `color @ 0.15 opacity` background, 1.5pt color border
- Unselected: `secondary @ 0.12 opacity` background, no border
- 12pt horizontal, 6pt vertical padding (all scaled)

**When to use:** Player selection, inline player mentions, player tags

**When NOT to use:** Scoreboards (use WKSScoreboardRow), large player lists (too compact)

---

### WKSToolCard

Feature card with tinted icon, name, and description.

```swift
WKSToolCard(
    name: "Dice Roller",
    systemImage: "dice",
    description: "Roll polyhedral dice",
    tint: .blue
)
```

**Parameters:**
- `name: String` - Tool name
- `systemImage: String` - SF Symbol
- `description: String` - Brief description (2 line limit)
- `tint: Color` - Icon accent color

**Features:**
- 56pt scaled circle icon container with 12% opacity tint background
- 32pt scaled icon size
- `.headline` name, `.caption` description
- 16pt vertical, 12pt horizontal padding
- 16pt corner radius
- Secondary @ 0.12 opacity card background
- Light shadow (black @ 0.06 opacity, radius 4, offset y: 2)
- Minimum touch target compliance

**When to use:** Tool grids, feature selection screens

**When NOT to use:** Navigation (use List), player actions (use buttons)

---

### WKSNumberPad

Large-target score entry number pad.

```swift
// With done button
WKSNumberPad(
    doneTitle: "Add Score",
    onSubmit: { value in addScore(value) },
    onHaptic: { HapticsService.light() }
)

// Custom configuration
WKSNumberPad(
    configuration: .init(
        layout: .calculator,
        showClearButton: true,
        showSignToggle: true,
        maxDigits: 5
    ),
    actionStyle: .done(title: "Submit"),
    onValueChange: { currentValue = $0 },
    onSubmit: { finalValue in submit(finalValue) },
    onHaptic: { haptic() }
)

// External button control
WKSNumberPad(
    configuration: .init(showSignToggle: false),
    actionStyle: .none,
    onValueChange: { enteredValue = $0 }
)
```

**Configuration:**
- `layout: .calculator` (7-8-9 top, default) or `.phone` (1-2-3 top)
- `showClearButton: Bool` (default: true)
- `showSignToggle: Bool` (default: true)
- `maxDigits: Int` (default: 5, max 99,999)

**Action Styles:**
- `.done(title: String)` - Shows done button at bottom
- `.none` - No built-in actions, use external buttons

**Callbacks:**
- `onValueChange: ((Int) -> Void)?` - Called on every input change
- `onSubmit: ((Int) -> Void)?` - Called when done button tapped
- `onHaptic: (() -> Void)?` - Called for haptic feedback triggers

**Features:**
- 48pt scaled button height (exceeds 44pt minimum)
- `.title2.weight(.medium)` monospacedDigit labels
- Digit buttons: `surfaceMuted` background
- Clear button: `surfaceMuted @ 0.8`, red text
- Delete button: `surfaceMuted @ 0.8`, primary text
- Sign toggle: `surfaceMuted`, red (negative) / green (positive)
- Done button: `accent` background, black text, `.title3.weight(.semibold)`
- 12pt corner radius on all buttons
- Auto-reset after submit

**When to use:** Score entry screens, any numeric input during gameplay

**When NOT to use:** Small numeric inputs (use TextField), non-score numbers

---

### CelebrationView

Confetti particle overlay for wins and achievements.

```swift
// Direct usage
if showCelebration {
    CelebrationView(
        colors: [.red, .blue, .yellow],
        duration: 3.0
    ) {
        showCelebration = false
    }
}

// Modifier
ContentView()
    .celebrationOverlay(
        isPresented: $showCelebration,
        colors: [.red, .blue, .yellow, .green],
        duration: 3.0
    )
```

**Parameters:**
- `colors: [Color]` - Particle colors (randomized per particle)
- `duration: TimeInterval` - Animation length (default: 3.0 seconds)
- `onComplete: (() -> Void)?` - Dismissal callback

**Features:**
- 50 randomized particles (rectangles, circles, capsules)
- 6-14pt particle size range
- Falls from top, random horizontal drift
- 360-720 degree rotation
- Respects Reduce Motion: shows radial gradient + party popper icon instead of particles
- Auto-dismisses after duration
- Non-interactive overlay (allowsHitTesting: false)

**When to use:** Game completion, achievements, milestone moments

**When NOT to use:** Frequent actions (becomes annoying), error states

## Animation Modifiers

All animations respect the Reduce Motion accessibility preference.

### Score Change Effect

```swift
Text("\(score)")
    .scoreChangeEffect(score: score)
```

**Effect:**
- Scale to 1.15 with spring bounce (duration: 0.3, bounce: 0.3)
- Green flash overlay (15% opacity) for increases
- Red flash overlay (15% opacity) for decreases
- Flash persists 0.4 seconds
- Reduce Motion: skips scale, shows flash only

**When to use:** Live scoreboards, score displays during active games

---

### Rank Change Effect

```swift
WKSScoreboardRow(...)
    .rankChangeEffect(rank: playerRank, highlightColor: playerColor)
```

**Effect:**
- 10% opacity highlight background in `highlightColor`
- 2pt upward vertical offset (slide effect)
- Spring animation (duration: 0.4, bounce: 0.2)
- Triggers only on rank improvement (numerically lower)
- Highlight persists 0.8 seconds
- Reduce Motion: skips slide, shows highlight only

**When to use:** Live scoreboards where rank can change during play

---

### Podium Reveal

```swift
ForEach(standings) { standing in
    StandingRow(standing)
        .podiumReveal(rank: standing.rank, totalPlayers: standings.count)
}
```

**Effect:**
- **1st place:** Scale from 0.8 to 1.0, 0.3s delay, yellow glow border, spring (duration: 0.5, bounce: 0.3)
- **2nd place:** Slide from -30pt, 0.7s delay, spring (duration: 0.4, bounce: 0.15)
- **3rd place:** Slide from +30pt, 1.0s delay, spring (duration: 0.4, bounce: 0.15)
- **4th+:** Fade in, 1.2s + (rank-4) * 0.15s delay, ease out (0.3s)
- Reduce Motion: all rows appear instantly with no animation

**When to use:** Game complete standings screens (one-time reveal)

**When NOT to use:** Live scoreboards (use rankChangeEffect), lists that update frequently

---

### Conditional Animation

```swift
Circle()
    .conditionalAnimation(.spring(duration: 0.4), value: isExpanded)
```

**Effect:**
- Applies animation only when Reduce Motion is off
- Instant transition when Reduce Motion is on

**When to use:** Any custom animation that should respect accessibility preferences

---

### Conditional Transition

```swift
Text("New Item")
    .conditionalTransition(.slide)
```

**Effect:**
- Applies transition when Reduce Motion is off
- Uses `.identity` (no transition) when Reduce Motion is on

**When to use:** Insertion/removal animations that should respect accessibility

## Background Component

### WKSBackground

```swift
ZStack {
    WKSBackground()
    // content
}
```

**Layers (bottom to top):**
1. Linear gradient (subtle, uses `palette.background`)
2. Procedural grid texture (14pt spacing, 0.6pt stroke, `palette.stroke @ 0.35 opacity`)
   - `.proceduralGrid` mode: 35% opacity, softLight blend
   - `.hybrid` mode: 22% opacity, softLight blend
3. Noise texture (only in `.hybrid` mode, 18% opacity, softLight blend, ~1800 dots per screen)
4. Radial accent gradient (top-trailing, `accentWarm @ 0.14 opacity`, 240pt radius)
5. Radial accent gradient (bottom-leading, `accent @ 0.12 opacity`, 260pt radius)
6. Vignette radial gradient (center, black @ 0.25-0.35 opacity, 120-520pt radius)

**Features:**
- Ignores safe area
- Seeded noise (consistent across renders)
- DrawingGroup optimization for Canvas rendering
- Non-interactive

**When to use:** Root ZStack layer for full-screen views

**When NOT to use:** Inside cards (use solid surface colors), sheets (system provides background)

## Touch & Layout Modifiers

### Minimum Touch Target

```swift
Image(systemName: "xmark")
    .minimumTouchTarget()
```

**Effect:**
- Expands frame to 44x44pt minimum (scaled with Dynamic Type)
- Visual appearance unchanged
- Only tappable area expands

**When to use:** All small interactive elements (icon buttons, chips, badges when tappable)

**When NOT to use:** Non-interactive decorative elements, elements already exceeding 44pt

## Usage Patterns

### Theme-Aware Components

```swift
struct CustomCard: View {
    @Environment(\.wksTheme) private var theme

    var body: some View {
        let palette = theme.palette
        VStack {
            Text("Content")
        }
        .background(palette.surface)
        .overlay(
            RoundedRectangle(cornerRadius: 16)
                .stroke(palette.stroke, lineWidth: 1)
        )
    }
}
```

### Dynamic Type Support

```swift
struct ScoreLabel: View {
    @ScaledMetric(relativeTo: .largeTitle) private var scoreSize = 64

    var body: some View {
        Text("100")
            .font(.system(size: scoreSize, weight: .bold, design: .rounded))
    }
}
```

### Accessibility-First Animations

```swift
struct LiveScore: View {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var score = 0

    var body: some View {
        Text("\(score)")
            .font(WKSFont.display(48))
            .scoreChangeEffect(score: score)
            .conditionalAnimation(.spring(duration: 0.3), value: score)
    }
}
```

### Card Composition

```swift
// Primary content card
VStack(spacing: WKSSpacing.medium) {
    Text("Game Name")
        .font(WKSFont.headline())
    Text("4 players")
        .font(WKSFont.caption())
        .foregroundStyle(.secondary)
}
.wksCard()

// Overlay info banner
Text("Game paused")
    .font(WKSFont.subheadline(.medium))
    .padding()
    .wksGlassCard()
```

## Design Tokens Summary

### Quick Reference Table

| Category | Token | Value |
|----------|-------|-------|
| **Spacing** | xSmall | 6pt |
| | small | 10pt |
| | medium | 16pt |
| | large | 24pt |
| | xLarge | 32pt |
| **Radius** | small | 12pt |
| | medium | 16pt |
| | large | 22pt |
| **Scaled** | avatarSmall | 32pt |
| | avatarMedium | 44pt |
| | avatarLarge | 64pt |
| | minimumTouchTarget | 44pt |

### Shadow Specifications

- **Card shadow:** radius 12, offset (0, 8), `palette.shadow` (black @ 0.18)
- **Glass card shadow:** radius 16, offset (0, 10), `palette.shadow @ 0.6`
- **Primary button shadow:** radius 12, offset (0, 8), `palette.accent @ 0.22`
- **Tool card shadow:** radius 4, offset (0, 2), black @ 0.06

## Accessibility IDs

Design system components use the `designSystem.` prefix for accessibility identifiers:

- `designSystem.scoreboardRow`
- `designSystem.emptyState`
- `designSystem.streakBadge`
- `designSystem.playerChip`
- `designSystem.numberPad`
- `designSystem.numberPad.digit.{0-9}`
- `designSystem.numberPad.clear`
- `designSystem.numberPad.backspace`
- `designSystem.numberPad.toggleSign`
- `designSystem.numberPad.done`

App-level components use feature prefixes (`play.`, `gameSetup.`, `scoring.`, etc.) defined in the app's `Core/Accessibility/` directory.
