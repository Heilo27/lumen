#!/usr/bin/env bun
/**
 * Lumen Brand Color Tool
 *
 * Contrast-ratio-targeted palette generation using Leonardo + perceptual
 * uniformity via OKLCH (culori). Companion to color-tool.ts — this one
 * uses npm deps freely; the original stays zero-dep.
 *
 * Commands:
 *   brand-palette <hex> [--mode mono|analogous|complementary]
 *   secondary-palette <hex> [--secondary <hex>]
 *   player-colors <count> --background <hex> [--avoid-hue <degrees>]
 *   semantic-colors <primary-hex>
 *   neutral-scale <hex>
 *   dark-adapt <palette-json-path>
 *   export <palette-json-path> --format swift|json|css
 */

import {
  Color as LeoColor,
  BackgroundColor,
  Theme,
} from "@adobe/leonardo-contrast-colors";
import { formatHex, converter } from "culori";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const toOklch = converter("oklch");

function hexToOklch(hex: string) {
  const c = toOklch(hex);
  if (!c) throw new Error(`Invalid color: ${hex}`);
  return { l: c.l, c: c.c, h: c.h ?? 0 };
}

function oklchToHex(l: number, c: number, h: number): string {
  return formatHex({ mode: "oklch", l, c, h }) ?? "#000000";
}

/** WCAG 2 relative luminance from hex */
function relativeLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const lin = (v: number) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function wcagRating(ratio: number): string {
  // Round to 2 decimal places to match display precision and avoid
  // floating-point edge cases (e.g., 4.4999... displaying as 4.50)
  const r = Math.round(ratio * 100) / 100;
  if (r >= 7) return "AAA";
  if (r >= 4.5) return "AA";
  if (r >= 3) return "AA-large";
  return "FAIL";
}

// Shade names and their target contrast ratios on white background
const SHADE_TARGETS: Record<string, number> = {
  "50": 1.1,
  "100": 1.15,
  "200": 1.4,
  "300": 2.0,
  "400": 3.0,
  "500": 4.5,
  "600": 5.5,
  "700": 7.0,
  "800": 10.0,
  "900": 13.0,
  "950": 16.0,
};

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------

function brandPalette(
  hex: string,
  mode: "mono" | "analogous" | "complementary" = "mono"
) {
  const seed = hexToOklch(hex);

  // Build color keys based on mode
  let colorKeys: string[];
  switch (mode) {
    case "analogous": {
      const h1 = (seed.h - 30 + 360) % 360;
      const h2 = (seed.h + 30) % 360;
      colorKeys = [
        oklchToHex(seed.l, seed.c, h1),
        hex,
        oklchToHex(seed.l, seed.c, h2),
      ];
      break;
    }
    case "complementary": {
      const comp = (seed.h + 180) % 360;
      colorKeys = [hex, oklchToHex(seed.l, seed.c * 0.6, comp)];
      break;
    }
    default:
      colorKeys = [hex];
  }

  const ratios = Object.fromEntries(
    Object.entries(SHADE_TARGETS).map(([shade, ratio]) => [shade, ratio])
  );

  const bg = new BackgroundColor({
    name: "white",
    colorKeys: ["#ffffff"],
    ratios: [1],
  });

  const color = new LeoColor({
    name: "brand",
    colorKeys: colorKeys as any,
    colorspace: "OKLCH" as any,
    ratios,
    smooth: true,
    output: "HEX",
  });

  const theme = new Theme({
    colors: [color],
    backgroundColor: bg,
    lightness: 100,
    output: "HEX",
    formula: "wcag2",
  });

  const results = theme.contrastColors;
  const shades: Record<string, any> = {};

  // Extract the brand color values
  for (const group of results) {
    if ("name" in group && group.name === "brand") {
      for (const val of group.values) {
        const shade = val.name.replace("brand", "");
        const actualContrast = contrastRatio(val.value, "#ffffff");
        shades[shade] = {
          hex: val.value,
          targetContrast: val.contrast,
          actualContrast: parseFloat(actualContrast.toFixed(2)),
          wcag: wcagRating(actualContrast),
          oklch: hexToOklch(val.value),
        };
      }
    }
  }

  return {
    seed: hex,
    mode,
    shades,
  };
}

