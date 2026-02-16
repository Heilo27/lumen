# Hide the Word (HTW) Design System Reference

**Source**: `/Users/nitewriter/Development/hidetheword/apps/HideTheWord/Sources/DesignSystem/`
**Primary File**: `DesignSystem/Theme/HTWTheme.swift` (640 lines)
**Last Updated**: 2026-02-15

This document extracts the actual design token values from the HTW codebase for reference during design reviews and visual testing.

---

## Color System

### Study Set Type Colors

HTW uses color-coded accent colors based on study set category:

```swift
StudySetType.competition   → .blue    // UPCI, Bible Quiz material
StudySetType.topical        → .green   // Topical studies (salvation, faith, prayer)
StudySetType.book           → .purple  // Book studies (Gospels, Epistles)
StudySetType.custom         → .orange  // User-created sets
```

**Default Accent**: `.blue`

**Color Inference Logic**: Study sets automatically infer their type from name keywords:
- Competition: "upci", "bible quiz", "competition", "nationals"
- Book: "book of", "study of", or starts with a Bible book name
- Topical: "topic", "salvation", "faith", "prayer", "love"
- Custom: Default fallback

**User Override**: Users can select a custom hex color for any study set, overriding the inferred type color.

### WCAG AA Contrast Colors

HTW enforces WCAG AA (4.5:1 contrast ratio) for light mode text visibility:

#### Contrast-Adjusted Accent Colors
```swift
// Light mode adjustments for readability on white backgrounds
.green  → RGB(0.15, 0.55, 0.25)  // Darker green
.orange → RGB(0.85, 0.45, 0.10)  // Richer orange
.blue   → (unchanged) // Sufficient contrast
.purple → (unchanged) // Sufficient contrast
```

Usage: `.htwAccentForeground(.green)` auto-darkens in light mode

#### Text Colors
```swift
// Secondary text (better than system .secondary)
Light: RGB(white: 0.35)      // ~7:1 contrast
Dark:  Color.secondary

// Tertiary text (system .tertiary is nearly invisible in light mode)
Light: RGB(white: 0.50)      // ~4.5:1 contrast
Dark:  Color.secondary.opacity(0.7)

// Material secondary (for .ultraThinMaterial backgrounds)
Light: RGB(white: 0.20)      // 4.67:1 contrast
Dark:  Color.secondary
```

Usage:
- `.htwSecondaryForeground()` → theme-aware secondary text
- `.htwTertiaryForeground()` → theme-aware tertiary text
- `.htwMaterialSecondaryForeground()` → for text on material cards

### Mastery Colors

Special colors for achievement/mastery states:

```swift
masteryAmber = RGB(0.96, 0.76, 0.26)  // Warm amber for mastery ring
masteryGold  = RGB(1.0, 0.84, 0.0)    // Bright gold for high achievement
```

### Sentence Highlighting Colors

Background colors for sentence types (questions/exclamations):

#### Question Sentences (?)
```swift
Light: RGB(1.0, 0.94, 0.70) @ 50% opacity  // Soft cream-gold
Dark:  RGB(0.95, 0.82, 0.30) @ 22% opacity // Warm amber glow

Border (Light): RGB(0.85, 0.75, 0.40) @ 30% opacity
Border (Dark):  RGB(0.95, 0.82, 0.30) @ 35% opacity
```

#### Exclamation Sentences (!)
```swift
Light: RGB(1.0, 0.85, 0.75) @ 55% opacity  // Soft peach
Dark:  RGB(1.0, 0.60, 0.40) @ 20% opacity  // Warm coral glow

Border (Light): RGB(0.90, 0.65, 0.50) @ 35% opacity
Border (Dark):  RGB(1.0, 0.60, 0.40) @ 30% opacity
```

Access: `HTWTheme.questionSentenceBackground(for: colorScheme)`

### Progress & UI Colors

