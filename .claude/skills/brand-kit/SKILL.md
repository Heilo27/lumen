---
name: brand-kit
description: Build a complete brand color system from a seed color and personality
  adjectives. Generates palette, semantic colors, neutrals, dark mode, type scale,
  Swift tokens, and a visual brand sheet PNG. Activates when building a new app's
  visual identity or redesigning an existing one.
user-invocable: false
---

# Brand Kit

Build a complete brand color system from seed color(s) and personality. Produces everything needed to implement a design system: palettes, tokens, dark mode, and a visual brand sheet for evaluation.

## When to Activate

- Starting a new JAMDOG app and need a full color system
- Redesigning an existing app's color palette
- Joel provides a seed color and says "build me a brand around this"
- Evaluating brand color options for a project

## Prerequisites

- `brand-color-tool.ts` (color-theory skill) must be available
- `render-engine.ts` (scripts/) must be available
- `bun install` has been run at repo root

## Input

- **Seed color(s):** 1-3 hex values (primary required, secondary/accent optional)
- **Personality adjectives:** 2-4 words describing the brand feel (e.g., "playful, warm, energetic")
- **Target project prefix:** JAMDOG naming prefix (e.g., "BS" for BeatSmart, "HTW" for Hide the Word)
- **Palette mode:** `mono`, `analogous`, or `complementary` (default: choose based on personality)

## Protocol

Execute these steps in order. Save intermediate JSON to `/tmp/brand-kit/` for chaining.

### Step 1: Generate Primary Palette

```bash
mkdir -p /tmp/brand-kit
bun .claude/skills/color-theory/brand-color-tool.ts brand-palette "<seed-hex>" --mode <mode> > /tmp/brand-kit/primary.json
```

Choose mode based on personality:
- **Professional, focused, clean** → `mono`
- **Harmonious, natural, balanced** → `analogous`
- **Energetic, bold, contrasting** → `complementary`

Review the output. Shade 500 should feel like "the brand color." If it drifts too far from the seed, try a different mode.

### Step 2: Generate Semantic Colors

```bash
bun .claude/skills/color-theory/brand-color-tool.ts semantic-colors "<seed-hex>" > /tmp/brand-kit/semantic.json
```

Verify:
- Success green, warning amber, error red, info blue are all distinct
- Base variants pass WCAG AA (4.5:1) on white

### Step 3: Generate Neutral Scale

```bash
bun .claude/skills/color-theory/brand-color-tool.ts neutral-scale "<seed-hex>" > /tmp/brand-kit/neutral.json
```

The neutral ramp should have a subtle tint toward the brand hue. If it looks too gray or too colorful, adjust by trying a nearby hue.

### Step 4: Dark Mode Adaptation

```bash
bun .claude/skills/color-theory/brand-color-tool.ts dark-adapt /tmp/brand-kit/primary.json > /tmp/brand-kit/dark-primary.json
bun .claude/skills/color-theory/brand-color-tool.ts dark-adapt /tmp/brand-kit/semantic.json > /tmp/brand-kit/dark-semantic.json
bun .claude/skills/color-theory/brand-color-tool.ts dark-adapt /tmp/brand-kit/neutral.json > /tmp/brand-kit/dark-neutral.json
```

Verify: Text-weight dark shades (equivalent to 500+) pass WCAG AA on `#1C1C1E` (system dark background).

### Step 5: Increased Contrast Variant

For accessibility, generate a wider lightness range:
- Take the primary palette JSON
- Light shades: push lightness 5% lighter (closer to white)
- Dark shades: push lightness 5% darker (closer to black)

Document the increased contrast values alongside the standard ones.

### Step 6: Type Scale Recommendation

Map to Apple text styles with weight guidance based on personality:

| Style | Size | Weight (Clean) | Weight (Playful) | Weight (Bold) |
|-------|------|----------------|-------------------|---------------|
| Large Title | 34pt | Regular | Medium | Bold |
| Title 1 | 28pt | Regular | Semibold | Bold |
| Title 2 | 22pt | Regular | Semibold | Bold |
| Title 3 | 20pt | Regular | Medium | Semibold |
| Headline | 17pt | Semibold | Bold | Heavy |
| Body | 17pt | Regular | Regular | Regular |
| Callout | 16pt | Regular | Regular | Medium |
| Subheadline | 15pt | Regular | Regular | Regular |
| Footnote | 13pt | Regular | Regular | Regular |
| Caption 1 | 12pt | Regular | Regular | Medium |
| Caption 2 | 11pt | Regular | Regular | Regular |

Recommend a system font or suggest font families that match the personality.

### Step 7: Generate Swift Token File

Generate a Swift source file following JAMDOG naming conventions:

```swift
import SwiftUI

// MARK: - {PREFIX}Palette

enum {PREFIX}Palette {
    // Brand
    static let brand50 = Color(/* ... */)
    // ... through brand950

    // Semantic
    static let successSubtle = Color(/* ... */)
    // ... all semantic variants

    // Neutral
    static let neutral50 = Color(/* ... */)
    // ... through neutral950
}

// MARK: - {PREFIX}Palette+Dark

extension {PREFIX}Palette {
    enum Dark {
        static let brand50 = Color(/* ... */)
        // ... dark mode variants
    }
}
```

Write to `/tmp/brand-kit/{PREFIX}Palette.swift`.

### Step 8: Generate Visual Brand Sheet

Build an HTML page using the `templates/brand-sheet.html` template. Inject all colors as CSS custom properties. Render to PNG:

```bash
bun scripts/render-engine.ts --input /tmp/brand-kit/brand-sheet.html --output /tmp/brand-kit/brand-sheet.png --width 1200 --height 1600 --scale 2
```

The brand sheet should show:
- Brand color ramp (50-950) with hex labels and contrast ratios
- Semantic color families (success, warning, error, info)
- Neutral ramp
- Light vs dark mode comparison
- Type scale samples

### Step 9: Present to Joel

Read the brand sheet PNG and present it. Include:
- The design rationale (why this mode, why these choices)
- Key accessibility metrics (contrast passes/fails)
- Recommended next steps (design system generation, token integration)
- Any concerns or alternatives worth exploring

## Output

All artifacts saved to `/tmp/brand-kit/`:
- `primary.json`, `semantic.json`, `neutral.json` — palette data
- `dark-primary.json`, `dark-semantic.json`, `dark-neutral.json` — dark mode data
- `{PREFIX}Palette.swift` — Swift token file
- `brand-sheet.html` — visual brand sheet source
- `brand-sheet.png` — visual brand sheet render

## Evaluation Criteria

- [ ] All shade 500+ pass WCAG AA (4.5:1) on white
- [ ] Semantic colors are visually distinct from each other
- [ ] Neutral ramp has visible but subtle brand tinting
- [ ] Dark mode text shades pass WCAG AA on #1C1C1E
- [ ] Brand sheet renders cleanly at 1200×1600
- [ ] Swift tokens follow JAMDOG naming conventions
- [ ] The palette "feels" like the personality adjectives
