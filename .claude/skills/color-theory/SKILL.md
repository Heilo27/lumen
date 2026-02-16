---
name: color-theory
description: Color theory toolkit for building palettes, checking accessibility,
  generating dark mode variants, converting between color formats, sampling colors
  from images, and rendering visual comparisons to PNG. Includes a zero-dependency
  Bun script for color math, PNG decoding/encoding, and bitmap rendering. Activates
  when working with design systems, color selection, accessibility audits, or any
  task involving color decisions.
user-invocable: false
---

# Color Theory

Color palette generation, harmony calculation, accessibility checking, format conversion, and visual rendering to PNG. Backed by a Bun script that handles the math and bitmap rendering — no external dependencies.

## When to Activate

Use this skill when:
- Building or evolving a design system's color tokens
- Choosing accent colors, brand colors, or theme colors
- Checking accessibility compliance (WCAG contrast ratios)
- Creating dark mode variants for custom colors
- Evaluating whether a color palette works for color-blind users
- Converting colors between formats (hex, RGB, HSL, SwiftUI, CSS)
- Reviewing color choices in screenshots or code
- Sampling exact colors from screenshots or images (AI eyedropper)
- Extracting the dominant color palette from any PNG image
- Visually comparing palette options by rendering to PNG and evaluating the result

## The Tool

**Location:** `.claude/skills/color-theory/color-tool.ts`

Run with Bun — zero dependencies, pure color math:

```bash
bun .claude/skills/color-theory/color-tool.ts <command> [args]
```

### Commands

| Command | Purpose | Example |
|---------|---------|---------|
| `palette <hex> [scheme]` | Generate color harmonies | `palette "#007AFF" analogous` |
| `contrast <fg> <bg>` | WCAG contrast ratio check | `contrast "#007AFF" "#FFFFFF"` |
| `tints <hex> [steps]` | Tints (lighter) and shades (darker) | `tints "#34C759" 5` |
| `darkmode <hex>` | Dark mode variants with contrast checks | `darkmode "#FF9500"` |
| `convert <hex>` | All formats (hex, RGB, HSL, SwiftUI, CSS) | `convert "#34C759"` |
| `analyze <hex>` | Full analysis (everything at once) | `analyze "#007AFF"` |
| `accessible-pairs <hex>` | Find accessible fg/bg combinations | `accessible-pairs "#FF3B30"` |
| `blindness <hex>` | Color vision deficiency simulation | `blindness "#FF3B30"` |
| `sample <png> <x> <y>` | Sample pixel color at coordinates | `sample screenshot.png 100 200` |
| `extract <png> [count]` | Extract dominant colors from image | `extract screenshot.png 8` |

### Harmony Schemes

`complementary`, `analogous`, `triadic`, `split-complementary`, `tetradic`, `monochromatic`, or `all`

### Visual Commands (PNG Output)

These commands render colors to PNG images — use them to **see** colors, evaluate emotional fit, and compare palettes visually.

| Command | Purpose | Example |
|---------|---------|---------|
| `swatch <hex1> <hex2> ...` | Render labeled color swatches in a row | `swatch "#007AFF" "#34C759" "#FF3B30"` |
| `render <hex> [scheme]` | Palette comparison — all schemes side by side | `render "#007AFF" all` |
| `render-darkmode <hex>` | Light vs dark mode variants with backgrounds | `render-darkmode "#FF9500"` |

PNG files are written to the current directory. Read them with the Read tool to visually evaluate.

**Why this matters:** JSON tells you the math. PNGs let you *feel* whether colors work together. Use `render` to compare harmony schemes at a glance, then drill into the winner with `analyze` for the numbers.

### Output

**JSON commands** output structured data:
- Colors as hex strings (`#RRGGBB`)
- HSL values (h: degrees, s: 0-1, l: 0-1)
- WCAG ratings: `AAA`, `AA`, `AA-large-only`, or `FAIL`
- SwiftUI code: ready-to-paste `Color(red:green:blue:)` and `UIColor` initializers

**PNG commands** output image files with labeled swatches, scheme names, and hex values rendered directly into the bitmap.

## Workflow: Building a Palette

### From a seed color

1. **Start with `analyze`** to understand the seed color's properties, harmonies, and accessibility profile
2. **Render all schemes** with `render <hex> all` to visually compare harmony options side by side
3. **Pick a harmony scheme** based on the app's personality:
   - Monochromatic: professional, focused (most iOS apps)
   - Analogous: harmonious, natural (lifestyle, wellness)
   - Complementary: high energy, contrast (games, media)
   - Triadic: playful, vibrant (kids, creative tools)
4. **Check contrast** for every text-on-background combination — AA minimum, AAA preferred
5. **Generate dark mode variants** with `render-darkmode <hex>` to see light/dark side by side
6. **Run blindness simulation** — ensure no state is communicated by color alone

### From an existing palette