```swift
progressTrackOpacity: 0.15  // Background track opacity for rings/bars
cardBackground: .ultraThinMaterial
```

**Card Border**: Light mode adds 1px border at `Color.black.opacity(0.12)` for WCAG compliance

---

## Color Blindness Support

HTW includes three color palettes for accessibility (`ColorPalette` enum):

### Standard Palette
```swift
uniqueWord:      RGB(0.0, 0.48, 1.0)     // Blue #007AFF
rareWord:        RGB(0.20, 0.78, 0.35)   // Green #34C759
lessCommonWord:  RGB(0.69, 0.32, 0.87)   // Purple #AF52DE
```

### Deuteranopia Palette (Green-Blind Friendly)
```swift
uniqueWord:      RGB(0.0, 0.45, 0.70)    // Blue #0072B2
rareWord:        RGB(0.90, 0.62, 0.0)    // Orange #E69F00
lessCommonWord:  RGB(0.80, 0.47, 0.65)   // Pink #CC79A7
```

### Protanopia Palette (Red-Blind Friendly)
```swift
uniqueWord:      RGB(0.0, 0.45, 0.70)    // Blue #0072B2
rareWord:        RGB(0.34, 0.71, 0.91)   // Sky Blue #56B4E9
lessCommonWord:  RGB(0.94, 0.89, 0.26)   // Yellow #F0E442
```

**Sentence backgrounds** also adapt per palette with increased saturation in light mode (verified WCAG AA: 9.8:1 to 10.5:1 contrast).

Managed by: `ColorPaletteManager.shared` (singleton, UserDefaults-backed)

---

## Typography

All typography via `HTWTheme.Typography`:

```swift
// Content Typography
tabHero        = .title2.weight(.semibold)
sectionHeader  = .headline
cardTitle      = .headline
cardSubtitle   = .subheadline
body           = .body
statValue      = .title3.weight(.semibold)
statLabel      = .caption

// Display Typography
heroIcon              = .system(size: 64)    // Celebration/onboarding icons
displayIcon           = .system(size: 80)    // Quiz results
emptyStateIcon        = .system(size: 48)
mediumIcon            = .system(size: 44)    // Card icons
smallIcon             = .system(size: 32)

displayNumber         = .system(size: 48, weight: .bold, design: .rounded)  // Scores
displayNumberMedium   = .system(size: 32, weight: .bold, design: .rounded)  // Stats
iconButtonGlyph       = .system(size: 24, weight: .bold)
iconButtonGlyphSmall  = .system(size: 20, weight: .bold, design: .rounded)
```

### Dynamic Type Clamping

Screen titles use `.htwScreenTitle()` modifier:
- Applies `.largeTitle.bold()`
- Clamps at `.accessibility2` max size (prevents excessive scaling at AX3-AX5)
- Matches Apple Settings app pattern

---

## Spacing

All spacing via `HTWTheme.Spacing`:

### iOS/visionOS Values
```swift
xs                = 4pt
small             = 8pt
interCard         = 12pt
section           = 16pt
cardPadding       = 16pt
horizontal        = 16pt
heroBottom        = 24pt
heroTop           = 32pt
buttonHorizontal  = 32pt
buttonStack       = 12pt   // Vertical spacing between stacked buttons
buttonAreaBottom  = 16pt
```

### macOS Values (Tighter Density)
```swift
section       = 12pt  (vs 16pt iOS)
cardPadding   = 12pt  (vs 16pt iOS)
cardRadius    = 10pt  (vs 16pt iOS)
interCard     = 8pt   (vs 12pt iOS)
heroTop       = 20pt  (vs 32pt iOS)
heroBottom    = 16pt  (vs 24pt iOS)
```

---

## Layout Metrics

All metrics via `HTWTheme.Layout`:

