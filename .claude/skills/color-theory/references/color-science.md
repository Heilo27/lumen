# Color Science Reference

The math and science behind the color theory tool. Reference material for understanding why the tool does what it does.

## Color Spaces

### RGB (Red, Green, Blue)
Additive color model. Each channel 0-255. How screens produce color — three light sources at varying intensities. Good for implementation, bad for human reasoning about color relationships.

### HSL (Hue, Saturation, Lightness)
Cylindrical color model. How humans think about color:
- **Hue**: position on the color wheel (0-360 degrees). Red=0, Green=120, Blue=240.
- **Saturation**: intensity/purity (0=gray, 1=full color). How "colorful" it is.
- **Lightness**: brightness (0=black, 0.5=pure color, 1=white).

HSL is the working space for harmony generation because harmony is fundamentally about hue relationships.

### sRGB vs Display P3
- **sRGB**: standard gamut, what the web uses, what most hex values assume
- **Display P3**: wider gamut available on Apple devices since iPhone 7. ~25% more colors, especially in reds and greens
- The color-tool works in sRGB. For P3, use Xcode asset catalogs with `display-p3` color space

### OKLCH (Oklab Lightness-Chroma-Hue)

The perceptually uniform cylindrical color space used by the brand-color-tool. Addresses the fundamental limitations of HSL:

- **L (Lightness)**: 0–1, perceptually uniform. Unlike HSL lightness, equal L differences look equally different to humans. HSL 50% yellow and HSL 50% blue look nothing alike in brightness — OKLCH fixes this.
- **C (Chroma)**: 0–~0.4, perceptual colorfulness. Unlike HSL saturation, chroma is absolute — comparing chroma across hues is meaningful.
- **H (Hue)**: 0–360°, perceptually uniform hue circle. Hue steps look evenly spaced (unlike HSL where green occupies a disproportionate arc).

**Why OKLCH for brand palettes:** When generating shade ramps (50→950), OKLCH ensures each step looks perceptually even. HSL-based ramps produce visually uneven jumps — the same ΔL in HSL can look dramatic for yellows but subtle for blues. OKLCH ramps look consistent regardless of hue.

**Key OKLCH hue angles:**
| Hue | Color |
|-----|-------|
| 0-30 | Pink → Red |
| 30-90 | Orange → Yellow |
| 90-150 | Yellow-Green → Green |
| 150-210 | Teal → Cyan |
| 210-270 | Blue → Indigo |
| 270-330 | Violet → Magenta |
| 330-360 | Magenta → Pink |

**Gamut considerations:** Not all OKLCH coordinates map to displayable sRGB colors. High chroma + extreme lightness often falls outside sRGB gamut. The culori library clamps to nearest in-gamut color during conversion. Display P3 has a wider gamut and can represent more OKLCH coordinates.

### Leonardo Contrast Colors

Adobe's library for generating color scales that hit specific WCAG contrast ratio targets. Instead of picking colors and checking if they pass, you specify the target contrast ratios and Leonardo finds the colors.

**How it works:**
1. Define color key(s) — the seed colors that define the scale's character
2. Define contrast ratio targets — e.g., `{ "500": 4.5, "700": 7.0 }`
3. Leonardo interpolates through the color keys in the specified colorspace, finding exact colors that hit each contrast target against the background

This inverts the traditional accessibility workflow: instead of "pick color → check contrast → adjust → recheck," it's "specify contrast → get color." Every shade is guaranteed to meet its accessibility target by construction.

## Color Harmony Geometry

All harmony schemes are geometric relationships on the HSL color wheel:

```
        0° (Red)
         |
  330°   |   30°
    \    |    /
     \   |   /
300° ----+---- 60°
     /   |   \
    /    |    \
  270°   |   90°
         |
       180° (Cyan)
```

| Scheme | Geometry | Character |
|--------|----------|-----------|
| Complementary | 180° apart | High contrast, vibrant tension |
| Analogous | ±30° | Harmonious, natural, low contrast |
| Triadic | 120° apart | Balanced energy, playful |
| Split-Complementary | 150° + 210° | Contrast with less tension than complementary |
| Tetradic (Square) | 90° apart | Rich, complex — needs careful balance |
| Monochromatic | Same hue, vary S/L | Elegant, focused, professional |

### Why These Angles Work
Color harmony is rooted in how the human visual system processes color. Complementary colors stimulate opponent color channels (red-green, blue-yellow), creating maximum perceptual contrast. Analogous colors stimulate similar channels, creating perceived unity. Triadic and tetradic create balanced stimulation across all channels.

## WCAG Contrast Calculation