function secondaryPalette(primaryHex: string, secondaryHex?: string) {
  const primaryOklch = hexToOklch(primaryHex);

  // If no secondary provided, compute complementary hue at 80% chroma
  let secondarySeedHex: string;
  if (secondaryHex) {
    secondarySeedHex = secondaryHex;
  } else {
    const compHue = (primaryOklch.h + 180) % 360;
    const compChroma = primaryOklch.c * 0.8;
    secondarySeedHex = oklchToHex(primaryOklch.l, compChroma, compHue);
  }

  // Generate an 11-shade ramp using mono mode at the secondary hue
  const bg = new BackgroundColor({
    name: "white",
    colorKeys: ["#ffffff"],
    ratios: [1],
  });

  const ratios = Object.fromEntries(
    Object.entries(SHADE_TARGETS).map(([shade, ratio]) => [shade, ratio])
  );

  const color = new LeoColor({
    name: "secondary",
    colorKeys: [secondarySeedHex] as any,
    colorspace: "OKLCH" as any,
    ratios,
    smooth: true,
    output: "HEX",
  });

  const theme = new Theme({
    colors: [color],
    backgroundColor: bg,
    lightness: 100,
    output: "HEX",
    formula: "wcag2",
  });

  const shades: Record<string, any> = {};
  for (const group of theme.contrastColors) {
    if ("name" in group && group.name === "secondary") {
      for (const val of group.values) {
        const shade = val.name.replace("secondary", "");
        const actualContrast = contrastRatio(val.value, "#ffffff");
        shades[shade] = {
          hex: val.value,
          targetContrast: val.contrast,
          actualContrast: parseFloat(actualContrast.toFixed(2)),
          wcag: wcagRating(actualContrast),
          oklch: hexToOklch(val.value),
        };
      }
    }
  }

  return {
    primarySeed: primaryHex,
    secondarySeed: secondarySeedHex,
    mode: "mono",
    shades,
  };
}

function playerColors(
  count: number,
  backgroundHex: string,
  avoidHue?: number
) {
  const bgOklch = hexToOklch(backgroundHex);
  const bgIsLight = bgOklch.l > 0.5;

  // Fixed lightness and chroma targets for perceptual uniformity
  let targetL = bgIsLight ? 0.45 : 0.65;
  const targetC = 0.15;

  // Distribute hues evenly, offset from avoidHue if specified
  const hueOffset = avoidHue !== undefined ? (avoidHue + 360 / (count * 2)) % 360 : 0;
  const hueStep = 360 / count;

  const colors: Array<{
    index: number;
    hex: string;
    oklch: { l: number; c: number; h: number };
    contrastOnBg: number;
    wcag: string;
  }> = [];

  for (let i = 0; i < count; i++) {
    const hue = (hueOffset + i * hueStep) % 360;
    let l = targetL;
    let hex = oklchToHex(l, targetC, hue);
    let cr = contrastRatio(hex, backgroundHex);

    // Nudge lightness to meet WCAG AA (4.5:1) on background
    const maxNudges = 20;
    for (let n = 0; n < maxNudges; n++) {
      const roundedCr = Math.round(cr * 100) / 100;
      if (roundedCr >= 4.5) break;
      // Move lightness away from background
      l += bgIsLight ? -0.02 : 0.02;
      l = Math.max(0.1, Math.min(0.95, l));
      hex = oklchToHex(l, targetC, hue);
      cr = contrastRatio(hex, backgroundHex);
    }

    colors.push({
      index: i,
      hex,
      oklch: { l, c: targetC, h: hue },
      contrastOnBg: parseFloat(cr.toFixed(2)),
      wcag: wcagRating(cr),
    });
  }

  return {
    count,
    background: backgroundHex,
    avoidHue: avoidHue ?? null,
    colors,
  };
}

function semanticColors(primaryHex: string) {
  const seed = hexToOklch(primaryHex);

  // Semantic hue offsets based on universal associations
  const semanticDefs = {
    success: { hOffset: 145 - seed.h, targetHue: 145 }, // Green family
    warning: { hOffset: 75 - seed.h, targetHue: 75 }, // Amber family
    error: { hOffset: 25 - seed.h, targetHue: 25 }, // Red family
    info: { hOffset: 230 - seed.h, targetHue: 230 }, // Blue family
  };

  const result: Record<string, any> = {};

  for (const [name, def] of Object.entries(semanticDefs)) {
    // Use natural chroma for each semantic role — readable but clearly colored
    const chroma = 0.14; // Strong enough to read as colored, not so strong as to be garish

    const bg = new BackgroundColor({
      name: "white",
      colorKeys: ["#ffffff"],
      ratios: [1],
    });

    const seedHex = oklchToHex(0.6, chroma, def.targetHue);

    const color = new LeoColor({
      name,
      colorKeys: [seedHex] as any,
      colorspace: "OKLCH" as any,
      ratios: {
        subtle: 1.3,
        light: 2.0,
        base: 4.5,
        strong: 7.0,
        contrast: 12.0,
      },
      smooth: true,
      output: "HEX",
    });

    const theme = new Theme({
      colors: [color],
      backgroundColor: bg,
      lightness: 100,
      output: "HEX",
      formula: "wcag2",
    });

    const variants: Record<string, any> = {};
    for (const group of theme.contrastColors) {
      if ("name" in group && group.name === name) {
        for (const val of group.values) {
          const variant = val.name.replace(name, "");
          const actualContrast = contrastRatio(val.value, "#ffffff");
          variants[variant] = {
            hex: val.value,
            contrast: parseFloat(actualContrast.toFixed(2)),
            wcag: wcagRating(actualContrast),
          };
        }
      }
    }

    result[name] = {
      hue: def.targetHue,
      variants,
    };
  }

  return { primarySeed: primaryHex, semantics: result };
}