1. **Convert each color** to get HSL values — look for hue coherence
2. **Check all pairings** with `contrast` — find violations
3. **Run blindness** on critical pairs (error red vs success green is a classic failure)
4. **Generate accessible variants** with `accessible-pairs` if any combination fails

### From a screenshot or image

1. **Extract the palette** with `extract screenshot.png 8` to pull dominant colors automatically
2. **Sample specific elements** with `sample screenshot.png <x> <y>` to get exact colors at coordinates
3. **Review the extracted palette** — the output includes contrast pairs between all extracted colors
4. **Feed into other commands** — use extracted hex values with `analyze`, `contrast`, or `blindness`

This is the AI eyedropper: extract precise hex values from any screenshot, then run the full color analysis pipeline on what you find.

## Color Principles (Quick Reference)

### The 60-30-10 Rule
- 60% dominant (background surfaces)
- 30% secondary (cards, sections)
- 10% accent (CTAs, selection, brand)

### Saturation = Hierarchy
- Saturated → foreground, interactive, important
- Desaturated → background, passive, decorative
- Two equally saturated colors compete for attention

### Dark Mode Is Not Inversion
- Elevate with lightness (lighter = higher surface)
- Reduce saturation 10-15% to prevent neon effect
- Avoid pure black (#000000) except for OLED
- Shadows are invisible — use elevation or subtle borders

### Accessibility Non-Negotiables
- 4.5:1 contrast ratio for normal text (WCAG AA)
- 3.0:1 for large text (18pt+ or 14pt+ bold)
- 7.0:1 for enhanced contrast (WCAG AAA)
- Color must never be the sole indicator of state
- Test with protanopia + deuteranopia simulations (cover ~6% of males)

## Platform Reference

### iOS System Colors
| Color | Hex (Light) | Notes |
|-------|-------------|-------|
| Blue | `#007AFF` | System tint. AA-large only on white (4.02:1) |
| Green | `#34C759` | Success. Shifts significantly under protanopia |
| Red | `#FF3B30` | Destructive. Becomes yellow-green for red-blind users |
| Orange | `#FF9500` | Warning. FAILS contrast on white (2.2:1) |
| Yellow | `#FFCC00` | Caution. Very poor contrast on white |
| Purple | `#AF52DE` | Accent alternative |
| Pink | `#FF2D55` | Accent alternative |
| Teal | `#5AC8FA` | Info. Poor contrast on white |

Note: Apple prioritizes vibrancy over strict WCAG compliance in their system colors. When building accessible apps, you may need darker variants of these colors for text use.

## Brand Palette Commands

A companion tool for contrast-ratio-targeted palette generation using Leonardo and OKLCH perceptual color science. Uses npm dependencies (unlike the zero-dep color-tool.ts).

**Location:** `.claude/skills/color-theory/brand-color-tool.ts`

```bash
bun .claude/skills/color-theory/brand-color-tool.ts <command> [args]
```

### Commands

| Command | Purpose | Example |
|---------|---------|---------|
| `brand-palette <hex> [--mode]` | 11-shade scale (50-950) with contrast-ratio targets | `brand-palette "#007AFF" --mode mono` |
| `semantic-colors <hex>` | Success/warning/error/info families tuned to brand | `semantic-colors "#007AFF"` |
| `neutral-scale <hex>` | 11-step neutral ramp tinted toward brand hue | `neutral-scale "#007AFF"` |
| `dark-adapt <json>` | Light→dark mode adaptation (OKLCH lightness inversion) | `dark-adapt /tmp/palette.json` |
| `export <json> --format` | Design token output (swift, json, css) | `export /tmp/palette.json --format swift` |

### Palette Modes

- **mono** (default): Single seed color, 11 shades via contrast interpolation
- **analogous**: Seed ± 30° hue, richer gradient across the scale
- **complementary**: Seed + 180° complement blended in for tension

### Shade Scale Contrast Targets

| Shade | Target CR | Use |
|-------|----------|-----|
| 50-200 | 1.1-1.4:1 | Backgrounds, decorative |
| 300-400 | 2.0-3.0:1 | Borders, large text AA |
| 500 | 4.5:1 | Normal text AA |
| 600-700 | 5.5-7.0:1 | Strong text, AAA |
| 800-950 | 10-16:1 | High contrast |

### Workflow: Brand Color → Full System

1. `brand-palette` — generate the primary 11-shade scale
2. `semantic-colors` — generate success/warning/error/info families
3. `neutral-scale` — generate brand-tinted neutral ramp
4. `dark-adapt` — generate dark mode variants for all palettes
5. `export` — output as Swift tokens, JSON, or CSS custom properties

All output as JSON to stdout. Chain commands by saving intermediate JSON to files.

## Theoretical Foundation

Consult `references/color-science.md` for the color math behind the tool — color spaces, harmony geometry, WCAG luminance calculation, and color vision deficiency simulation.
