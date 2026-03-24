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

- Starting a new HeiloProjects app and need a full color system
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
- **Target project prefix:** HeiloProjects naming prefix (e.g., "BS" for BeatSmart, "HTW" for Hide the Word)
- **Palette mode:** `mono`, `analogous`, or `complementary` (default: choose based on personality)
- **Primary appearance:** `light` or `dark` (default: `light`) — determines semantic token mapping direction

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

### Step 1b: Generate Secondary Palette (Optional)

If the brand needs a secondary/accent ramp (e.g., complementary color for CTAs, highlights, or player identification):

```bash
bun .claude/skills/color-theory/brand-color-tool.ts secondary-palette "<seed-hex>" > /tmp/brand-kit/secondary.json
# Or with an explicit secondary color:
bun .claude/skills/color-theory/brand-color-tool.ts secondary-palette "<seed-hex>" --secondary "<secondary-hex>" > /tmp/brand-kit/secondary.json
```

If no secondary hex is specified, the tool auto-computes a complementary hue (primary + 180°) at 80% chroma. Review shade 500 — it should feel like a natural accent partner to the primary.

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
bun .claude/skills/color-theory/brand-color-tool.ts dark-adapt /tmp/brand-kit/secondary.json > /tmp/brand-kit/dark-secondary.json  # if secondary exists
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

### Step 6b: Semantic Token Mapping

Resolve abstract design roles to specific palette shades based on primary appearance. This creates the bridge between palette values and actual UI usage.

**Dark-primary mapping** (`--primary-appearance dark`):

| Token | Resolves To | Verify Against |
|-------|------------|----------------|
| `accent` | brand300 (light palette) | ≥ 4.5:1 on neutral900 |
| `accentSubtle` | brand200 (light palette) | ≥ 3:1 on neutral900 |
| `primaryText` | neutral100 (dark palette) | ≥ 7:1 on neutral900 |
| `secondaryText` | neutral400 (dark palette) | ≥ 4.5:1 on neutral900 |
| `surface` | neutral900 (dark palette) | — (base surface) |
| `surfaceElevated` | neutral800 (dark palette) | ≥ 1.15:1 on neutral900 |
| `onAccent` | neutral950 (dark palette) | ≥ 4.5:1 on brand300 |

**Light-primary mapping** (`--primary-appearance light`, default):

| Token | Resolves To | Verify Against |
|-------|------------|----------------|
| `accent` | brand500 (light palette) | ≥ 4.5:1 on neutral50 |
| `accentSubtle` | brand300 (light palette) | ≥ 3:1 on neutral50 |
| `primaryText` | neutral900 (light palette) | ≥ 7:1 on neutral50 |
| `secondaryText` | neutral600 (light palette) | ≥ 4.5:1 on neutral50 |
| `surface` | neutral50 (light palette) | — (base surface) |
| `surfaceElevated` | white (#FFFFFF) | ≥ 1.15:1 on neutral50 |
| `onAccent` | white (#FFFFFF) | ≥ 4.5:1 on brand500 |

Verify each mapping's contrast ratio using `brand-color-tool.ts`. If any fail, adjust the shade one step lighter/darker until it passes.

### Step 7: Generate Swift Token File

Generate a Swift source file following HeiloProjects naming conventions:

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

    // Secondary (if generated)
    static let secondary50 = Color(/* ... */)
    // ... through secondary950
}

// MARK: - {PREFIX}Palette+Dark

extension {PREFIX}Palette {
    enum Dark {
        static let brand50 = Color(/* ... */)
        // ... dark mode variants
    }
}

// MARK: - {PREFIX}Palette+Semantic

extension {PREFIX}Palette {
    enum Semantic {
        static let accent = Color(/* resolved shade */)
        static let accentSubtle = Color(/* resolved shade */)
        static let primaryText = Color(/* resolved shade */)
        static let secondaryText = Color(/* resolved shade */)
        static let surface = Color(/* resolved shade */)
        static let surfaceElevated = Color(/* resolved shade */)
        static let onAccent = Color(/* resolved shade */)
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
- Secondary color ramp (if generated)
- Primary appearance indicator

### Step 8b: Generate Brand Exploration Playground

Generate an interactive HTML playground that lets Joel explore the brand visually. Uses Claude Code playground plugin conventions:

- Single self-contained HTML file, inline CSS/JS, no external dependencies
- Controls panel (left): palette selector, light/dark toggle, hue/saturation adjusters, theme variant switcher
- Live preview (right): mock UI surfaces (cards, buttons, text, headers) rendered with the selected palette
- Prompt output (bottom): natural language description of the chosen direction, copy button

**Playground features:**
- Toggle between candidate palettes (if exploring multiple directions)
- Switch light/dark mode on mock UI surfaces
- Live WCAG contrast ratio display for text/surface pairs
- Compare "current" vs "proposed" palettes side by side
- Mock project-specific components (e.g., WKS: score card, player row, game summary, primary button)
- Presets for each theme variant (e.g., mintMango, berryApricot, oceanCitrus, or new candidates)

Save to the target project repo: `{project}/docs/playgrounds/{project}-brand-exploration.html`

**Note:** The brand-sheet PNG (Step 8) remains as the final codified output. The playground is the exploration tool that *produces* the decisions the brand sheet documents.

### Step 9: Present to Joel

Read the brand sheet PNG and present it. Include:
- The design rationale (why this mode, why these choices)
- Key accessibility metrics (contrast passes/fails)
- Recommended next steps (design system generation, token integration)
- Any concerns or alternatives worth exploring

### Step 9b: Generate Player Colors (Games Only)

For multiplayer game projects (BeatSmart, etc.), generate perceptually equidistant player colors:

```bash
bun .claude/skills/color-theory/brand-color-tool.ts player-colors 8 --background "<dark-surface-hex>" --avoid-hue <brand-hue>
```

Add to the Swift token file:

```swift
extension {PREFIX}Palette {
    static let playerColors: [Color] = [
        Color(/* player 0 */),
        // ...
    ]
}
```

Verify all player colors pass WCAG AA on the game's primary background.

## Output

All artifacts saved to `/tmp/brand-kit/`:
- `primary.json`, `semantic.json`, `neutral.json` — palette data
- `dark-primary.json`, `dark-semantic.json`, `dark-neutral.json` — dark mode data
- `secondary.json`, `dark-secondary.json` — secondary palette data (if generated)
- `{PREFIX}Palette.swift` — Swift token file
- `brand-sheet.html` — visual brand sheet source
- `brand-sheet.png` — visual brand sheet render

## Evaluation Criteria

- [ ] All shade 500+ pass WCAG AA (4.5:1) on white
- [ ] Semantic colors are visually distinct from each other
- [ ] Neutral ramp has visible but subtle brand tinting
- [ ] Dark mode text shades pass WCAG AA on #1C1C1E
- [ ] Brand sheet renders cleanly at 1200×1600
- [ ] Swift tokens follow HeiloProjects naming conventions
- [ ] The palette "feels" like the personality adjectives
- [ ] Secondary ramp (if generated) has clean hue separation from primary
- [ ] Semantic token mappings pass stated contrast thresholds
- [ ] Player colors (if generated) are perceptually equidistant and WCAG AA compliant
