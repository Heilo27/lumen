# HeiloProjects Design Principles

HeiloProjects builds family apps that are warm, playful, and respectful. This document defines the design philosophy that unifies Hide the Word, Who's Keeping Score, and BeatSmart.

---

## Core Aesthetic

### Clean, Warm, Playful

HeiloProjects apps feel inviting without being childish. They're warm through color and generous spacing, playful through subtle motion and personality, but always respectful of the user's attention and accessibility needs.

**Characteristics:**
- Generous whitespace — content breathes
- Rounded typography (`.rounded` design for all text styles)
- Personality through color palette choices, not decoration
- Subtle shadows and frosted glass for depth
- Motion that communicates state change, never gratuitous animation

**Anti-patterns:**
- Cluttered layouts with edge-to-edge content
- Sharp, mechanical typefaces
- Decoration-only animations or effects
- Flat surfaces with no depth hierarchy
- Animation for animation's sake

---

## Design System Architecture

### Feature-First Structure

All HeiloProjects apps follow a consistent architecture:

```
apps/Sources/
  {AppName}/           # App target
  Core/                # Shared utilities, models
  DesignSystem/        # Tokens, components, theming
  Features/            # Feature modules
  Data/                # SwiftData models, repositories
  Resources/           # Assets, localization
```

### Naming Conventions

Design system components use app-specific prefixes:
- **WKS*** for Who's Keeping Score (e.g., `WKSCard`, `WKSPrimaryButtonStyle`)
- **HTW*** for Hide the Word (e.g., `HTWCard`, `HTWPrimaryButtonStyle`)
- **BS*** for BeatSmart (e.g., `BSCard`, `BSPrimaryButtonStyle`)

SwiftData models use **SD*** prefix (e.g., `SDGame`, `SDPlayer`).

---

## Token-Driven Design

### No Magic Numbers

All spacing, typography, color, and radius values come from design system tokens. Hardcoded values are forbidden.

**Spacing:**
```swift
WKSSpacing.xSmall  // 6pt
WKSSpacing.small   // 10pt
WKSSpacing.medium  // 16pt
WKSSpacing.large   // 24pt
WKSSpacing.xLarge  // 32pt
```

**Corner Radius:**
```swift
WKSRadius.small   // 12pt
WKSRadius.medium  // 16pt
WKSRadius.large   // 22pt
```

**Typography:**
```swift
// All use .rounded design
WKSFont.display(120)    // Hero numbers (custom size)
WKSFont.largeTitle()    // Rarely used
WKSFont.title()         // Section titles (.semibold)
WKSFont.headline()      // Card titles (.semibold)
WKSFont.body()          // Body text (.regular)
WKSFont.subheadline()   // Supporting text
WKSFont.caption()       // Metadata
```

**Dynamic Type Support:**
```swift
// For elements that should scale with text size
@ScaledMetric private var iconSize = ScaledDimension.avatarMedium
```

---

## Color & Theming

### Theme System

Apps support multiple themes with semantic color tokens. Access via `@Environment(\.wksTheme)`.

**WKS themes:**
- `mintMango` (default)
- `berryApricot`
- `oceanCitrus`

**HTW approach:**
- Per-study-set color customization

**Semantic tokens:**
```swift
theme.palette.accent          // Primary interactive color (dynamic light/dark)
theme.palette.accentWarm      // Secondary warm accent
theme.palette.background      // App background
theme.palette.surface         // Card/container backgrounds
theme.palette.surfaceMuted    // Muted container backgrounds
theme.palette.stroke          // Border strokes
theme.palette.shadow          // Drop shadows
```

### Dark Mode First-Class

Dark mode is never an afterthought. All color tokens are dynamic, and designs are validated in both light and dark appearance.

**Requirements:**
- Test all screens in light and dark mode
- Validate contrast ratios in both modes
- Use semantic color tokens, never hardcoded colors
- Shadows and strokes should adapt to appearance

---

## Accessibility Standards

### Non-Negotiable Requirements

**Contrast:**
- WCAG AA minimum: 4.5:1 for normal text, 3:1 for large text (18pt+)
- Color cannot be the sole indicator of state or meaning

**Touch Targets:**
- 44pt minimum touch target (scales with Dynamic Type)
- Use `.minimumTouchTarget()` modifier on all interactive elements

**Dynamic Type:**
- All text uses `WKSFont` styles that scale with user preference
- Icons and UI elements use `@ScaledMetric` where appropriate
- Layouts reflow gracefully at accessibility sizes

**VoiceOver:**
- All interactive elements have descriptive labels
- Labels provide full context, not just visible text
- Use `.accessibilityLabel()` to clarify purpose
- Group related elements with `.accessibilityElement(children:)`

**Reduce Motion:**
- All animations respect `accessibilityReduceMotion`
- Use `.conditionalAnimation()` and `.conditionalTransition()` modifiers
- When motion is reduced, preserve the state change feedback through other means (color, haptics)

---

## Component Reuse

### Prefer Existing Components

Before building custom UI, check the component library. Common patterns are already solved.

