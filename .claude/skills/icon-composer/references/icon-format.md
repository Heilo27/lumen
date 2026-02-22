# Apple Icon Composer `.icon` Format Reference

Reverse-engineered from Xcode 26 Icon Composer output. The `.icon` bundle is a directory containing an `icon.json` manifest and an `Assets/` folder with image layers.

## Directory Structure

```
AppIcon.icon/
├── icon.json          # Manifest: layers, fills, Liquid Glass properties
└── Assets/
    └── foreground.svg # (or .png) — layer image files
```

## `icon.json` Schema

```json
{
  "fill": { /* background fill */ },
  "groups": [ /* layer groups with Liquid Glass properties */ ],
  "supported-platforms": { /* platform shape mapping */ }
}
```

### Top-Level `fill`

Background fill behind all layers. Two formats:

**Solid:**
```json
{
  "fill": {
    "solid": "srgb:0.83137,0.65882,0.26275,1.00000"
  }
}
```

**Linear Gradient:**
```json
{
  "fill": {
    "linear-gradient": [
      "display-p3:0.41374,0.81173,0.85650,1.00000",
      "display-p3:0.46941,0.81295,0.49246,1.00000"
    ],
    "orientation": {
      "start": { "x": 0.5, "y": 0 },
      "stop": { "x": 0.63, "y": 0.73 }
    }
  }
}
```

### Color Format

Colors are strings: `colorspace:R,G,B,A`

- **Colorspaces:** `srgb` or `display-p3`
- **Values:** 0–1 normalized floats, 5 decimal places
- **Alpha:** Always `1.00000` for opaque

**Hex → sRGB conversion:**
```
R = (hexR / 255).toFixed(5)
G = (hexG / 255).toFixed(5)
B = (hexB / 255).toFixed(5)
A = "1.00000"
```

Example: `#D4A843` → `srgb:0.83137,0.65882,0.26275,1.00000`

### Groups

Array of layer groups. Each group has independent Liquid Glass properties.

```json
{
  "groups": [
    {
      "layers": [ /* layer objects */ ],
      "shadow": {
        "kind": "neutral",
        "opacity": 0.5
      },
      "translucency": {
        "enabled": true,
        "value": 0.5
      }
    }
  ]
}
```

#### Shadow

- `kind`: `"neutral"` (standard drop shadow)
- `opacity`: 0–1 float (0.5 = default)

#### Translucency (Liquid Glass)

- `enabled`: boolean
- `value`: 0–1 float (0 = opaque, 1 = fully translucent, 0.5 = default)

### Layers

Each layer references an image file in `Assets/`.

```json
{
  "blend-mode": "normal",
  "fill": { /* optional: layer-level fill/tint */ },
  "image-name": "foreground.svg",
  "name": "foreground",
  "opacity": 1,
  "position": {
    "scale": 0.75,
    "translation-in-points": [0, -12.6]
  }
}
```

#### Properties

| Property | Type | Description |
|----------|------|-------------|
| `blend-mode` | string | Blend mode: `"normal"`, `"multiply"`, etc. |
| `fill` | object | Optional fill/tint (same format as top-level fill) |
| `image-name` | string | Filename in `Assets/` directory |
| `name` | string | Display name for the layer |
| `opacity` | number | 0–1 float |
| `position.scale` | number | Scale factor (0.75 = 75% of canvas) |
| `position.translation-in-points` | [x, y] | Offset from center in points |

#### Position

- `scale`: Relative to icon canvas. `1.0` = full size, `0.75` = typical foreground scale.
- `translation-in-points`: `[x, y]` offset. `[0, 0]` = centered. Negative Y = shift up.

### Supported Platforms

Maps icon shapes to platforms:

```json
{
  "supported-platforms": {
    "circles": ["watchOS"],
    "squares": "shared"
  }
}
```

- `circles`: Array of platforms using circular mask (typically `["watchOS"]`)
- `squares`: `"shared"` (all other platforms) or array of specific platforms

## SVG Requirements for Icon Composer

- Use `viewBox` attribute (e.g., `viewBox="0 0 512 512"`)
- Omit `width`/`height` on root `<svg>` — Icon Composer scales to fit
- Add XML namespace: `xmlns="http://www.w3.org/2000/svg"`
- **No `<feDropShadow>` filters** — Liquid Glass handles shadows via the `shadow` property
- Inline all styles (no `<style>` blocks or external CSS)
- Deterministic IDs (no random suffixes — avoid conflicts if re-exported)

## PNG Fallback

If Icon Composer rejects an SVG (unsupported filter, complex path, etc.):
1. Render SVG to PNG at 1024×1024 @1x via `render-engine.ts`
2. Reference the `.png` file in `image-name` instead
3. Icon Composer accepts PNG without issues

## Liquid Glass Design Guidelines

Per Apple HIG:
- Let the system handle depth and shadows — don't bake them into the image
- Use bold, simple shapes that read well through glass refraction
- Test with different wallpapers (light, dark, colorful)
- Translucency 0.5 is a good default — adjust based on visual density
- Shadow opacity 0.5 is neutral — increase for heavier elements
