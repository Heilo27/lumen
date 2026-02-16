# Xcode .xcassets Color Set Format

Reference for generating `.xcassets` color set `Contents.json` files programmatically.

## Root Contents.json

Every `.xcassets` directory and subdirectory needs a `Contents.json`:

```json
{
  "info": {
    "author": "xcode",
    "version": 1
  }
}
```

For namespace directories (like `Brand/`, `Semantic/`), add `provides-namespace`:

```json
{
  "info": {
    "author": "xcode",
    "version": 1
  },
  "properties": {
    "provides-namespace": true
  }
}
```

## Color Set Contents.json

Each `.colorset/Contents.json` defines color values for different appearances.

### Full Example (Light + Dark + High Contrast)

```json
{
  "colors": [
    {
      "color": {
        "color-space": "srgb",
        "components": {
          "red": "0.000",
          "green": "0.478",
          "blue": "1.000",
          "alpha": "1.000"
        }
      },
      "idiom": "universal"
    },
    {
      "appearances": [
        {
          "appearance": "luminosity",
          "value": "dark"
        }
      ],
      "color": {
        "color-space": "srgb",
        "components": {
          "red": "0.039",
          "green": "0.518",
          "blue": "1.000",
          "alpha": "1.000"
        }
      },
      "idiom": "universal"
    },
    {
      "appearances": [
        {
          "appearance": "contrast",
          "value": "high"
        }
      ],
      "color": {
        "color-space": "srgb",
        "components": {
          "red": "0.000",
          "green": "0.400",
          "blue": "0.900",
          "alpha": "1.000"
        }
      },
      "idiom": "universal"
    },
    {
      "appearances": [
        {
          "appearance": "luminosity",
          "value": "dark"
        },
        {
          "appearance": "contrast",
          "value": "high"
        }
      ],
      "color": {
        "color-space": "srgb",
        "components": {
          "red": "0.078",
          "green": "0.557",
          "blue": "1.000",
          "alpha": "1.000"
        }
      },
      "idiom": "universal"
    }
  ],
  "info": {
    "author": "xcode",
    "version": 1
  }
}
```

## Color Spaces

| Value | Description |
|-------|-------------|
| `srgb` | Standard RGB (most common, default for hex colors) |
| `display-p3` | Wide gamut (Apple devices, richer reds/greens) |
| `extended-srgb` | Extended range sRGB (values outside 0-1) |
| `extended-linear-srgb` | Linear light extended sRGB |

For design system colors generated from hex values, always use `srgb`.

## Component Format

Components are strings representing decimal values from "0.000" to "1.000":

```json
"components": {
  "red": "0.478",
  "green": "0.737",
  "blue": "1.000",
  "alpha": "1.000"
}
```

To convert from hex:
- `#79BCFF` → red: `0x79/0xFF = 0.475`, green: `0xBC/0xFF = 0.737`, blue: `0xFF/0xFF = 1.000`

## Appearance Combinations

| Appearances Array | When Used |
|-------------------|-----------|
| (none) | Default / Light mode |
| `[{luminosity: dark}]` | Dark mode |
| `[{contrast: high}]` | High contrast, light mode |
| `[{luminosity: dark}, {contrast: high}]` | High contrast, dark mode |

## Directory Structure Example

```
Colors.xcassets/
├── Contents.json
├── Brand/
│   ├── Contents.json          (with provides-namespace)
│   ├── brand50.colorset/
│   │   └── Contents.json
│   └── brand500.colorset/
│       └── Contents.json
└── Semantic/
    ├── Contents.json          (with provides-namespace)
    └── successBase.colorset/
        └── Contents.json
```

## Usage in SwiftUI

```swift
// From asset catalog
Color("Brand/brand500")

// With namespace
Color("Semantic/successBase")
```

## Notes

- Xcode validates the structure on project load; malformed JSON will show warnings
- Color names must be unique within their namespace
- The `author` field should always be `"xcode"` for compatibility
- All component values should be formatted as strings with 3 decimal places