**WKS Component Library:**
- `WKSScoreboardRow` — Ranked player score rows
- `WKSEmptyStateView` — No-data states with icon, title, optional action
- `WKSStreakBadge` — Consecutive win/streak counter
- `WKSPlayerChip` — Compact pill with color dot + name
- `WKSToolCard` — Card with tinted icon, name, description
- `WKSNumberPad` — Large-target score entry
- `CelebrationView` — Confetti particle overlay

**Card & Surface Modifiers:**
- `.wksCard()` — Solid card with surface bg, stroke, shadow
- `.wksGlassCard()` — Frosted glass effect with ultraThinMaterial

**Button Styles:**
- `WKSPrimaryButtonStyle()` — Accent bg, gradient, 52pt height (1 per screen max)
- `WKSSecondaryButtonStyle()` — Muted bg, accent text, 44pt height

**Animation Modifiers:**
- `.scoreChangeEffect(score:)` — Scale + color flash on score change
- `.rankChangeEffect(rank:highlightColor:)` — Slide-up + highlight on rank improvement
- `.podiumReveal(rank:totalPlayers:)` — Staggered reveal by rank
- `.celebrationOverlay(isPresented:colors:duration:)` — Confetti burst

### Extract Components After Second Use

Don't extract components speculatively. Wait for a concrete second consumer before creating shared components.

---

## View Architecture

### Keep Views Focused

**God views are forbidden.** Views with >80 lines in `body` should be refactored.

**Strategies:**
- Extract subviews for logical sections
- Use `@ViewBuilder` helpers for complex conditional logic
- Separate layout from business logic
- Move computed properties to view models when appropriate

**Example:**
```swift
// Bad: 150-line body with inline logic
var body: some View {
  VStack {
    // 150 lines of nested view code...
  }
}

// Good: Composed from focused subviews
var body: some View {
  VStack {
    HeaderView()
    ContentView()
    FooterView()
  }
}
```

---

## Motion & Animation

### Animation Communicates State Change

Motion is intentional. Every animation must communicate a state change or provide feedback. Decoration-only animation is forbidden.

**Valid uses:**
- Score changes (`.scoreChangeEffect`)
- Rank improvements (`.rankChangeEffect`)
- Screen transitions (push/pop context)
- Success/completion feedback (`.celebrationOverlay`)
- Loading states (progress indicators)

**Invalid uses:**
- Idle animations
- Pulsing/bouncing elements for attention
- Excessive spring physics
- Multi-second transitions

**Always respect Reduce Motion:**
```swift
// Bad
.transition(.scale)

// Good
.conditionalTransition(.scale)
```

---

## Content & Microcopy

### Be Specific and Human

Button labels and messages should be specific to the context, never generic.

**Bad:**
- "OK"
- "Continue"
- "Submit"
- "Error occurred"

**Good:**
- "Start Game"
- "Add Player"
- "Save Score"
- "Game name is required"

**Voice:**
- Conversational but not cutesy
- Direct without being terse
- Helpful without being patronizing

---

## Platform Conventions

### Respect Apple HIG

HeiloProjects apps are native iOS/macOS/visionOS apps. Follow Apple Human Interface Guidelines for platform conventions:

- Navigation patterns (tab bars, navigation stacks)
- Modal presentation (sheets, full-screen covers, popovers)
- Input methods (keyboards, number pads, gestures)
- System behaviors (pull-to-refresh, swipe-to-delete)

**When to diverge:**
- Custom score input (WKSNumberPad) for large-target game contexts
- Themed surfaces (cards, backgrounds) for brand personality
- Custom animations for state-specific feedback

---

## Quality Checklist

Before shipping any screen or component:

- [ ] All spacing uses design system tokens (no magic numbers)
- [ ] All colors use theme palette (no hardcoded colors)
- [ ] All typography uses `WKSFont` styles with `.rounded` design
- [ ] Contrast ratios meet WCAG AA (4.5:1 normal, 3:1 large)
- [ ] All interactive elements have 44pt minimum touch targets
- [ ] Dynamic Type tested at accessibility sizes
- [ ] VoiceOver labels provide full context
- [ ] Reduce Motion supported for all animations
- [ ] Dark mode validated for contrast and legibility
- [ ] View body is <80 lines (extract subviews if needed)
- [ ] Button labels are specific, not generic
- [ ] Component reuse checked (use existing before building custom)

---

## Anti-Patterns Summary

**Never do this:**

1. Hardcoded colors, spacing, fonts (use tokens)
2. Decoration-only animation
3. Generic button labels ("OK", "Continue")
4. Color as sole state indicator
5. God views (>80 lines in body)
6. Touch targets <44pt
7. Animations that don't respect Reduce Motion
8. VoiceOver labels that are just visible text
9. Dark mode as an afterthought
10. Extracting components before second concrete use

---

## Resources

**Component Libraries:**
- `docs/projects/heiloprojects-principles.md` (this document)
- `.claude/skills/design-forge/references/component-library-wks.md`

**Project Docs:**
- `SHARED-PRIORITIES.md` — Current work and priorities
- `ARCHITECTURE.md` — Feature-first architecture pattern
- `docs/decisions/` — Architectural decision records

**Apple Guidance:**
- Human Interface Guidelines (HIG)
- SwiftUI documentation
- Accessibility documentation

---

*Clean, warm, playful. Token-driven. Accessible by default. Motion with purpose.*