### Relative Luminance
The perceived brightness of a color, accounting for human sensitivity to different wavelengths:

```
L = 0.2126 × R_lin + 0.7152 × G_lin + 0.0722 × B_lin
```

Where linearized channels are:
```
C_lin = C/255 ≤ 0.04045  →  C_lin / 12.92
C_lin = C/255 > 0.04045  →  ((C/255 + 0.055) / 1.055) ^ 2.4
```

The coefficients (0.2126, 0.7152, 0.0722) reflect human vision: most sensitive to green, then red, then blue.

### Contrast Ratio
```
ratio = (L_lighter + 0.05) / (L_darker + 0.05)
```

Range: 1:1 (identical) to 21:1 (black on white).

### WCAG Thresholds
| Level | Normal Text | Large Text (18pt+ / 14pt+ bold) |
|-------|-------------|----------------------------------|
| AA | 4.5:1 | 3.0:1 |
| AAA | 7.0:1 | 4.5:1 |

### Why Apple System Colors Often Fail
Apple's system colors (particularly blue, orange, yellow, teal) are optimized for vibrancy and brand recognition on their hardware, not for strict WCAG compliance as text colors. They work well as tint colors on interactive elements (where large-text rules apply) but often fail for body text. When using system colors for text, prefer `.label` and `.secondaryLabel` semantic colors instead.

## Dark Mode Color Science

### Why Not Just Invert
Inversion destroys color relationships. A warm orange (#FF9500) inverted becomes a cold blue — completely different emotional signal. Dark mode requires independent color design.

### The Desaturation Principle
On dark backgrounds, saturated colors appear to glow (the "neon effect"). The eye is more sensitive to saturation differences in low-light conditions. Reducing saturation by 10-20% counteracts this.

### Lightness Elevation
In light mode, depth is created by shadows (darker = receded). In dark mode, shadows are invisible against dark backgrounds. Instead, depth is created by lightness elevation — higher surfaces are slightly lighter.

### The Tool's Dark Mode Algorithm
For a seed color in HSL(h, s, l):
- **Primary**: HSL(h, s×0.85, min(l+0.10, 0.85)) — slightly desaturated, lightness bumped
- **Muted**: HSL(h, s×0.85×0.6, min(l+0.15, 0.80)) — significantly desaturated for secondary use
- **Vibrant**: HSL(h, s×0.92, min(l+0.08, 0.75)) — minimal desaturation for important accents

## Color Vision Deficiency (CVD)

### Types
- **Protanopia** (~1% of males): Missing red (L) cones. Red appears dark, red-green distinction lost.
- **Deuteranopia** (~5% of males): Missing green (M) cones. Most common. Green-red distinction lost.
- **Tritanopia** (~0.01%): Missing blue (S) cones. Blue-yellow distinction lost. Very rare.

### Simulation Method
CVD simulation applies a matrix transform to linearized RGB values. The matrices model how the missing cone type's response is redistributed across remaining cones:

```
[R']   [m11 m12 m13] [R]
[G'] = [m21 m22 m23] [G]
[B']   [m31 m32 m33] [B]
```

The tool uses the Machado-Oliveira-Fernandes (2009) simulation matrices, which are the current standard for perceptual accuracy.

### Design Implications
- **Never use red+green as the only distinction** (error/success, on/off). ~6% of males can't distinguish them.
- **Add secondary indicators**: icons, labels, patterns, position — not just color.
- iOS provides `UIAccessibility.isDifferentiateWithoutColor` to detect when users have requested non-color indicators.
- The tool warns when protanopia and deuteranopia simulations produce the same hex — meaning the color is ambiguous for the most common form of color blindness.

## Practical Decision Framework

### Choosing a Harmony Scheme

```
Is the app professional/productivity?
  → Monochromatic (one accent hue, vary S/L)

Is the app lifestyle/wellness?
  → Analogous (adjacent hues, natural feel)

Is the app entertainment/game?
  → Complementary or Triadic (energy, contrast)

Is the app creative/kids?
  → Triadic or Tetradic (playful, diverse)

Does the brand already have 2+ colors?
  → Check their hue angles — they may already suggest a scheme
```

### The Accessibility-First Approach
Traditional workflow: pick colors → check accessibility → adjust.
Better workflow: **constrain to accessible lightness ranges first, then explore hue and saturation.**

For text on white: lightness must be ≤45% to hit AA (4.5:1).
For text on dark (#1C1C1E): lightness must be ≥55% to hit AA.

This means the same hue often needs different lightness values for light vs dark mode — which is exactly what the darkmode command generates.