function neutralScale(hex: string) {
  const seed = hexToOklch(hex);

  // Tint neutrals toward brand hue with subtle chroma
  const neutralChroma = Math.max(0.01, Math.min(seed.c * 0.12, 0.02));
  const neutralHex = oklchToHex(0.5, neutralChroma, seed.h);

  const bg = new BackgroundColor({
    name: "white",
    colorKeys: ["#ffffff"],
    ratios: [1],
  });

  const ratios = Object.fromEntries(
    Object.entries(SHADE_TARGETS).map(([shade, ratio]) => [shade, ratio])
  );

  const color = new LeoColor({
    name: "neutral",
    colorKeys: [neutralHex] as any,
    colorspace: "OKLCH" as any,
    ratios,
    smooth: true,
    output: "HEX",
  });

  const theme = new Theme({
    colors: [color],
    backgroundColor: bg,
    lightness: 100,
    output: "HEX",
    formula: "wcag2",
  });

  const shades: Record<string, any> = {};
  for (const group of theme.contrastColors) {
    if ("name" in group && group.name === "neutral") {
      for (const val of group.values) {
        const shade = val.name.replace("neutral", "");
        const actualContrast = contrastRatio(val.value, "#ffffff");
        shades[shade] = {
          hex: val.value,
          contrast: parseFloat(actualContrast.toFixed(2)),
          wcag: wcagRating(actualContrast),
          oklch: hexToOklch(val.value),
        };
      }
    }
  }

  return { brandSeed: hex, brandHueTint: seed.h, shades };
}

function darkAdapt(paletteJson: any) {
  const result: Record<string, any> = {};

  // Process each color group in the palette
  const processShades = (
    shades: Record<string, any>,
    groupName: string
  ) => {
    const darkShades: Record<string, any> = {};

    for (const [shade, data] of Object.entries(shades)) {
      if (!data || typeof data !== "object" || !("hex" in data)) continue;

      const ok = hexToOklch(data.hex);

      // Dark mode adaptation:
      // - Invert lightness around 0.5 midpoint
      // - Reduce chroma by 15% to prevent neon effect
      // - Light shades become dark, dark shades become light
      const invertedL = 1.0 - ok.l;
      // Clamp to avoid pure black/white
      const darkL = Math.max(0.08, Math.min(0.95, invertedL));
      const darkC = ok.c * 0.85;

      const darkHex = oklchToHex(darkL, darkC, ok.h);
      const contrastOnDark = contrastRatio(darkHex, "#1c1c1e");

      darkShades[shade] = {
        hex: darkHex,
        lightHex: data.hex,
        contrastOnDark: parseFloat(contrastOnDark.toFixed(2)),
        wcagOnDark: wcagRating(contrastOnDark),
        oklch: { l: darkL, c: darkC, h: ok.h },
      };
    }

    result[groupName] = darkShades;
  };

  // Handle brand palette format
  if (paletteJson.shades) {
    processShades(paletteJson.shades, "brand");
  }

  // Handle semantic colors format
  if (paletteJson.semantics) {
    for (const [name, data] of Object.entries(paletteJson.semantics) as any) {
      if (data.variants) {
        const darkVariants: Record<string, any> = {};
        for (const [variant, vData] of Object.entries(data.variants) as any) {
          const ok = hexToOklch(vData.hex);
          const darkL = Math.max(0.08, Math.min(0.95, 1.0 - ok.l));
          const darkC = ok.c * 0.85;
          const darkHex = oklchToHex(darkL, darkC, ok.h);
          const contrastOnDark = contrastRatio(darkHex, "#1c1c1e");

          darkVariants[variant] = {
            hex: darkHex,
            lightHex: vData.hex,
            contrastOnDark: parseFloat(contrastOnDark.toFixed(2)),
            wcagOnDark: wcagRating(contrastOnDark),
          };
        }
        result[`semantic-${name}`] = darkVariants;
      }
    }
  }

  // Handle neutral scale format
  if (paletteJson.brandHueTint !== undefined && paletteJson.shades) {
    processShades(paletteJson.shades, "neutral");
  }

  return { darkMode: result };
}