### iOS/visionOS
```swift
iconFrameSmall          = 32pt
iconFrameMedium         = 44pt
iconFrameLarge          = 48pt
buttonRadius            = 14pt
cornerRadius            = 12pt
cornerRadiusSmall       = 10pt
minTouchTarget          = 44pt
emptyStateIconSize      = 48pt
maxDecorativeIconSize   = 120pt
maxReadableWidth        = 600pt  // iPad optimal line length
avatarSize              = 60pt
progressRingLarge       = 180pt
achievementBadgeSize    = 56pt
progressBarHeight       = 6pt
```

### macOS (Subtler Radii, Smaller Touch Targets)
```swift
iconFrameMedium    = 36pt  (vs 44pt iOS)
iconFrameLarge     = 40pt  (vs 48pt iOS)
buttonRadius       = 8pt   (vs 14pt iOS)
cornerRadius       = 8pt   (vs 12pt iOS)
cornerRadiusSmall  = 6pt   (vs 10pt iOS)
minTouchTarget     = 28pt  (vs 44pt iOS) // Pointer precision
```

### Flashcard Layout

Responsive flashcard sizing using `HTWTheme.Layout.flashcardSize(availableWidth:availableHeight:isCompactWidth:)`:

**Portrait Mode** (height > width):
- Aspect ratio: 7:9 (width:height, taller card)
- Horizontal padding: 5% of available width per side
- Vertical padding: 6% of available height per side
- Constrains to usable space, prefers width-first then height if needed

**Landscape Mode** (width > height):
- No fixed aspect ratio (fills proportionally)
- iOS: 94% width × 92% height
- macOS: 90% width × 92% height

---

## Animation

All animations via `HTWTheme.Animation`:

```swift
interaction  = spring(response: 0.3, dampingFraction: 0.7)  // Card flips, selections, buttons
celebration  = spring(response: 0.5, dampingFraction: 0.6)  // Larger movements, more bounce
swipe        = spring(response: 0.3, dampingFraction: 0.8)  // Card dismissal
progress     = easeOut(duration: 0.6)                       // Progress bar/ring fills
transition   = easeInOut(duration: 0.3)                     // Screen transitions
quick        = easeInOut(duration: 0.2)                     // Toggles, selections
hover        = easeInOut(duration: 0.15)                    // macOS pointer feedback
```

---

## Component Library

### HTWButton

Three styles: `.primary`, `.secondary`, `.capsule`

#### Primary Button
- Font: `.headline`
- Foreground: `.white`
- Background: `.accentColor` (85% opacity on hover)
- Shape: `RoundedRectangle(cornerRadius: HTWTheme.Layout.buttonRadius)`
- Full-width frame with padding
- Hover: 1.02 scale + opacity fade

#### Secondary Button
- Font: `.subheadline`
- Foreground: secondary text color (darkens on hover)
- No background
- Min height: `minTouchTarget`

#### Capsule Button
- Font: `.semibold` (dynamic size)
- Foreground: `.white`
- Background: `.accentColor` (85% opacity on hover)
- Shape: `Capsule()`
- Padding: 24pt horizontal
- Hover: 1.02 scale + opacity fade

**Usage**:
```swift
HTWButton("Get Started", style: .primary) { }
HTWButton.primary("Continue") { }
HTWButton.secondary("Skip") { }
HTWButton.capsule("Create Stack") { }
```

**HTWButtonStack**: Vertical container with 12pt spacing, constrains to 600pt max width on iPad

---

### HTWCard

Glass material container with WCAG-compliant borders.

**Structure**:
- Background: `.ultraThinMaterial`
- Shape: `RoundedRectangle(cornerRadius: HTWTheme.Spacing.cardRadius)`
- Border (light mode only): 1px stroke, `Color.black.opacity(0.12)`
- Default padding: `HTWTheme.Spacing.cardPadding` (16pt iOS, 12pt macOS)

**Usage**:
```swift
HTWCard {
    VStack {
        Text("Card Title").font(HTWTheme.Typography.cardTitle)
        Text("Subtitle").htwSecondaryForeground()
    }
}

// Or as modifier:
content.htwCard(padding: 16)
```

