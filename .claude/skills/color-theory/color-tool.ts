#!/usr/bin/env bun

/**
 * Color Theory Tool
 *
 * Zero-dependency color palette generator, harmony calculator, and accessibility checker.
 * Designed for AI agents building design systems on Apple platforms.
 *
 * Usage:
 *   bun color-tool.ts palette <hex> [scheme]       — Generate harmonious palette
 *   bun color-tool.ts contrast <fg-hex> <bg-hex>   — Check WCAG contrast ratio
 *   bun color-tool.ts tints <hex> [steps]           — Generate tints and shades
 *   bun color-tool.ts darkmode <hex>                — Generate dark mode variant
 *   bun color-tool.ts convert <hex>                 — Convert to all formats
 *   bun color-tool.ts analyze <hex>                 — Full analysis (all of the above)
 *   bun color-tool.ts accessible-pairs <hex>        — Find accessible text/bg combos
 *   bun color-tool.ts blindness <hex>               — Simulate color vision deficiencies
 *   bun color-tool.ts sample <png> <x> <y>           — Sample pixel color at coordinates
 *   bun color-tool.ts extract <png> [count]          — Extract dominant colors from image
 *   bun color-tool.ts swatch <hex...> -o <path>      — Render color swatches to PNG
 *   bun color-tool.ts render <hex> [scheme] -o <p>   — Render full palette visualization
 */

import { deflateSync, inflateSync } from "node:zlib";

// ─── Types ────────────────────────────────────────────────────────────────────

type RGB = { r: number; g: number; b: number };
type HSL = { h: number; s: number; l: number };

type HarmonyScheme =
  | "complementary"
  | "analogous"
  | "triadic"
  | "split-complementary"
  | "tetradic"
  | "monochromatic";

// ─── Color Space Conversion ──────────────────────────────────────────────────

function parseHex(hex: string): RGB {
  const clean = hex.replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(`Invalid hex color: ${hex}. Expected format: #RRGGBB or RRGGBB`);
  }
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function toHex(rgb: RGB): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const r = clamp(rgb.r).toString(16).padStart(2, "0");
  const g = clamp(rgb.g).toString(16).padStart(2, "0");
  const b = clamp(rgb.b).toString(16).padStart(2, "0");
  return `#${r}${g}${b}`.toUpperCase();
}

function rgbToHsl(rgb: RGB): HSL {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  if (max === min) return { h: 0, s: 0, l };

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;

  return { h: h * 360, s, l };
}

function hslToRgb(hsl: HSL): RGB {
  const { h, s, l } = hsl;
  const hNorm = ((h % 360) + 360) % 360;

  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }

  const hue2rgb = (p: number, q: number, t: number): number => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hFrac = hNorm / 360;

  return {
    r: Math.round(hue2rgb(p, q, hFrac + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hFrac) * 255),
    b: Math.round(hue2rgb(p, q, hFrac - 1 / 3) * 255),
  };
}

// ─── Color Harmony ───────────────────────────────────────────────────────────

function rotateHue(hsl: HSL, degrees: number): HSL {
  return { h: (hsl.h + degrees + 360) % 360, s: hsl.s, l: hsl.l };
}

function generateHarmony(hex: string, scheme: HarmonyScheme): { name: string; colors: { hex: string; role: string; hsl: HSL }[] } {
  const rgb = parseHex(hex);
  const hsl = rgbToHsl(rgb);

  const makeEntry = (h: HSL, role: string) => ({
    hex: toHex(hslToRgb(h)),
    role,
    hsl: { h: Math.round(h.h), s: Math.round(h.s * 100) / 100, l: Math.round(h.l * 100) / 100 },
  });

  switch (scheme) {
    case "complementary":
      return {
        name: "Complementary",
        colors: [
          makeEntry(hsl, "base"),
          makeEntry(rotateHue(hsl, 180), "complement"),
        ],
      };

    case "analogous":
      return {
        name: "Analogous",
        colors: [
          makeEntry(rotateHue(hsl, -30), "analogous-cool"),
          makeEntry(hsl, "base"),
          makeEntry(rotateHue(hsl, 30), "analogous-warm"),
        ],
      };

    case "triadic":
      return {
        name: "Triadic",
        colors: [
          makeEntry(hsl, "base"),
          makeEntry(rotateHue(hsl, 120), "triadic-2"),
          makeEntry(rotateHue(hsl, 240), "triadic-3"),
        ],
      };

    case "split-complementary":
      return {
        name: "Split-Complementary",
        colors: [
          makeEntry(hsl, "base"),
          makeEntry(rotateHue(hsl, 150), "split-1"),
          makeEntry(rotateHue(hsl, 210), "split-2"),
        ],
      };

    case "tetradic":
      return {
        name: "Tetradic (Square)",
        colors: [
          makeEntry(hsl, "base"),
          makeEntry(rotateHue(hsl, 90), "tetradic-2"),
          makeEntry(rotateHue(hsl, 180), "tetradic-3"),
          makeEntry(rotateHue(hsl, 270), "tetradic-4"),
        ],
      };

    case "monochromatic":
      return {
        name: "Monochromatic",
        colors: [
          makeEntry({ h: hsl.h, s: hsl.s, l: Math.min(hsl.l + 0.3, 0.95) }, "lightest"),
          makeEntry({ h: hsl.h, s: hsl.s, l: Math.min(hsl.l + 0.15, 0.9) }, "light"),
          makeEntry(hsl, "base"),
          makeEntry({ h: hsl.h, s: hsl.s, l: Math.max(hsl.l - 0.15, 0.1) }, "dark"),
          makeEntry({ h: hsl.h, s: hsl.s, l: Math.max(hsl.l - 0.3, 0.05) }, "darkest"),
        ],
      };
  }
}

