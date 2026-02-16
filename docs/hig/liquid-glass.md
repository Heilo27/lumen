---
title: Liquid Glass Cheat Sheet
problem_type: process
component: design-system-liquid-glass
symptoms:
  - "Need a practical implementation guide without jumping across many Apple docs/videos"
  - "Inconsistent migration decisions for bars, controls, and custom chrome"
root_cause: "Liquid Glass guidance is spread across multiple WWDC sessions and API references"
severity: minor
tags:
  - swiftui
  - liquid-glass
  - design-system
  - ios26
  - wwdc25
date: 2026-02-12
project: jarvis
---

# Liquid Glass Cheat Sheet

## Problem

We needed a single, implementation-ready reference for Liquid Glass adoption that is faster than re-watching full sessions or hopping between API pages.

## Solution

Scope: SwiftUI-first teams shipping on iOS 26 / iPadOS 26 / macOS 26 design system updates.
This document defines the target state (what must be true), not an assessment of current app state.

## Normative Language

Keywords follow RFC-style intent:
- `MUST` / `MUST NOT`: mandatory requirements.
- `SHOULD` / `SHOULD NOT`: strong default guidance; deviations require clear rationale.
- `MAY`: optional, context-dependent guidance.

## 1) Required Adoption Sequence (Existing App)

1. You MUST build with the latest Xcode and inspect the baseline before changing code.
2. You MUST let system bars/controls update automatically before adding custom styling.
3. You MUST remove legacy bar chrome overrides (extra backgrounds, borders, heavy overlays) unless required for a documented edge case.
4. You SHOULD re-group toolbar items by intent and usage frequency.
5. You SHOULD move secondary actions into menus.
6. You MUST re-test in Light/Dark and accessibility modes after each migration step.

Why this order: Apple's default components already pick up Liquid Glass behavior, so custom overrides are usually the first thing causing visual mismatch.

## 2) Placement Rules (Do / Avoid)

Do:
- You SHOULD use Liquid Glass mainly in navigation/control layers that float above content.
- You MUST preserve hierarchy using grouping, spacing, and consistent shapes.
- You SHOULD use tint only for primary actions.
- You MAY use scroll edge effects where floating controls overlap scrolling content.

Avoid:
- You MUST NOT apply glass broadly to core content surfaces (tables/lists/cards) without clear functional need.
- You MUST NOT stack glass-on-glass in nested/layered control groups.
- You SHOULD NOT add heavy decorative overlays that compete with the material.
- You SHOULD NOT tint all controls.

## 3) Regular vs Clear Variant

You MUST default to Regular.

You MAY use Clear only when all are true:
1. The element sits over media-rich content.
2. A dimming layer is acceptable behind it for legibility.
3. Foreground content (symbols/text) is bold and bright enough to remain readable.

You MUST NOT mix Regular and Clear variants in the same control cluster.

## 4) SwiftUI API Quick Map

Core APIs to know:
- `View.glassEffect(_:in:isEnabled:)`
- `View.glassEffect()`
- `Glass`
- `GlassEffectContainer`
- `GlassEffectTransition`
  - `identity`
  - `matchedGeometry`
  - `materialize`
- Button styles:
  - `.buttonStyle(.glass)`
  - `.buttonStyle(.glassProminent)`
  - `.buttonStyle(.card)` (focus-driven glass styling)
- `DefaultGlassEffectShape` (default capsule behavior)

Notes:
- You MUST prefer system controls/styles first; add custom glass only where needed.
- You SHOULD use shape choices that stay concentric with surrounding containers.

## 5) Practical Patterns

### A) Emphasize one primary action

```swift
Button("Done") {
  // commit
}
.buttonStyle(.glassProminent)
```

### B) Keep secondary actions lightweight

```swift
Button("More") {
  // present menu
}
.buttonStyle(.glass)
```

### C) Group related toolbar actions

- Keep related icon actions together.
- Keep text-labeled primary actions (like Done/Select) separate.
- Reduce crowding before adding visual decoration.

### D) Search as a destination in tab apps

```swift
Tab(role: .search) {
  SearchScreen()
}
```

### E) Add glass to custom controls

```swift
Button("To Top", systemImage: "chevron.up") {
  // action
}
.padding()
.glassEffect()
```

## 6) Common Migration Smells

- The following indicate likely non-compliance and SHOULD trigger review:
- Custom tab/nav/toolbar backgrounds that were added to "force contrast" on older OS versions.
- Borders behind every bar button.
- Multiple competing focal points in a single bar.
- Search not treated as a first-class destination.
- Toolbar groups separated only by decoration instead of layout/spacing.
- Split views where panes use mismatched edge-effect heights.

## 7) Target-State QA Checklist

1. Navigation MUST present one clear primary action and logically grouped secondary actions.
2. Search SHOULD be quickly reachable (including tab-based flows where applicable).
3. Hierarchy MUST remain consistent across iPhone/iPad/Mac expansions.
4. Sidebars/inspectors SHOULD allow natural content extension behind controls when appropriate.
5. Accessibility MUST be verified for:
- Reduced Transparency
- Increased Contrast
- Reduced Motion
6. Light/Dark legibility and control prominence MUST remain stable.
7. Transitions SHOULD feel spatially connected to source controls (not detached pop-ins).

## 8) What To Read First

Read in this order:
1. Technology overview (`Liquid Glass` + `Adopting Liquid Glass`)
2. WWDC25 Session 219 (`Meet Liquid Glass`)
3. WWDC25 Session 356 (`Get to know the new design system`)
4. WWDC25 Session 256 (`What's new in SwiftUI`)
5. SwiftUI API docs (`glassEffect`, `GlassEffectTransition`, button styles)
6. Landmarks sample (`Building an app with Liquid Glass`)

## Sources

- https://developer.apple.com/documentation/technologyoverviews/liquid-glass
- https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
- https://developer.apple.com/videos/play/wwdc2025/219/
- https://developer.apple.com/videos/play/wwdc2025/356/
- https://developer.apple.com/videos/play/wwdc2025/256/
- https://developer.apple.com/videos/play/wwdc2025/323/
- https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views
- https://developer.apple.com/documentation/swiftui/glasseffecttransition
- https://developer.apple.com/documentation/swiftui/primitivebuttonstyle/glass%28_%3A%29
- https://developer.apple.com/documentation/swiftui/primitivebuttonstyle/card
- https://developer.apple.com/documentation/swiftui/landmarks-building-an-app-with-liquid-glass
- https://developer.apple.com/documentation/swiftui/landmarks-refining-the-system-provided-glass-effect-in-toolbars

## Prevention

- This file MUST remain the baseline policy for new design passes.
- Product-specific addenda MAY document implementation details, but MUST NOT redefine baseline guidance.