---

### HTWBackground

Gradient background themed by study set accent color.

**Gradient**:
- Start: `accentColor.opacity(0.12)` (light) / `0.15` (dark)
- End: System background color
- Direction: topLeading → bottomTrailing
- Ignores safe area

**Usage**:
```swift
.htwBackground()                    // Uses environment accent
.htwBackground(accent: .purple)     // Explicit color
```

---

### HTWProgressRing

Circular progress indicator with animation.

**Parameters**:
- `progress: Double` (0.0 to 1.0)
- `lineWidth: CGFloat` (default: 12)
- `showLabel: Bool` (default: true, shows percentage)
- `color: Color?` (uses environment accent if nil)

**Behavior**:
- Background track: accent @ 15% opacity
- Progress arc: full accent color
- Animates with `HTWTheme.Animation.progress` (0.6s easeOut)
- Respects Reduce Motion
- Starts at -90° (top of circle)
- Round line caps

**Accessibility**:
- Label: "Progress"
- Value: "{percentage} percent"

**HTWLabeledProgressRing**: Adds title and subtitle below ring (default 120pt diameter)

**Usage**:
```swift
HTWProgressRing(progress: 0.75)
    .frame(width: 120, height: 120)

HTWLabeledProgressRing(
    progress: 0.65,
    title: "45 of 70",
    subtitle: "Verses Learned"
)
```

---

## Usage Patterns

### Accessing Theme Tokens

```swift
import DesignSystem  // or implicit via app target

// Spacing
.padding(HTWTheme.Spacing.section)
.padding(.horizontal, HTWTheme.Spacing.horizontal)

// Typography
Text("Title").font(HTWTheme.Typography.cardTitle)
Text("Stat").font(HTWTheme.Typography.statValue)

// Colors
.foregroundStyle(HTWTheme.accentColor(for: .competition))
.htwSecondaryForeground()  // Auto light/dark contrast
.htwAccentForeground(.green)  // Auto light mode darkening

// Layout
.frame(width: HTWTheme.Layout.iconFrameMedium)
.clipShape(RoundedRectangle(cornerRadius: HTWTheme.Layout.cornerRadius))

// Animation
.animation(HTWTheme.Animation.interaction, value: isSelected)

// Sentence highlighting
.background(HTWTheme.questionSentenceBackground(for: colorScheme))
```

### Environment Injection

HTW uses environment keys for dynamic theming:

```swift
// Accent color propagation
.htwAccentColor(.purple)  // Sets for view hierarchy
@Environment(\.htwAccentColor) var accent  // Read in child views

// Color palette propagation
.colorPalette(.deuteranopia)
@Environment(\.colorPalette) var palette
```

### Common Compositions

**Card with stats**:
```swift
HTWCard {
    VStack(spacing: 12) {
        Text("Study Progress").font(HTWTheme.Typography.cardTitle)
        HStack(spacing: 20) {
            statColumn(value: "150", label: "Verses")
            statColumn(value: "45", label: "Learned")
        }
    }
}

func statColumn(value: String, label: String) -> some View {
    VStack {
        Text(value).font(HTWTheme.Typography.statValue)
        Text(label).font(HTWTheme.Typography.statLabel).htwSecondaryForeground()
    }
}
```

**Screen with gradient background and buttons**:
```swift
VStack {
    Spacer()
    // Content
    Spacer()
    HTWButtonStack {
        HTWButton.primary("Continue") { }
        HTWButton.secondary("Skip") { }
    }
}
.htwBackground(accent: .blue)
```

**Dynamic accent from study set**:
```swift
VStack { /* content */ }
    .htwAccentColor(studySet.accentColor)  // Uses user override or inferred type
```

---

## Platform Adaptations

HTW automatically adapts to platform conventions:

