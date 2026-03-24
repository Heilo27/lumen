---
name: design-system
description: Generate a complete, installable design system for a HeiloProjects app from
  brand kit output. Produces Swift token files, Xcode .xcassets color sets, a token
  gallery PNG, and integration guide. Activates when a brand kit is ready and needs
  to be turned into production code.
user-invocable: false
---

# Design System Creation

Turn a brand kit's palette data into a production-ready, installable design system for a HeiloProjects SwiftUI app. Produces Swift files, Xcode color assets, visual gallery, and integration docs.

## When to Activate

- Brand kit (Phase 2) output is ready and approved by Joel
- Starting a new HeiloProjects app that needs its design system scaffolded
- Migrating an existing app from ad-hoc colors to a structured design system

## Prerequisites

- Brand kit output files in `/tmp/brand-kit/` (primary.json, semantic.json, neutral.json, dark variants)
- `render-engine.ts` (scripts/) must be available
- Target project must exist and follow HeiloProjects structure

## Input

- **Brand kit JSON files:** Output from the brand-kit skill
- **Project name:** Human-readable (e.g., "BeatSmart")
- **Prefix:** HeiloProjects naming prefix (e.g., "BS", "HTW", "WKS")
- **Target directory:** Where to write the design system files (e.g., `~/Development/BeatSmart/apps/Sources/DesignSystem/`)

## Protocol

### Step 1: Generate Swift Token Files

Create four token files following HeiloProjects naming conventions:

#### {PREFIX}Palette.swift

```swift
import SwiftUI

// MARK: - Brand Colors

enum {PREFIX}Palette {
    static let brand50 = Color(red: ..., green: ..., blue: ...)
    // ... through brand950

    static let successSubtle = Color(...)
    // ... all semantic variants

    static let neutral50 = Color(...)
    // ... through neutral950
}

// MARK: - Dark Mode

extension {PREFIX}Palette {
    enum Dark {
        static let brand50 = Color(...)
        // ... all dark variants
    }
}

// MARK: - Adaptive

extension {PREFIX}Palette {
    /// Returns light or dark variant based on color scheme
    static func brand50(for scheme: ColorScheme) -> Color {
        scheme == .dark ? Dark.brand50 : brand50
    }
    // ... adaptive accessors for all colors
}
```

#### {PREFIX}Spacing.swift

```swift
import SwiftUI

enum {PREFIX}Spacing {
    static let xxxs: CGFloat = 2
    static let xxs: CGFloat = 4
    static let xs: CGFloat = 8
    static let sm: CGFloat = 12
    static let md: CGFloat = 16
    static let lg: CGFloat = 24
    static let xl: CGFloat = 32
    static let xxl: CGFloat = 48
    static let xxxl: CGFloat = 64
}
```

#### {PREFIX}Font.swift

```swift
import SwiftUI

enum {PREFIX}Font {
    static let largeTitle = Font.largeTitle.weight(.bold)
    static let title1 = Font.title.weight(.semibold)
    static let title2 = Font.title2.weight(.semibold)
    static let title3 = Font.title3.weight(.medium)
    static let headline = Font.headline
    static let body = Font.body
    static let callout = Font.callout
    static let subheadline = Font.subheadline
    static let footnote = Font.footnote
    static let caption1 = Font.caption
    static let caption2 = Font.caption2
}
```

Adjust weights based on the brand personality from the brand kit.

#### {PREFIX}Radius.swift

```swift
import SwiftUI

enum {PREFIX}Radius {
    static let xs: CGFloat = 4
    static let sm: CGFloat = 8
    static let md: CGFloat = 12
    static let lg: CGFloat = 16
    static let xl: CGFloat = 24
    static let full: CGFloat = 9999
}
```

### Step 2: Generate Xcode .xcassets Color Sets

For each color in the palette, create an `.xcassets` color set directory with a `Contents.json` file supporting light mode, dark mode, and increased contrast appearances.

Reference: `references/xcassets-format.md` for the exact JSON format.

Directory structure:
```
{PREFIX}Colors.xcassets/
├── Contents.json                    (root)
├── Brand/
│   ├── Contents.json                (namespace)
│   ├── brand50.colorset/
│   │   └── Contents.json
│   ├── brand100.colorset/
│   │   └── Contents.json
│   └── ... (through brand950)
├── Semantic/
│   ├── Contents.json
│   ├── successBase.colorset/
│   │   └── Contents.json
│   └── ... (all semantic colors)
└── Neutral/
    ├── Contents.json
    ├── neutral50.colorset/
    │   └── Contents.json
    └── ... (through neutral950)
```

Each colorset provides:
- Default (light mode) value
- Dark appearance value
- High contrast light value
- High contrast dark value

### Step 3: Generate Token Gallery

Build an HTML page showing all design tokens visually. Render to PNG:

```bash
bun scripts/render-engine.ts --input /tmp/design-system/gallery.html --output /tmp/design-system/gallery.png --width 1200 --height 2000 --scale 2
```

Gallery sections:
1. **Color chips** — All palette colors in organized rows with labels
2. **Spacing visualization** — Boxes at each spacing value
3. **Type samples** — Each font style with name and size
4. **Radius examples** — Rounded rectangles at each radius value

### Step 4: Generate Design System README

Write a `README.md` for the design system directory:
- Overview of what's included
- How to use colors (direct access, adaptive access, asset catalog)
- Spacing and typography guidelines
- Adding new tokens

### Step 5: Integration Guide

Provide instructions for wiring the design system into the SwiftUI app:

```swift
// In your app's environment setup:
@Environment(\.colorScheme) private var colorScheme

// Using adaptive colors:
Text("Hello")
    .foregroundStyle({PREFIX}Palette.brand700(for: colorScheme))

// Or via asset catalog:
Text("Hello")
    .foregroundStyle(Color("brand700"))

// Spacing:
.padding({PREFIX}Spacing.md)

// Typography:
.font({PREFIX}Font.headline)

// Radius:
.clipShape(RoundedRectangle(cornerRadius: {PREFIX}Radius.md))
```

## Output

All artifacts saved to the target directory and `/tmp/design-system/`:
- `{PREFIX}Palette.swift` — Color tokens
- `{PREFIX}Spacing.swift` — Spacing tokens
- `{PREFIX}Font.swift` — Typography tokens
- `{PREFIX}Radius.swift` — Corner radius tokens
- `{PREFIX}Colors.xcassets/` — Xcode color asset catalog
- `gallery.png` — Visual token gallery
- `README.md` — Design system documentation

## Evaluation Criteria

- [ ] All Swift files compile without errors
- [ ] `.xcassets` structure is valid (Xcode recognizes the color sets)
- [ ] Token gallery PNG renders all sections clearly
- [ ] Follows HeiloProjects naming conventions (`{PREFIX}*`)
- [ ] Light/dark/increased-contrast all have values
- [ ] Integration guide includes working code examples
- [ ] README is accurate and complete
