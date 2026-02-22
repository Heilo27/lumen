---
project: WKS
type: palette-validation
date: 2026-02-21
status: validated
direction: Golden Game Night
depends-on: wks-vision-board
---

# WKS Palette Validation — Golden Game Night

Phase 4 of the WKS Brand Identity epic. Complete accessibility validation of the chosen palette direction.

## Validated Palette

### Core Design Tokens

| Token | Light | Dark | Light Contrast on Surface | Dark Contrast on Surface |
|-------|-------|------|---------------------------|--------------------------|
| Primary (decorative) | #D4A843 | #E8C064 | 2.06:1 (decorative only) | 10.06:1 (AAA) |
| Accent Text (foreground) | #8B6914 | #E8C064 | 4.72:1 (AA) | 10.06:1 (AAA) |
| Secondary | #C85A2A | #C85A2A | 3.94:1 (AA-Large) | N/A |
| Surface | #FAF6F0 | #1C1A16 | -- | -- |
| Card | #FFFBF5 | #252017 | -- | -- |
| Text Primary | #2C2418 | #F5F0E8 | 14.21:1 (AAA) | 15.32:1 (AAA) |
| Text Secondary | #7A6E5E | #A89880 | 4.62:1 (AA) | 6.18:1 (AA) |
| Button Text | #2C2418 | #1C1A16 | 6.91:1 on #D4A843 | 10.06:1 on #E8C064 |

### Key Design Decision: Accent-Text Split

The primary gold (#D4A843) at 2.06:1 on light surfaces fails WCAG for text. The palette introduces a **dedicated foreground-safe gold** (#8B6914) that passes AA at 4.72:1. This split between decorative gold (backgrounds, button fills, glows) and text gold (readable labels, accent text) is essential.

In dark mode, the lighter gold (#E8C064) serves both roles at 10.06:1 (AAA).

### Brand Primary Ramp (50-950)

Light: #FDF3DD #FDEDCB #F7D58E #DDB14E #B88F2C #957119 #846412 #71540B #553F04 #402E02 #2D1F01
Dark:  #030100 #050100 #110100 #301100 #4D2E00 #674B00 #73591A #836A35 #978358 #AA9875 #BBAC90

### Secondary Ramp (50-950)

Light: #FEF2ED #FEEBE4 #FED0BF #F5A383 #E1784D #C35525 #B14817 #9A3A09 #772800 #5B1C00 #421100
Dark:  #030101 #040100 #100000 #370000 #600F00 #832B00 #913B14 #A14F2E #B66D51 #C4866F #D29D8B

### Neutral Ramp (Warm-Tinted, 50-950)

#F4F4F3 #EFEFED #DBDAD7 #BAB7B2 #98948D #7A766E #6C685F #5C5950 #45423B #33312B #24211D

### Semantic Colors

| Semantic | Subtle | Light | Base | Strong | Contrast |
|----------|--------|-------|------|--------|----------|
| Success  | #CEE8CE | #88C68A | #33863B | #1D6625 | #0A3F11 |
| Warning  | #F3DEC7 | #DFAE74 | #A76900 | #814C00 | #532D00 |
| Error    | #FDD9D5 | #F4A29B | #C15450 | #983A37 | #631F1E |
| Info     | #C7E6F9 | #74C0EB | #007EB3 | #005E8A | #003A59 |

Semantic base colors on light surface are at ~4.2:1 (AA-Large). For body text, use the strong variants which pass AA at 7:1+.

### Player Colors (8 equidistant, dual-mode)

| # | Name | Light Mode | Dark Mode | Light/Surface | Dark/Surface |
|---|------|-----------|-----------|---------------|--------------|
| 1 | Amber | #9A5B00 | #CC7900 | 5.04 (AA) | 5.21 (AA) |
| 2 | Olive | #6E6F00 | #959600 | 4.95 (AA) | 5.49 (AA) |
| 3 | Emerald | #147A49 | #21A966 | 4.99 (AA) | 5.73 (AA) |
| 4 | Teal | #007A83 | #00A9B4 | 4.74 (AA) | 6.07 (AA) |
| 5 | Azure | #1A6DAA | #2896E4 | 5.12 (AA) | 5.44 (AA) |
| 6 | Violet | #6B5AAF | #907CE3 | 5.26 (AA) | 5.11 (AA) |
| 7 | Magenta | #9A4C89 | #C668B2 | 5.18 (AA) | 4.98 (AA) |
| 8 | Coral | #B5484B | #DB6467 | 4.88 (AA) | 4.99 (AA) |

All 8 pass WCAG AA on both light (#FAF6F0) and dark (#1C1A16) surfaces using the dual-mode strategy.

## WCAG Failures & Notes

1. **Primary gold (#D4A843) as text on light surfaces:** 2.06:1 FAIL. Resolved by accent-text split (#8B6914).
2. **Secondary (#C85A2A) on light surfaces:** 3.94:1 AA-Large only. Acceptable for decorative use and large text. Do not use for body text.
3. **Semantic base colors on light surfaces:** ~4.2:1 (AA-Large only). Use strong variants for body text. Use base for large headings and icons.
4. **Tool-generated player colors on light surfaces:** FAIL (2.6-3.2:1). Resolved with dedicated darkened light-mode variants.

## Color Blindness Assessment

- **Protanopia/Deuteranopia:** Gold shifts to olive-yellow, secondary shifts to olive. Potential confusion mitigated by shape/position differentiation. Player colors compress in red-green axis but player identity is conveyed through name + dot + rank, not color alone.
- **Tritanopia:** Gold shifts to pink, secondary shifts to warm red. Remains distinguishable.
- **Overall:** Safe because WKS never uses color as the sole information carrier.

## Migration from berryApricot

- `accentWarm` token eliminated (single-palette identity)
- New `accentText` token added
- `buttonText` changes from white to dark
- Glass card modifier deprecated
- Background simplifies (removes radial gradients, noise, heavy vignette)
- ~30-50 code touch points across the codebase
- Token architecture unchanged

## Playground

Interactive validation: `~/Development/whos-keeping-score/docs/playgrounds/wks-palette-explorer.html`

## All Intermediate Data

Palette JSON saved to `/tmp/brand-kit/`:
- `primary.json` — Brand ramp
- `secondary.json` — Secondary ramp
- `neutral.json` — Neutral ramp
- `semantic.json` — Semantic colors
- `player-colors.json` — Tool-generated player colors
- `dark-primary.json` — Dark mode brand ramp
- `dark-secondary.json` — Dark mode secondary ramp
- `dark-semantic.json` — Dark mode semantic colors