function allHarmonies(hex: string) {
  const schemes: HarmonyScheme[] = [
    "complementary",
    "analogous",
    "triadic",
    "split-complementary",
    "tetradic",
    "monochromatic",
  ];
  return schemes.map((s) => generateHarmony(hex, s));
}

// ─── WCAG Contrast ───────────────────────────────────────────────────────────

function linearize(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relativeLuminance(rgb: RGB): number {
  return 0.2126 * linearize(rgb.r) + 0.7152 * linearize(rgb.g) + 0.0722 * linearize(rgb.b);
}

function contrastRatio(rgb1: RGB, rgb2: RGB): number {
  const l1 = relativeLuminance(rgb1);
  const l2 = relativeLuminance(rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function wcagRating(ratio: number) {
  return {
    ratio: Math.round(ratio * 100) / 100,
    AA_normal: ratio >= 4.5,
    AA_large: ratio >= 3.0,
    AAA_normal: ratio >= 7.0,
    AAA_large: ratio >= 4.5,
    rating: ratio >= 7.0 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3.0 ? "AA-large-only" : "FAIL",
  };
}

function checkContrast(fgHex: string, bgHex: string) {
  const fg = parseHex(fgHex);
  const bg = parseHex(bgHex);
  const ratio = contrastRatio(fg, bg);
  return {
    foreground: toHex(fg),
    background: toHex(bg),
    ...wcagRating(ratio),
  };
}

// ─── Tints & Shades ──────────────────────────────────────────────────────────

function generateTints(hex: string, steps = 5) {
  const rgb = parseHex(hex);
  const hsl = rgbToHsl(rgb);
  const result: { hex: string; lightness: number; label: string }[] = [];

  // Shades (darker)
  for (let i = steps; i >= 1; i--) {
    const l = Math.max(hsl.l - (i * hsl.l) / (steps + 1), 0.02);
    const shade = hslToRgb({ h: hsl.h, s: hsl.s, l });
    result.push({
      hex: toHex(shade),
      lightness: Math.round(l * 100),
      label: `shade-${i * 100}`,
    });
  }

  // Base
  result.push({
    hex: toHex(rgb),
    lightness: Math.round(hsl.l * 100),
    label: "base",
  });

  // Tints (lighter)
  for (let i = 1; i <= steps; i++) {
    const l = Math.min(hsl.l + (i * (1 - hsl.l)) / (steps + 1), 0.98);
    const tint = hslToRgb({ h: hsl.h, s: hsl.s, l });
    result.push({
      hex: toHex(tint),
      lightness: Math.round(l * 100),
      label: `tint-${i * 100}`,
    });
  }

  return { seed: toHex(rgb), steps, tints: result };
}

// ─── Dark Mode ───────────────────────────────────────────────────────────────

function generateDarkMode(hex: string) {
  const rgb = parseHex(hex);
  const hsl = rgbToHsl(rgb);

  // Dark mode adjustments per Apple HIG guidance:
  // - Reduce saturation slightly to prevent neon effect
  // - Adjust lightness based on the color's role

  const darkVariant = (s: number, l: number, label: string) => {
    const adjusted = hslToRgb({ h: hsl.h, s, l });
    return {
      hex: toHex(adjusted),
      label,
      hsl: { h: Math.round(hsl.h), s: Math.round(s * 100), l: Math.round(l * 100) },
    };
  };

  // Calculate contrast against standard backgrounds
  const lightBg = parseHex("#FFFFFF");
  const darkBg = parseHex("#1C1C1E"); // iOS systemBackground dark

  const desatS = Math.max(hsl.s * 0.85, 0);

  return {
    seed: toHex(rgb),
    light_mode: {
      hex: toHex(rgb),
      contrast_on_white: wcagRating(contrastRatio(rgb, lightBg)),
    },
    dark_mode: {
      // Primary: slightly desaturated, lightness bumped for dark backgrounds
      primary: darkVariant(desatS, Math.min(hsl.l + 0.1, 0.85), "primary"),
      // Muted: significantly desaturated for secondary elements
      muted: darkVariant(desatS * 0.6, Math.min(hsl.l + 0.15, 0.8), "muted"),
      // Vibrant: less desaturation, for important accents
      vibrant: darkVariant(Math.max(hsl.s * 0.92, 0), Math.min(hsl.l + 0.08, 0.75), "vibrant"),
    },
    contrast_checks: {
      primary_on_dark_bg: wcagRating(
        contrastRatio(
          hslToRgb({ h: hsl.h, s: desatS, l: Math.min(hsl.l + 0.1, 0.85) }),
          darkBg
        )
      ),
      seed_on_white: wcagRating(contrastRatio(rgb, lightBg)),
      seed_on_dark_bg: wcagRating(contrastRatio(rgb, darkBg)),
    },
  };
}

// ─── Color Blindness Simulation ──────────────────────────────────────────────

// Simulation matrices for common color vision deficiencies
// Source: Machado, Oliveira, Fernandes (2009)
const CVD_MATRICES = {
  protanopia: [
    // No red cones
    [0.567, 0.433, 0.0],
    [0.558, 0.442, 0.0],
    [0.0, 0.242, 0.758],
  ],
  deuteranopia: [
    // No green cones
    [0.625, 0.375, 0.0],
    [0.7, 0.3, 0.0],
    [0.0, 0.3, 0.7],
  ],
  tritanopia: [
    // No blue cones
    [0.95, 0.05, 0.0],
    [0.0, 0.433, 0.567],
    [0.0, 0.475, 0.525],
  ],
} as const;

function simulateCVD(rgb: RGB, type: keyof typeof CVD_MATRICES): RGB {
  const m = CVD_MATRICES[type];
  // Work in linear RGB for accuracy
  const lr = linearize(rgb.r);
  const lg = linearize(rgb.g);
  const lb = linearize(rgb.b);

  const delinearize = (c: number): number => {
    const v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
    return Math.max(0, Math.min(255, Math.round(v * 255)));
  };

  return {
    r: delinearize(m[0][0] * lr + m[0][1] * lg + m[0][2] * lb),
    g: delinearize(m[1][0] * lr + m[1][1] * lg + m[1][2] * lb),
    b: delinearize(m[2][0] * lr + m[2][1] * lg + m[2][2] * lb),
  };
}

function simulateBlindness(hex: string) {
  const rgb = parseHex(hex);
  return {
    original: toHex(rgb),
    simulations: {
      protanopia: {
        hex: toHex(simulateCVD(rgb, "protanopia")),
        description: "No red cones (~1% of males)",
      },
      deuteranopia: {
        hex: toHex(simulateCVD(rgb, "deuteranopia")),
        description: "No green cones (~5% of males)",
      },
      tritanopia: {
        hex: toHex(simulateCVD(rgb, "tritanopia")),
        description: "No blue cones (~0.01% of population)",
      },
    },
    warning:
      toHex(simulateCVD(rgb, "protanopia")) === toHex(simulateCVD(rgb, "deuteranopia"))
        ? "Protanopia and deuteranopia simulations are identical — this color may be ambiguous for red-green color blind users"
        : null,
  };
}

// ─── Format Conversion ───────────────────────────────────────────────────────

function convertFormats(hex: string) {
  const rgb = parseHex(hex);
  const hsl = rgbToHsl(rgb);
  const normalized = { r: rgb.r / 255, g: rgb.g / 255, b: rgb.b / 255 };

  return {
    hex: toHex(rgb),
    rgb: { r: rgb.r, g: rgb.g, b: rgb.b },
    hsl: {
      h: Math.round(hsl.h),
      s: Math.round(hsl.s * 100),
      l: Math.round(hsl.l * 100),
    },
    css: {
      hex: toHex(rgb).toLowerCase(),
      rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      hsl: `hsl(${Math.round(hsl.h)}, ${Math.round(hsl.s * 100)}%, ${Math.round(hsl.l * 100)}%)`,
    },
    swiftui: {
      srgb: `Color(red: ${normalized.r.toFixed(3)}, green: ${normalized.g.toFixed(3)}, blue: ${normalized.b.toFixed(3)})`,
      uicolor: `UIColor(red: ${normalized.r.toFixed(3)}, green: ${normalized.g.toFixed(3)}, blue: ${normalized.b.toFixed(3)}, alpha: 1.0)`,
    },
    xcode_asset: {
      "color-space": "srgb",
      components: {
        red: normalized.r.toFixed(3),
        green: normalized.g.toFixed(3),
        blue: normalized.b.toFixed(3),
        alpha: "1.000",
      },
    },
  };
}

// ─── Accessible Pair Finder ──────────────────────────────────────────────────

function findAccessiblePairs(hex: string) {
  const rgb = parseHex(hex);
  const hsl = rgbToHsl(rgb);

  const candidates: { hex: string; role: string; ratio: number; rating: string }[] = [];

  // Common backgrounds
  const backgrounds = [
    { hex: "#FFFFFF", name: "White" },
    { hex: "#F2F2F7", name: "iOS systemGroupedBackground" },
    { hex: "#000000", name: "Black" },
    { hex: "#1C1C1E", name: "iOS dark systemBackground" },
    { hex: "#2C2C2E", name: "iOS dark secondarySystemBackground" },
  ];

  for (const bg of backgrounds) {
    const bgRgb = parseHex(bg.hex);
    const ratio = contrastRatio(rgb, bgRgb);
    const rating = wcagRating(ratio);
    candidates.push({
      hex: bg.hex,
      role: `seed on ${bg.name}`,
      ratio: rating.ratio,
      rating: rating.rating,
    });
  }

  // Suggest text colors that work ON the seed color as background
  const textOnSeed: { hex: string; label: string; ratio: number; rating: string }[] = [];
  const testColors = [
    { hex: "#FFFFFF", label: "White text" },
    { hex: "#000000", label: "Black text" },
    { hex: "#F2F2F7", label: "Light gray text" },
    { hex: "#1C1C1E", label: "Dark gray text" },
  ];

  for (const tc of testColors) {
    const tcRgb = parseHex(tc.hex);
    const ratio = contrastRatio(tcRgb, rgb);
    const rating = wcagRating(ratio);
    textOnSeed.push({
      hex: tc.hex,
      label: tc.label,
      ratio: rating.ratio,
      rating: rating.rating,
    });
  }

  // Generate lighter/darker versions that might pass contrast
  const suggestions: { hex: string; adjustment: string; on_white: string; on_dark: string }[] = [];
  const white = parseHex("#FFFFFF");
  const dark = parseHex("#1C1C1E");

  for (const lAdj of [-0.2, -0.15, -0.1, -0.05, 0.05, 0.1, 0.15, 0.2]) {
    const adjusted = hslToRgb({ h: hsl.h, s: hsl.s, l: Math.max(0.05, Math.min(0.95, hsl.l + lAdj)) });
    const onWhite = wcagRating(contrastRatio(adjusted, white));
    const onDark = wcagRating(contrastRatio(adjusted, dark));

    if (onWhite.AA_normal || onDark.AA_normal) {
      suggestions.push({
        hex: toHex(adjusted),
        adjustment: `lightness ${lAdj > 0 ? "+" : ""}${Math.round(lAdj * 100)}%`,
        on_white: onWhite.rating,
        on_dark: onDark.rating,
      });
    }
  }

  return {
    seed: toHex(rgb),
    seed_on_backgrounds: candidates,
    text_on_seed: textOnSeed,
    accessible_variants: suggestions,
  };
}

// ─── Full Analysis ───────────────────────────────────────────────────────────

function analyze(hex: string) {
  return {
    formats: convertFormats(hex),
    harmonies: allHarmonies(hex),
    tints: generateTints(hex, 5),
    dark_mode: generateDarkMode(hex),
    accessibility: findAccessiblePairs(hex),
    color_blindness: simulateBlindness(hex),
  };
}

// ─── PNG Encoder (zero dependencies — raw binary) ────────────────────────────

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c;
}

function crc32(buf: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function u32be(v: number): Uint8Array {
  return new Uint8Array([(v >> 24) & 0xff, (v >> 16) & 0xff, (v >> 8) & 0xff, v & 0xff]);
}

function pngChunk(type: string, data: Uint8Array): Uint8Array {
  const t = new TextEncoder().encode(type);
  const crcBuf = new Uint8Array(t.length + data.length);
  crcBuf.set(t, 0);
  crcBuf.set(data, t.length);
  const chunk = new Uint8Array(4 + 4 + data.length + 4);
  chunk.set(u32be(data.length), 0);
  chunk.set(t, 4);
  chunk.set(data, 8);
  chunk.set(u32be(crc32(crcBuf)), 8 + data.length);
  return chunk;
}

function createPNG(width: number, height: number, pixels: Uint8Array): Uint8Array {
  const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = new Uint8Array(13);
  ihdr.set(u32be(width), 0);
  ihdr.set(u32be(height), 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  // compression, filter, interlace all 0

  // Build raw scanlines: filter byte (0) + row pixels
  const rowBytes = 1 + width * 3;
  const raw = new Uint8Array(height * rowBytes);
  for (let y = 0; y < height; y++) {
    raw[y * rowBytes] = 0; // no filter
    raw.set(pixels.subarray(y * width * 3, (y + 1) * width * 3), y * rowBytes + 1);
  }

  const compressed = new Uint8Array(deflateSync(Buffer.from(raw)));

  const ihdrC = pngChunk("IHDR", ihdr);
  const idatC = pngChunk("IDAT", compressed);
  const iendC = pngChunk("IEND", new Uint8Array(0));

  const png = new Uint8Array(sig.length + ihdrC.length + idatC.length + iendC.length);
  let off = 0;
  for (const part of [sig, ihdrC, idatC, iendC]) {
    png.set(part, off);
    off += part.length;
  }
  return png;
}

// ─── PNG Decoder ──────────────────────────────────────────────────────────────

function readU32be(buf: Uint8Array, off: number): number {
  return ((buf[off] << 24) | (buf[off + 1] << 16) | (buf[off + 2] << 8) | buf[off + 3]) >>> 0;
}

interface DecodedPNG {
  width: number;
  height: number;
  channels: number; // 3 = RGB, 4 = RGBA
  pixels: Uint8Array; // raw RGB(A) pixel data, row-major
}

function decodePNG(data: Uint8Array): DecodedPNG {
  // Verify PNG signature
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  for (let i = 0; i < 8; i++) {
    if (data[i] !== sig[i]) throw new Error("Not a valid PNG file");
  }

  let width = 0, height = 0, bitDepth = 0, colorType = 0;
  const idatChunks: Uint8Array[] = [];
  let offset = 8;

  // Parse chunks
  while (offset < data.length) {
    const length = readU32be(data, offset);
    const type = String.fromCharCode(data[offset + 4], data[offset + 5], data[offset + 6], data[offset + 7]);
    const chunkData = data.subarray(offset + 8, offset + 8 + length);

    if (type === "IHDR") {
      width = readU32be(chunkData, 0);
      height = readU32be(chunkData, 4);
      bitDepth = chunkData[8];
      colorType = chunkData[9];
      if (bitDepth !== 8) throw new Error(`Unsupported bit depth: ${bitDepth}. Only 8-bit PNG supported.`);
      if (colorType !== 2 && colorType !== 6) throw new Error(`Unsupported color type: ${colorType}. Only RGB (2) and RGBA (6) supported.`);
    } else if (type === "IDAT") {
      idatChunks.push(chunkData);
    } else if (type === "IEND") {
      break;
    }

    offset += 12 + length; // 4 length + 4 type + data + 4 crc
  }

  if (width === 0 || height === 0) throw new Error("Missing IHDR chunk");
  if (idatChunks.length === 0) throw new Error("Missing IDAT chunk");

  // Concatenate and decompress IDAT
  const totalLen = idatChunks.reduce((sum, c) => sum + c.length, 0);
  const compressed = new Uint8Array(totalLen);
  let pos = 0;
  for (const chunk of idatChunks) {
    compressed.set(chunk, pos);
    pos += chunk.length;
  }
  const raw = new Uint8Array(inflateSync(Buffer.from(compressed)));

  // Unfilter scanlines
  const channels = colorType === 6 ? 4 : 3;
  const stride = width * channels;
  const bpp = channels; // bytes per pixel (at 8-bit depth)
  const pixels = new Uint8Array(height * stride);

  for (let y = 0; y < height; y++) {
    const scanlineOffset = y * (1 + stride);
    const filterType = raw[scanlineOffset];
    const rowStart = scanlineOffset + 1;

    for (let x = 0; x < stride; x++) {
      const rawByte = raw[rowStart + x];
      let a = 0, b = 0, c_val = 0;

      if (x >= bpp) a = pixels[y * stride + (x - bpp)];
      if (y > 0) b = pixels[(y - 1) * stride + x];
      if (x >= bpp && y > 0) c_val = pixels[(y - 1) * stride + (x - bpp)];

      let result: number;
      switch (filterType) {
        case 0: result = rawByte; break; // None
        case 1: result = (rawByte + a) & 0xff; break; // Sub
        case 2: result = (rawByte + b) & 0xff; break; // Up
        case 3: result = (rawByte + Math.floor((a + b) / 2)) & 0xff; break; // Average
        case 4: { // Paeth
          const p = a + b - c_val;
          const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c_val);
          const pr = pa <= pb && pa <= pc ? a : pb <= pc ? b : c_val;
          result = (rawByte + pr) & 0xff;
          break;
        }
        default: throw new Error(`Unknown PNG filter type: ${filterType}`);
      }
      pixels[y * stride + x] = result;
    }
  }

  return { width, height, channels, pixels };
}

function samplePixel(decoded: DecodedPNG, x: number, y: number): RGB {
  if (x < 0 || x >= decoded.width || y < 0 || y >= decoded.height) {
    throw new Error(`Pixel (${x}, ${y}) out of bounds. Image is ${decoded.width}x${decoded.height}`);
  }
  const i = (y * decoded.width + x) * decoded.channels;
  return { r: decoded.pixels[i], g: decoded.pixels[i + 1], b: decoded.pixels[i + 2] };
}

// ─── Dominant Color Extraction ──────────────────────────────────────────────

function colorDistance(a: RGB, b: RGB): number {
  // Weighted Euclidean — human eye is more sensitive to green, then red, then blue
  const dr = a.r - b.r, dg = a.g - b.g, db = a.b - b.b;
  return Math.sqrt(2 * dr * dr + 4 * dg * dg + 3 * db * db);
}

function extractDominantColors(decoded: DecodedPNG, count: number): { hex: string; rgb: RGB; hsl: HSL; percentage: number }[] {
  // Step 1: Sample pixels (grid sample for large images to stay fast)
  const totalPixels = decoded.width * decoded.height;
  const maxSamples = 50000;
  const step = totalPixels > maxSamples ? Math.ceil(totalPixels / maxSamples) : 1;

  // Step 2: Quantize to reduce color space (round channels to nearest 8)
  const quantize = (v: number) => Math.round(v / 8) * 8;
  const buckets = new Map<string, { rgb: RGB; count: number }>();

  for (let i = 0; i < totalPixels; i += step) {
    const pi = i * decoded.channels;
    const r = decoded.pixels[pi], g = decoded.pixels[pi + 1], b = decoded.pixels[pi + 2];

    // Skip near-transparent pixels in RGBA images
    if (decoded.channels === 4 && decoded.pixels[pi + 3] < 128) continue;

    const qr = quantize(r), qg = quantize(g), qb = quantize(b);
    const key = `${qr},${qg},${qb}`;

    const existing = buckets.get(key);
    if (existing) {
      // Accumulate actual (non-quantized) values for accurate averaging
      existing.rgb.r += r;
      existing.rgb.g += g;
      existing.rgb.b += b;
      existing.count++;
    } else {
      buckets.set(key, { rgb: { r, g, b }, count: 1 });
    }
  }

  // Step 3: Average accumulated colors and sort by frequency
  const sorted = [...buckets.values()]
    .map((b) => ({
      rgb: { r: Math.round(b.rgb.r / b.count), g: Math.round(b.rgb.g / b.count), b: Math.round(b.rgb.b / b.count) },
      count: b.count,
    }))
    .sort((a, b) => b.count - a.count);

  // Step 4: Merge similar colors (within distance threshold)
  const MERGE_THRESHOLD = 50;
  const merged: { rgb: RGB; count: number }[] = [];

  for (const entry of sorted) {
    let found = false;
    for (const m of merged) {
      if (colorDistance(entry.rgb, m.rgb) < MERGE_THRESHOLD) {
        // Weighted merge: keep the more common color's values but combine counts
        const totalCount = m.count + entry.count;
        m.rgb = {
          r: Math.round((m.rgb.r * m.count + entry.rgb.r * entry.count) / totalCount),
          g: Math.round((m.rgb.g * m.count + entry.rgb.g * entry.count) / totalCount),
          b: Math.round((m.rgb.b * m.count + entry.rgb.b * entry.count) / totalCount),
        };
        m.count = totalCount;
        found = true;
        break;
      }
    }
    if (!found) merged.push({ ...entry });
  }

  // Step 5: Return top N
  const sampledTotal = merged.reduce((sum, m) => sum + m.count, 0);
  return merged
    .sort((a, b) => b.count - a.count)
    .slice(0, count)
    .map((m) => ({
      hex: toHex(m.rgb),
      rgb: m.rgb,
      hsl: {
        h: Math.round(rgbToHsl(m.rgb).h),
        s: Math.round(rgbToHsl(m.rgb).s * 100) / 100,
        l: Math.round(rgbToHsl(m.rgb).l * 100) / 100,
      },
      percentage: Math.round((m.count / sampledTotal) * 10000) / 100,
    }));
}

// ─── Bitmap Font (5×7, hex chars only) ───────────────────────────────────────

const FONT: Record<string, number[]> = {
  "0": [0b01110, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001, 0b01110],
  "1": [0b00100, 0b01100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110],
  "2": [0b01110, 0b10001, 0b00001, 0b00110, 0b01000, 0b10000, 0b11111],
  "3": [0b01110, 0b10001, 0b00001, 0b00110, 0b00001, 0b10001, 0b01110],
  "4": [0b00010, 0b00110, 0b01010, 0b10010, 0b11111, 0b00010, 0b00010],
  "5": [0b11111, 0b10000, 0b11110, 0b00001, 0b00001, 0b10001, 0b01110],
  "6": [0b01110, 0b10001, 0b10000, 0b11110, 0b10001, 0b10001, 0b01110],
  "7": [0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b01000, 0b01000],
  "8": [0b01110, 0b10001, 0b10001, 0b01110, 0b10001, 0b10001, 0b01110],
  "9": [0b01110, 0b10001, 0b10001, 0b01111, 0b00001, 0b10001, 0b01110],
  A: [0b01110, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001],
  B: [0b11110, 0b10001, 0b10001, 0b11110, 0b10001, 0b10001, 0b11110],
  C: [0b01110, 0b10001, 0b10000, 0b10000, 0b10000, 0b10001, 0b01110],
  D: [0b11110, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b11110],
  E: [0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b11111],
  F: [0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b10000],
  G: [0b01110, 0b10001, 0b10000, 0b10111, 0b10001, 0b10001, 0b01110],
  H: [0b10001, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001],
  I: [0b01110, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110],
  J: [0b00111, 0b00010, 0b00010, 0b00010, 0b00010, 0b10010, 0b01100],
  K: [0b10001, 0b10010, 0b10100, 0b11000, 0b10100, 0b10010, 0b10001],
  L: [0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b11111],
  M: [0b10001, 0b11011, 0b10101, 0b10101, 0b10001, 0b10001, 0b10001],
  N: [0b10001, 0b11001, 0b10101, 0b10011, 0b10001, 0b10001, 0b10001],
  O: [0b01110, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110],
  P: [0b11110, 0b10001, 0b10001, 0b11110, 0b10000, 0b10000, 0b10000],
  Q: [0b01110, 0b10001, 0b10001, 0b10001, 0b10101, 0b10010, 0b01101],
  R: [0b11110, 0b10001, 0b10001, 0b11110, 0b10100, 0b10010, 0b10001],
  S: [0b01110, 0b10001, 0b10000, 0b01110, 0b00001, 0b10001, 0b01110],
  T: [0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100],
  U: [0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110],
  V: [0b10001, 0b10001, 0b10001, 0b10001, 0b01010, 0b01010, 0b00100],
  W: [0b10001, 0b10001, 0b10001, 0b10101, 0b10101, 0b11011, 0b10001],
  X: [0b10001, 0b10001, 0b01010, 0b00100, 0b01010, 0b10001, 0b10001],
  Y: [0b10001, 0b10001, 0b01010, 0b00100, 0b00100, 0b00100, 0b00100],
  Z: [0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b10000, 0b11111],
  "#": [0b01010, 0b01010, 0b11111, 0b01010, 0b11111, 0b01010, 0b01010],
  "-": [0b00000, 0b00000, 0b00000, 0b11111, 0b00000, 0b00000, 0b00000],
  "(": [0b00010, 0b00100, 0b01000, 0b01000, 0b01000, 0b00100, 0b00010],
  ")": [0b01000, 0b00100, 0b00010, 0b00010, 0b00010, 0b00100, 0b01000],
  " ": [0, 0, 0, 0, 0, 0, 0],
};

// ─── Pixel Rendering ─────────────────────────────────────────────────────────

function fillRect(px: Uint8Array, w: number, x0: number, y0: number, rw: number, rh: number, c: RGB) {
  for (let y = y0; y < y0 + rh && y < Math.floor(px.length / (w * 3)); y++) {
    for (let x = x0; x < x0 + rw && x < w; x++) {
      const i = (y * w + x) * 3;
      px[i] = c.r;
      px[i + 1] = c.g;
      px[i + 2] = c.b;
    }
  }
}

function drawText(px: Uint8Array, imgW: number, text: string, x0: number, y0: number, color: RGB, scale = 2) {
  const charW = 5;
  const charH = 7;
  const gap = 1;
  for (let ci = 0; ci < text.length; ci++) {
    const ch = text[ci].toUpperCase();
    const glyph = FONT[ch];
    if (!glyph) continue;
    const cx = x0 + ci * (charW + gap) * scale;
    for (let row = 0; row < charH; row++) {
      for (let col = 0; col < charW; col++) {
        if (glyph[row] & (1 << (charW - 1 - col))) {
          fillRect(px, imgW, cx + col * scale, y0 + row * scale, scale, scale, color);
        }
      }
    }
  }
}

function textWidth(text: string, scale = 2): number {
  return text.length * (5 + 1) * scale - 1 * scale;
}

// ─── Swatch Rendering ────────────────────────────────────────────────────────

const SWATCH_W = 120;
const SWATCH_H = 80;
const GAP = 6;
const PAD = 20;
const LABEL_H = 24; // space for hex label below swatch
const BG_COLOR: RGB = { r: 245, g: 245, b: 245 };
const LABEL_DARK: RGB = { r: 60, g: 60, b: 60 };
const BORDER: RGB = { r: 220, g: 220, b: 220 };

function renderSwatchRow(hexColors: string[], px: Uint8Array, imgW: number, startX: number, startY: number) {
  for (let i = 0; i < hexColors.length; i++) {
    const rgb = parseHex(hexColors[i]);
    const x = startX + i * (SWATCH_W + GAP);
    const y = startY;

    // 1px border
    fillRect(px, imgW, x - 1, y - 1, SWATCH_W + 2, SWATCH_H + 2, BORDER);
    // Swatch fill
    fillRect(px, imgW, x, y, SWATCH_W, SWATCH_H, rgb);

    // Hex label centered below
    const label = toHex(rgb);
    const tw = textWidth(label, 2);
    const labelX = x + Math.floor((SWATCH_W - tw) / 2);
    drawText(px, imgW, label, labelX, y + SWATCH_H + 6, LABEL_DARK, 2);
  }
}

function buildSwatchPNG(hexColors: string[]): Uint8Array {
  const cols = hexColors.length;
  const imgW = PAD * 2 + cols * SWATCH_W + (cols - 1) * GAP;
  const imgH = PAD * 2 + SWATCH_H + LABEL_H;
  const px = new Uint8Array(imgW * imgH * 3);

  // Background
  fillRect(px, imgW, 0, 0, imgW, imgH, BG_COLOR);

  renderSwatchRow(hexColors, px, imgW, PAD, PAD);

  return createPNG(imgW, imgH, px);
}

// ─── Palette Comparison Rendering ────────────────────────────────────────────

interface PaletteRow {
  label: string;
  colors: string[];
}

function buildComparisonPNG(rows: PaletteRow[]): Uint8Array {
  const maxCols = Math.max(...rows.map((r) => r.colors.length));
  const ROW_LABEL_H = 22; // space for scheme name above each row
  const rowH = ROW_LABEL_H + SWATCH_H + LABEL_H + GAP;

  const imgW = PAD * 2 + maxCols * SWATCH_W + (maxCols - 1) * GAP;
  const imgH = PAD * 2 + rows.length * rowH - GAP;
  const px = new Uint8Array(imgW * imgH * 3);

  // Background
  fillRect(px, imgW, 0, 0, imgW, imgH, BG_COLOR);

  for (let ri = 0; ri < rows.length; ri++) {
    const row = rows[ri];
    const baseY = PAD + ri * rowH;

    // Row label
    drawText(px, imgW, row.label.toUpperCase(), PAD, baseY, LABEL_DARK, 2);

    // Swatches
    renderSwatchRow(row.colors, px, imgW, PAD, baseY + ROW_LABEL_H);
  }

  return createPNG(imgW, imgH, px);
}

function renderPaletteVisualization(hex: string, scheme: HarmonyScheme | "all"): Uint8Array {
  if (scheme === "all") {
    const harmonies = allHarmonies(hex);
    const rows: PaletteRow[] = harmonies.map((h) => ({
      label: h.name,
      colors: h.colors.map((c) => c.hex),
    }));
    return buildComparisonPNG(rows);
  } else {
    const harmony = generateHarmony(hex, scheme);
    return buildSwatchPNG(harmony.colors.map((c) => c.hex));
  }
}

function renderDarkModeComparison(hex: string): Uint8Array {
  const dm = generateDarkMode(hex);
  const rows: PaletteRow[] = [
    { label: "Light Mode", colors: [dm.light_mode.hex] },
    {
      label: "Dark Mode Variants",
      colors: [dm.dark_mode.primary.hex, dm.dark_mode.vibrant.hex, dm.dark_mode.muted.hex],
    },
    {
      label: "On Backgrounds",
      colors: ["#FFFFFF", dm.light_mode.hex, "#1C1C1E", dm.dark_mode.primary.hex],
    },
  ];
  return buildComparisonPNG(rows);
}

function parseOutputFlag(args: string[]): string | null {
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "-o" || args[i] === "--output") return args[i + 1] ?? null;
    if (args[i].startsWith("--output=")) return args[i].slice(9);
  }
  return null;
}

function stripFlags(args: string[]): string[] {
  const result: string[] = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "-o" || args[i] === "--output") {
      i++; // skip value
      continue;
    }
    if (args[i].startsWith("--output=")) continue;
    result.push(args[i]);
  }
  return result;
}