function exportTokens(
  paletteJson: any,
  format: "swift" | "json" | "css"
): string {
  const allColors: Record<string, string> = {};

  // Flatten all color data into key-value pairs
  const extractColors = (obj: any, prefix: string) => {
    if (obj.shades) {
      for (const [shade, data] of Object.entries(obj.shades) as any) {
        if (data?.hex) allColors[`${prefix}${shade}`] = data.hex;
      }
    }
    if (obj.semantics) {
      for (const [name, data] of Object.entries(obj.semantics) as any) {
        if (data.variants) {
          for (const [variant, vData] of Object.entries(data.variants) as any) {
            if (vData?.hex) allColors[`${name}${variant}`] = vData.hex;
          }
        }
      }
    }
    if (obj.darkMode) {
      for (const [group, shades] of Object.entries(obj.darkMode) as any) {
        for (const [shade, data] of Object.entries(shades) as any) {
          if (data?.hex) allColors[`${group}Dark${shade}`] = data.hex;
        }
      }
    }
  };

  extractColors(paletteJson, "brand");

  switch (format) {
    case "swift": {
      const lines = ["import SwiftUI", "", "enum BrandPalette {"];
      for (const [name, hex] of Object.entries(allColors)) {
        const r = parseInt(hex.slice(1, 3), 16) / 255;
        const g = parseInt(hex.slice(3, 5), 16) / 255;
        const b = parseInt(hex.slice(5, 7), 16) / 255;
        const camel = name.replace(/-/g, "");
        lines.push(
          `    static let ${camel} = Color(red: ${r.toFixed(3)}, green: ${g.toFixed(3)}, blue: ${b.toFixed(3)})`
        );
      }
      lines.push("}");
      return lines.join("\n");
    }
    case "css": {
      const lines = [":root {"];
      for (const [name, hex] of Object.entries(allColors)) {
        const kebab = name.replace(/([A-Z])/g, "-$1").toLowerCase();
        lines.push(`  --${kebab}: ${hex};`);
      }
      lines.push("}");
      return lines.join("\n");
    }
    case "json":
    default:
      return JSON.stringify(allColors, null, 2);
  }
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

const args = Bun.argv.slice(2);
const command = args[0];

function getFlag(name: string): string | undefined {
  const idx = args.indexOf(`--${name}`);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  return undefined;
}

async function readJsonArg(path: string): Promise<any> {
  const text = await Bun.file(path).text();
  return JSON.parse(text);
}

try {
  switch (command) {
    case "brand-palette": {
      const hex = args[1];
      if (!hex) throw new Error("Usage: brand-palette <hex> [--mode mono|analogous|complementary]");
      const mode = (getFlag("mode") || "mono") as "mono" | "analogous" | "complementary";
      console.log(JSON.stringify(brandPalette(hex, mode), null, 2));
      break;
    }
    case "semantic-colors": {
      const hex = args[1];
      if (!hex) throw new Error("Usage: semantic-colors <primary-hex>");
      console.log(JSON.stringify(semanticColors(hex), null, 2));
      break;
    }
    case "neutral-scale": {
      const hex = args[1];
      if (!hex) throw new Error("Usage: neutral-scale <hex>");
      console.log(JSON.stringify(neutralScale(hex), null, 2));
      break;
    }
    case "dark-adapt": {
      const path = args[1];
      if (!path) throw new Error("Usage: dark-adapt <palette-json-path>");
      const palette = await readJsonArg(path);
      console.log(JSON.stringify(darkAdapt(palette), null, 2));
      break;
    }
    case "export": {
      const path = args[1];
      const format = getFlag("format") || "json";
      if (!path) throw new Error("Usage: export <palette-json-path> --format swift|json|css");
      const palette = await readJsonArg(path);
      console.log(exportTokens(palette, format as any));
      break;
    }
    case "secondary-palette": {
      const hex = args[1];
      if (!hex) throw new Error("Usage: secondary-palette <hex> [--secondary <hex>]");
      const secondary = getFlag("secondary");
      console.log(JSON.stringify(secondaryPalette(hex, secondary), null, 2));
      break;
    }
    case "player-colors": {
      const countStr = args[1];
      const bg = getFlag("background");
      if (!countStr || !bg) throw new Error("Usage: player-colors <count> --background <hex> [--avoid-hue <degrees>]");
      const avoid = getFlag("avoid-hue");
      console.log(JSON.stringify(playerColors(parseInt(countStr, 10), bg, avoid ? parseFloat(avoid) : undefined), null, 2));
      break;
    }
    default:
      console.error(`Unknown command: ${command}`);
      console.error("Commands: brand-palette, secondary-palette, player-colors, semantic-colors, neutral-scale, dark-adapt, export");
      process.exit(1);
  }
} catch (err: any) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
