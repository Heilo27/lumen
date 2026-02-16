# ZStack True Center Alignment for Asymmetric Layouts

**Date:** 2026-02-11
**Project:** HideTheWord
**Category:** SwiftUI Layout

## Problem

A three-element toolbar/footer where the center item (button) shifts left or right depending on the width of the side items. Classic HStack + Spacer issue:

```swift
// Center item shifts when sides have different widths
HStack {
    Text("#16")       // narrow
    Spacer()
    ContextButton()   // should be centered
    Spacer()
    masteryView       // wider: ring + "36/50"
}
```

`Spacer()` divides *remaining* space equally, so the center item is centered within the remaining space — not centered on screen.

## Fix

Use a `ZStack` to layer the center item independently from the sides:

```swift
ZStack {
    // Center: truly centered, independent of side widths
    ContextButton(reference: reference)

    // Sides: overlaid at leading/trailing
    HStack {
        Text("#\(order)")
        Spacer()
        masteryView
    }
}
```

The center item is positioned by the ZStack's default `.center` alignment. The HStack with Spacer handles the sides. Neither affects the other's position.

## When to Use

Any time you need a truly centered element flanked by items of unequal or dynamic width:
- Toolbars with variable-width side content
- Footer bars with badges + buttons
- Navigation-style headers without NavigationStack

## Alternative

`.frame(maxWidth: .infinity)` on each of three equal-width containers also works but adds complexity and can clip long content. ZStack is simpler when the center item has a fixed/intrinsic size.