### macOS Differences
- **Tighter spacing**: Section (12 vs 16), card padding (12 vs 16)
- **Subtler radii**: Corners (8 vs 12), buttons (8 vs 14)
- **Smaller icons**: Medium (36 vs 44), Large (40 vs 48)
- **Smaller touch targets**: 28pt vs 44pt (pointer precision)
- **Hover states**: All buttons scale + fade on hover (`.onHover` with `HTWTheme.Animation.hover`)
- **Flashcard landscape**: 90% width vs 94% (more generous padding)

### iPad Adaptations
- **Max readable width**: 600pt constraint on button stacks, long text content
- **Horizontal size class detection**: `.regular` triggers width constraints
- **Flashcard sizing**: Uses same portrait aspect ratio, scales to fill available space

---

## Font Family Support

HTW supports alternate font families for accessibility:

**Font Families** (`FontPreferenceManager.shared`):
- `.system` (default)
- `.openDyslexic` (dyslexia-friendly)

Pattern: Singleton + @Observable + UserDefaults (same as `ColorPaletteManager`)

---

## Implementation Notes

### File Organization
```
DesignSystem/
├── Theme/
│   └── HTWTheme.swift              (640 lines: all tokens, extensions, modifiers)
├── Components/
│   ├── HTWButton.swift             (3 styles + stack container)
│   ├── HTWCard.swift               (glass material + border)
│   ├── HTWBackground.swift         (gradient backgrounds)
│   ├── HTWProgressRing.swift       (circular progress + labeled variant)
│   ├── HTWProgressBar.swift
│   ├── HTWDualProgressRing.swift
│   ├── HTWEmptyState.swift
│   ├── HTWSectionHeader.swift
│   ├── HTWSearchBar.swift
│   ├── HTWStatPill.swift
│   ├── HTWStreakBadge.swift
│   ├── HTWVerseBreadcrumb.swift
│   ├── HTWAccentColorPicker.swift
│   ├── HTWScrollableScreen.swift
│   ├── HTWRangeButton.swift
│   ├── HTWStudySetMenu.swift
│   ├── HTWWordInfoPopover.swift
│   └── ReverentVerseText.swift     (3-layer text highlighting system)

Core/
├── ColorPaletteManager.swift       (Color blindness support)
├── Extensions/
│   └── Color+Hex.swift             (Hex string parsing for user colors)
```

### Design System Architecture
- **Single source of truth**: All tokens in `HTWTheme` enum (no classes, no state)
- **Environment-based**: Color scheme and palette inject via `@Environment`
- **Platform-aware**: Conditional compilation (`#if os(macOS)`) for metrics
- **WCAG compliance**: Explicit contrast adjustments, 4.5:1 minimum ratios
- **Preview-driven**: Every component includes Xcode previews

### Testing
- **Unit tests**: `HTWThemeTests.swift`, `ColorPaletteTests.swift`
- **No snapshot testing yet**: Phase 4.2 roadmap item
- **Manual verification**: Use design-review skill with visual comparisons

---

## Design Review Checklist

When reviewing HTW designs:

- [ ] Accent colors match study set type (blue/green/purple/orange)
- [ ] Light mode text meets WCAG AA (use contrast-adjusted colors)
- [ ] Cards use `.ultraThinMaterial` + 1px border in light mode
- [ ] Spacing uses exact token values (no hardcoded numbers)
- [ ] Typography uses `HTWTheme.Typography` styles
- [ ] Buttons use `HTWButton` component (primary/secondary/capsule)
- [ ] Progress rings animate with 0.6s easeOut
- [ ] macOS builds use tighter spacing and smaller radii
- [ ] Hover states work on macOS (scale + opacity)
- [ ] Sentence highlights use color palette-aware backgrounds
- [ ] Icons respect max decorative size (120pt) for Dynamic Type
- [ ] Screen titles clamp at `.accessibility2`

---

**Source Code**: `/Users/nitewriter/Development/hidetheword/apps/HideTheWord/Sources/DesignSystem/`
**Last Verified**: 2026-02-15