// ─── CLI ─────────────────────────────────────────────────────────────────────

function printHelp() {
  console.log(`
Color Theory Tool — Zero-dependency palette generator & accessibility checker

Usage: bun color-tool.ts <command> [arguments]

Commands:
  palette <hex> [scheme]       Generate harmonious palette (JSON)
                               Schemes: complementary, analogous, triadic,
                               split-complementary, tetradic, monochromatic, all
  contrast <fg-hex> <bg-hex>   Check WCAG contrast ratio between two colors
  tints <hex> [steps]          Generate tints (lighter) and shades (darker)
  darkmode <hex>               Generate dark mode variants with contrast checks
  convert <hex>                Convert to all formats (hex, RGB, HSL, SwiftUI, CSS)
  analyze <hex>                Full analysis (harmonies + tints + contrast + formats)
  accessible-pairs <hex>       Find accessible foreground/background combinations
  blindness <hex>              Simulate color vision deficiencies

Image sampling:
  sample <png> <x> <y>                Sample pixel color at coordinates
  extract <png> [count]               Extract dominant colors from image (default: 6)

Visual (PNG output):
  swatch <hex...> -o <path>            Render color swatches to PNG
  render <hex> [scheme] -o <path>      Render palette visualization to PNG
                                       Use "all" to compare all 6 harmony schemes
  render-darkmode <hex> -o <path>      Render light/dark mode comparison to PNG

Examples:
  bun color-tool.ts palette "#007AFF" analogous
  bun color-tool.ts contrast "#007AFF" "#FFFFFF"
  bun color-tool.ts analyze "#34C759"
  bun color-tool.ts sample screenshot.png 100 200
  bun color-tool.ts extract screenshot.png 8
  bun color-tool.ts swatch "#007AFF" "#FF3B30" "#34C759" -o swatches.png
  bun color-tool.ts render "#007AFF" all -o palettes.png
  bun color-tool.ts render-darkmode "#FF9500" -o darkmode.png

Hex colors can be specified with or without the # prefix.
PNG commands require -o <path> to specify the output file.
`);
}

const args = process.argv.slice(2);
const command = args[0]?.toLowerCase();

try {
  switch (command) {
    case "palette": {
      const hex = args[1];
      const scheme = (args[2]?.toLowerCase() ?? "all") as HarmonyScheme | "all";
      if (!hex) throw new Error("Usage: palette <hex> [scheme]");
      if (scheme === "all") {
        console.log(JSON.stringify(allHarmonies(hex), null, 2));
      } else {
        console.log(JSON.stringify(generateHarmony(hex, scheme), null, 2));
      }
      break;
    }

    case "contrast": {
      const fg = args[1];
      const bg = args[2];
      if (!fg || !bg) throw new Error("Usage: contrast <fg-hex> <bg-hex>");
      console.log(JSON.stringify(checkContrast(fg, bg), null, 2));
      break;
    }

    case "tints": {
      const hex = args[1];
      const steps = parseInt(args[2] ?? "5");
      if (!hex) throw new Error("Usage: tints <hex> [steps]");
      console.log(JSON.stringify(generateTints(hex, steps), null, 2));
      break;
    }

    case "darkmode": {
      const hex = args[1];
      if (!hex) throw new Error("Usage: darkmode <hex>");
      console.log(JSON.stringify(generateDarkMode(hex), null, 2));
      break;
    }

    case "convert": {
      const hex = args[1];
      if (!hex) throw new Error("Usage: convert <hex>");
      console.log(JSON.stringify(convertFormats(hex), null, 2));
      break;
    }

    case "analyze": {
      const hex = args[1];
      if (!hex) throw new Error("Usage: analyze <hex>");
      console.log(JSON.stringify(analyze(hex), null, 2));
      break;
    }

    case "accessible-pairs": {
      const hex = args[1];
      if (!hex) throw new Error("Usage: accessible-pairs <hex>");
      console.log(JSON.stringify(findAccessiblePairs(hex), null, 2));
      break;
    }

    case "blindness": {
      const hex = args[1];
      if (!hex) throw new Error("Usage: blindness <hex>");
      console.log(JSON.stringify(simulateBlindness(hex), null, 2));
      break;
    }

    case "sample": {
      const pngPath = args[1];
      const x = parseInt(args[2]);
      const y = parseInt(args[3]);
      if (!pngPath || isNaN(x) || isNaN(y)) throw new Error("Usage: sample <png-file> <x> <y>");
      const imgData = new Uint8Array(await Bun.file(pngPath).arrayBuffer());
      const decoded = decodePNG(imgData);
      const rgb = samplePixel(decoded, x, y);
      const hex = toHex(rgb);
      const hsl = rgbToHsl(rgb);
      console.log(JSON.stringify({
        file: pngPath,
        position: { x, y },
        image_size: { width: decoded.width, height: decoded.height },
        color: {
          hex,
          rgb,
          hsl: { h: Math.round(hsl.h), s: Math.round(hsl.s * 100) / 100, l: Math.round(hsl.l * 100) / 100 },
        },
        contrast: {
          on_white: wcagRating(contrastRatio(rgb, parseHex("#FFFFFF"))).rating,
          on_black: wcagRating(contrastRatio(rgb, parseHex("#000000"))).rating,
          on_ios_dark: wcagRating(contrastRatio(rgb, parseHex("#1C1C1E"))).rating,
        },
      }, null, 2));
      break;
    }

    case "extract": {
      const pngPath = args[1];
      const count = parseInt(args[2] ?? "6");
      if (!pngPath) throw new Error("Usage: extract <png-file> [count]");
      const imgData = new Uint8Array(await Bun.file(pngPath).arrayBuffer());
      const decoded = decodePNG(imgData);
      const colors = extractDominantColors(decoded, count);

      // Check contrast between all extracted pairs
      const pairs: { color1: string; color2: string; ratio: number; rating: string }[] = [];
      for (let i = 0; i < colors.length; i++) {
        for (let j = i + 1; j < colors.length; j++) {
          const ratio = contrastRatio(colors[i].rgb, colors[j].rgb);
          pairs.push({
            color1: colors[i].hex,
            color2: colors[j].hex,
            ratio: Math.round(ratio * 100) / 100,
            rating: wcagRating(ratio).rating,
          });
        }
      }

      console.log(JSON.stringify({
        file: pngPath,
        image_size: { width: decoded.width, height: decoded.height },
        dominant_colors: colors,
        contrast_pairs: pairs,
      }, null, 2));
      break;
    }

    case "swatch": {
      const output = parseOutputFlag(args);
      const hexColors = stripFlags(args.slice(1));
      if (hexColors.length === 0) throw new Error("Usage: swatch <hex...> -o <path.png>");
      if (!output) throw new Error("swatch requires -o <path.png> for output file");
      const png = buildSwatchPNG(hexColors);
      await Bun.write(output, png);
      console.log(JSON.stringify({ output, colors: hexColors.map((h) => toHex(parseHex(h))), pixels: { width: PAD * 2 + hexColors.length * SWATCH_W + (hexColors.length - 1) * GAP, height: PAD * 2 + SWATCH_H + LABEL_H } }));
      break;
    }

    case "render": {
      const output = parseOutputFlag(args);
      const cleanArgs = stripFlags(args.slice(1));
      const hex = cleanArgs[0];
      const scheme = (cleanArgs[1]?.toLowerCase() ?? "all") as HarmonyScheme | "all";
      if (!hex) throw new Error("Usage: render <hex> [scheme] -o <path.png>");
      if (!output) throw new Error("render requires -o <path.png> for output file");
      const png = renderPaletteVisualization(hex, scheme);
      await Bun.write(output, png);
      const harmonies = scheme === "all" ? allHarmonies(hex) : [generateHarmony(hex, scheme)];
      console.log(JSON.stringify({ output, seed: toHex(parseHex(hex)), scheme, palettes: harmonies.map((h) => ({ name: h.name, colors: h.colors.map((c) => c.hex) })) }));
      break;
    }

    case "render-darkmode": {
      const output = parseOutputFlag(args);
      const hex = stripFlags(args.slice(1))[0];
      if (!hex) throw new Error("Usage: render-darkmode <hex> -o <path.png>");
      if (!output) throw new Error("render-darkmode requires -o <path.png> for output file");
      const png = renderDarkModeComparison(hex);
      await Bun.write(output, png);
      const dm = generateDarkMode(hex);
      console.log(JSON.stringify({ output, seed: toHex(parseHex(hex)), dark_variants: dm.dark_mode }));
      break;
    }

    case "help":
    case "--help":
    case "-h":
      printHelp();
      break;

    default:
      if (!command) {
        printHelp();
      } else {
        console.error(`Unknown command: ${command}`);
        printHelp();
        process.exit(1);
      }
  }
} catch (e) {
  console.error(`Error: ${e instanceof Error ? e.message : String(e)}`);
  process.exit(1);
}
