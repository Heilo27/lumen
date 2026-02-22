#!/usr/bin/env bun
/**
 * Icon Composer Tool
 *
 * Generates SVG icon foregrounds and assembles Apple Icon Composer .icon bundles.
 * Built-in concepts ported from wks-icon-explorer.html playground.
 *
 * Usage:
 *   bun icon-tool.ts list
 *   bun icon-tool.ts svg <concept> [--size 512] --output <path>
 *   bun icon-tool.ts generate <concept> --output <path> [--format svg|png] [--scale 0.75] [--translucency 0.5]
 */

import { parseArgs } from "util";
import { mkdirSync, writeFileSync, existsSync, rmSync } from "fs";
import { join, dirname } from "path";

// ====== Color Utilities ======

function adjustBrightness(hex: string, amount: number): string {
  hex = hex.replace('#', '');
  const r = Math.min(255, Math.max(0, parseInt(hex.slice(0, 2), 16) + amount));
  const g = Math.min(255, Math.max(0, parseInt(hex.slice(2, 4), 16) + amount));
  const b = Math.min(255, Math.max(0, parseInt(hex.slice(4, 6), 16) + amount));
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

function hexToSrgb(hex: string): string {
  hex = hex.replace('#', '');
  const r = (parseInt(hex.slice(0, 2), 16) / 255).toFixed(5);
  const g = (parseInt(hex.slice(2, 4), 16) / 255).toFixed(5);
  const b = (parseInt(hex.slice(4, 6), 16) / 255).toFixed(5);
  return `srgb:${r},${g},${b},1.00000`;
}

// ====== Geometry Helpers ======

function thickLine(x1: number, y1: number, x2: number, y2: number, w: number): string {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  const nx = (-dy / len) * (w / 2), ny = (dx / len) * (w / 2);
  return `${x1 + nx},${y1 + ny} ${x2 + nx},${y2 + ny} ${x2 - nx},${y2 - ny} ${x1 - nx},${y1 - ny}`;
}

// ====== SVG Icon Generators ======
// Ported from wks-icon-explorer.html — adapted for Icon Composer:
// - No width/height on <svg>, viewBox only
// - Deterministic gradient/filter IDs (no random suffixes)
// - No <feDropShadow> filters (Liquid Glass handles shadows)
// - XML namespace declarations

function iconScorekeeper(size: number): string {
  const s = size;
  const fontSize = s * 0.62;
  const lineY = s * 0.72;
  const lineW = s * 0.28;
  const lineH = Math.max(s * 0.028, 1.5);
  return `<svg viewBox="0 0 ${s} ${s}" xmlns="http://www.w3.org/2000/svg">
  <text x="${s / 2}" y="${s * 0.6}" text-anchor="middle" dominant-baseline="central"
        font-family="system-ui, -apple-system, 'SF Pro Rounded', sans-serif"
        font-size="${fontSize}" font-weight="800" fill="#2C2418"
        letter-spacing="-${s * 0.01}">1</text>
  <rect x="${(s - lineW) / 2}" y="${lineY}" width="${lineW}" height="${lineH}" rx="${lineH / 2}" fill="#C85A2A"/>
</svg>`;
}

function iconTally(size: number): string {
  const s = size;
  const markH = s * 0.38;
  const markW = Math.max(s * 0.04, 1.5);
  const gap = s * 0.065;
  const startY = s * 0.22;
  const totalWidth = 4 * gap;
  const centerX = s / 2;
  const offsetX = centerX - (totalWidth / 2);

  let marks = '';
  for (let i = 0; i < 4; i++) {
    const x = offsetX + (i * gap);
    marks += `<rect x="${x}" y="${startY}" width="${markW}" height="${markH}" rx="${markW / 2}" fill="#2C2418"/>`;
  }
  const diagX1 = offsetX - gap * 0.15;
  const diagX2 = offsetX + 3 * gap + markW + gap * 0.15;
  const diagY1 = startY + markH * 0.78;
  const diagY2 = startY + markH * 0.18;
  marks += `<line x1="${diagX1}" y1="${diagY1}" x2="${diagX2}" y2="${diagY2}"
            stroke="#2C2418" stroke-width="${markW}" stroke-linecap="round"/>`;

  const lineY = startY + markH + s * 0.08;
  const lineW = s * 0.44;
  marks += `<rect x="${(s - lineW) / 2}" y="${lineY}" width="${lineW}" height="${Math.max(s * 0.015, 1)}" rx="${Math.max(s * 0.007, 0.5)}" fill="#D4A843"/>`;

  const numY = lineY + s * 0.12;
  const numSize = s * 0.13;
  marks += `<text x="${s / 2}" y="${numY}" text-anchor="middle" dominant-baseline="central"
            font-family="system-ui, -apple-system, 'SF Pro Rounded', sans-serif"
            font-size="${numSize}" font-weight="700" fill="#C85A2A">5</text>`;

  return `<svg viewBox="0 0 ${s} ${s}" xmlns="http://www.w3.org/2000/svg">
  ${marks}
</svg>`;
}

function iconCrown(size: number): string {
  const s = size;
  const cx = s / 2;
  const baseY = s * 0.62;
  const baseW = s * 0.52;
  const peakH = s * 0.32;

  const left = cx - baseW / 2;
  const right = cx + baseW / 2;
  const top = baseY - peakH;

  const p1x = left, p1y = baseY;
  const p2x = left, p2y = top + s * 0.06;
  const p3x = cx - baseW * 0.2, p3y = top + peakH * 0.45;
  const p4x = cx, p4y = top;
  const p5x = cx + baseW * 0.2, p5y = top + peakH * 0.45;
  const p6x = right, p6y = top + s * 0.06;
  const p7x = right, p7y = baseY;

  const crownPath = `M${p1x},${p1y} L${p2x},${p2y} L${p3x},${p3y} L${p4x},${p4y} L${p5x},${p5y} L${p6x},${p6y} L${p7x},${p7y} Z`;
  const dotR = Math.max(s * 0.025, 1);
  const lineY = baseY + s * 0.08;
  const lineW = s * 0.36;

  return `<svg viewBox="0 0 ${s} ${s}" xmlns="http://www.w3.org/2000/svg">
  <path d="${crownPath}" fill="#D4A843"/>
  <rect x="${left}" y="${baseY - Math.max(s * 0.02, 1)}" width="${baseW}" height="${Math.max(s * 0.035, 1.5)}" rx="${Math.max(s * 0.01, 0.5)}" fill="#D4A843"/>
  <circle cx="${p2x}" cy="${p2y}" r="${dotR}" fill="#FAF6F0"/>
  <circle cx="${p4x}" cy="${p4y}" r="${dotR}" fill="#FAF6F0"/>
  <circle cx="${p6x}" cy="${p6y}" r="${dotR}" fill="#FAF6F0"/>
  <rect x="${(s - lineW) / 2}" y="${lineY}" width="${lineW}" height="${Math.max(s * 0.015, 1)}" rx="${Math.max(s * 0.007, 0.5)}" fill="#C85A2A"/>
</svg>`;
}

function iconCard(size: number): string {
  const s = size;
  const cardW = s * 0.58;
  const cardH = s * 0.68;
  const cardR = s * 0.04;
  const cx = s / 2;
  const cy = s / 2;
  const angle = 5;
  const dotR = Math.max(s * 0.03, 1.5);
  const dotOffX = cardW * 0.33;
  const dotOffY = -cardH * 0.35;
  const fontSize = s * 0.16;

  // No drop shadow — Liquid Glass handles it
  const wksText = `<text x="0" y="${s * 0.02}" text-anchor="middle" dominant-baseline="central"
          font-family="system-ui, -apple-system, 'SF Pro Rounded', sans-serif"
          font-size="${fontSize}" font-weight="700" fill="#2C2418"
          letter-spacing="${s * 0.01}">WKS</text>`;

  return `<svg viewBox="0 0 ${s} ${s}" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(${cx},${cy}) rotate(${angle})">
    <rect x="${-cardW / 2}" y="${-cardH / 2}" width="${cardW}" height="${cardH}" rx="${cardR}" fill="#FFFBF5"/>
    <rect x="${-cardW / 2}" y="${-cardH / 2}" width="${cardW}" height="${cardH}" rx="${cardR}"
          fill="none" stroke="#2C2418" stroke-opacity="0.08" stroke-width="${Math.max(s * 0.005, 0.5)}"/>
    ${wksText}
    <circle cx="${dotOffX}" cy="${dotOffY}" r="${dotR}" fill="#C85A2A"/>
  </g>
</svg>`;
}

function iconPodium(size: number): string {
  const s = size;
  const barW = s * 0.19;
  const gap = s * 0.04;
  const totalW = 3 * barW + 2 * gap;
  const startX = (s - totalW) / 2;
  const baseY = s * 0.78;

  const heights = [s * 0.33, s * 0.48, s * 0.24];
  const colors = ['#D9B454', '#D4A843', '#C85A2A'];
  const nums = ['2', '1', '3'];

  let bars = '';
  for (let i = 0; i < 3; i++) {
    const x = startX + i * (barW + gap);
    const h = heights[i];
    const y = baseY - h;
    const r = Math.max(s * 0.02, 1);
    bars += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="${r}" ry="${r}" fill="${colors[i]}"/>`;
    const numSize = s * 0.1;
    bars += `<text x="${x + barW / 2}" y="${y + s * 0.06}" text-anchor="middle" dominant-baseline="central"
              font-family="system-ui, -apple-system, 'SF Pro Rounded', sans-serif"
              font-size="${numSize}" font-weight="700" fill="#FAF6F0">${nums[i]}</text>`;
  }

  return `<svg viewBox="0 0 ${s} ${s}" xmlns="http://www.w3.org/2000/svg">
  ${bars}
</svg>`;
}

function iconPenK(size: number): string {
  const s = size;
  const vb = 512;

  // Geometry v4: bold, commanding, fills the viewBox
  // Thick strokes so the K has real visual mass, not just a bounding box
  // Barrel left-of-center, arms sweep to right edge, full vertical extent
  const cx = 148, penTop = 16, penBot = 496, bw = 100, hw = bw / 2;
  const jy = 244;           // arm junction — slightly above center for optical balance
  const aw = 80;            // arm stroke width — bold, assertive
  const armRight = 496;     // arms reach to edge of viewBox
  const upperEndY = 24;     // top of upper arm — near top edge
  const lowerEndY = 488;    // bottom of lower arm — near bottom edge
  const capH = 48, nibH = 84;
  const barrelBodyTop = penTop + capH;
  const nibStart = penBot - nibH;
  const winCY = penTop + capH + 44, winH = 40, winW = 36;
  const clipTop = penTop + 18, clipH = 70, clipW = 15;

  const bgColor = '#D4A843';
  const kColor = '#2C2418';
  const detailColor = '#8B6914';
  const kDarker = adjustBrightness(kColor, -20);
  const kLighter = adjustBrightness(kColor, 15);
  const detDarker = adjustBrightness(detailColor, -35);
  const detLighter = adjustBrightness(detailColor, 25);

  // No drop shadow filter — Liquid Glass handles shadows
  return `<svg viewBox="0 0 ${vb} ${vb}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="penk-barrel-grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${kDarker}"/>
      <stop offset="40%" stop-color="${kColor}"/>
      <stop offset="75%" stop-color="${kColor}"/>
      <stop offset="100%" stop-color="${kLighter}"/>
    </linearGradient>
    <linearGradient id="penk-nib-grad" x1="0.5" y1="0" x2="0.5" y2="1">
      <stop offset="0%" stop-color="${detailColor}"/>
      <stop offset="100%" stop-color="${detDarker}"/>
    </linearGradient>
  </defs>
  <g>
    <polygon points="${thickLine(cx + hw - 6, jy, armRight, upperEndY, aw)}" fill="url(#penk-barrel-grad)"/>
    <polygon points="${thickLine(cx + hw - 6, jy, armRight, lowerEndY, aw)}" fill="url(#penk-barrel-grad)"/>
  </g>
  <g>
    <rect x="${cx - hw}" y="${penTop}" width="${bw}" height="${capH + 8}" rx="${hw}" fill="url(#penk-barrel-grad)"/>
    <rect x="${cx - hw}" y="${barrelBodyTop}" width="${bw}" height="${nibStart - barrelBodyTop}" rx="4" fill="url(#penk-barrel-grad)"/>
    <path d="M${cx - hw},${nibStart} L${cx + hw},${nibStart} L${cx + 3},${penBot - 4} L${cx - 3},${penBot - 4} Z" fill="url(#penk-nib-grad)"/>
    <path d="M${cx - 3},${penBot - 4} L${cx + 3},${penBot - 4} L${cx},${penBot + 8} Z" fill="${detDarker}"/>
    <rect x="${cx - hw + 6}" y="${barrelBodyTop + 4}" width="6" height="${nibStart - barrelBodyTop - 8}" rx="3" fill="${kLighter}" opacity="0.18"/>
  </g>
  <rect x="${cx - winW / 2}" y="${winCY - winH / 2}" width="${winW}" height="${winH}" rx="5" fill="${detailColor}" opacity="0.92"/>
  <rect x="${cx - winW / 2 + 3}" y="${winCY - winH / 2 + 3}" width="${winW - 6}" height="${winH - 6}" rx="3" fill="${detLighter}" opacity="0.4"/>
  <rect x="${cx + hw - 1}" y="${clipTop}" width="${clipW}" height="${clipH}" rx="4" fill="${kColor}" opacity="0.65"/>
  <rect x="${cx + hw + clipW - 3}" y="${clipTop}" width="5" height="12" rx="2.5" fill="${kColor}" opacity="0.45"/>
</svg>`;
}

function iconPenKCross(size: number): string {
  const s = size;
  const vb = 512;

  const bgColor = '#D4A843';
  const kColor = '#2C2418';
  const detailColor = '#8B6914';
  const kDarker = adjustBrightness(kColor, -20);
  const kLighter = adjustBrightness(kColor, 15);
  const detDarker = adjustBrightness(detailColor, -35);
  const detLighter = adjustBrightness(detailColor, 25);

  const stemX = 148;
  const stemW = 52;
  const stemTop = 68;
  const stemBot = 444;

  const jx = stemX + stemW / 2;
  const jy = 252;

  const legEndX = 400;
  const legEndY = 436;
  const legW = 44;

  const penTipX = jx + 12;
  const penTipY = jy - 8;
  const penCapX = 406;
  const penCapY = 78;

  const pdx = penCapX - penTipX;
  const pdy = penCapY - penTipY;
  const penLen = Math.sqrt(pdx * pdx + pdy * pdy);
  const pux = pdx / penLen;
  const puy = pdy / penLen;
  const pnx = -puy;
  const pny = pux;

  const bw = 48;
  const hbw = bw / 2;
  const nibLen = 52;
  const capLen = 32;

  const nibEnd_x = penTipX + pux * nibLen;
  const nibEnd_y = penTipY + puy * nibLen;
  const capStart_x = penCapX - pux * capLen;
  const capStart_y = penCapY - puy * capLen;

  const winDist = nibLen + (penLen - nibLen - capLen) * 0.3;
  const winCx = penTipX + pux * winDist;
  const winCy = penTipY + puy * winDist;

  // No drop shadow filter — Liquid Glass handles shadows
  return `<svg viewBox="0 0 ${vb} ${vb}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="penkcross-barrel-grad" x1="${penTipX}" y1="${penTipY}" x2="${penCapX}" y2="${penCapY}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${kDarker}"/>
      <stop offset="35%" stop-color="${kColor}"/>
      <stop offset="100%" stop-color="${kLighter}"/>
    </linearGradient>
    <linearGradient id="penkcross-nib-grad" x1="${penTipX}" y1="${penTipY}" x2="${nibEnd_x}" y2="${nibEnd_y}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${detDarker}"/>
      <stop offset="100%" stop-color="${detailColor}"/>
    </linearGradient>
  </defs>

  <!-- Vertical stem -->
  <g>
    <rect x="${stemX}" y="${stemTop}" width="${stemW}" height="${stemBot - stemTop}" rx="6" fill="url(#penkcross-barrel-grad)"/>
  </g>

  <!-- Lower leg -->
  <g>
    <polygon points="${thickLine(jx, jy + 8, legEndX, legEndY, legW)}" fill="${kColor}"/>
  </g>

  <!-- Pen (upper arm) -->
  <g>
    <!-- Barrel body -->
    <polygon points="
      ${nibEnd_x + pnx * hbw},${nibEnd_y + pny * hbw}
      ${capStart_x + pnx * hbw},${capStart_y + pny * hbw}
      ${capStart_x - pnx * hbw},${capStart_y - pny * hbw}
      ${nibEnd_x - pnx * hbw},${nibEnd_y - pny * hbw}
    " fill="url(#penkcross-barrel-grad)"/>

    <!-- Cap -->
    <ellipse cx="${penCapX - pux * capLen * 0.1}" cy="${penCapY - puy * capLen * 0.1}"
             rx="${hbw}" ry="${capLen * 0.65}"
             transform="rotate(${Math.atan2(pdy, pdx) * 180 / Math.PI}, ${penCapX - pux * capLen * 0.1}, ${penCapY - puy * capLen * 0.1})"
             fill="${kColor}"/>

    <!-- Nib -->
    <polygon points="
      ${nibEnd_x + pnx * hbw},${nibEnd_y + pny * hbw}
      ${nibEnd_x - pnx * hbw},${nibEnd_y - pny * hbw}
      ${penTipX + pnx * 3},${penTipY + pny * 3}
      ${penTipX - pnx * 3},${penTipY - pny * 3}
    " fill="url(#penkcross-nib-grad)"/>

    <!-- Nib point -->
    <polygon points="
      ${penTipX + pnx * 3},${penTipY + pny * 3}
      ${penTipX - pnx * 3},${penTipY - pny * 3}
      ${penTipX - pux * 10},${penTipY - puy * 10}
    " fill="${detDarker}"/>
  </g>

  <!-- Ink window -->
  <polygon points="
    ${winCx + pux * 14},${winCy + puy * 14}
    ${winCx + pnx * 12},${winCy + pny * 12}
    ${winCx - pux * 14},${winCy - puy * 14}
    ${winCx - pnx * 12},${winCy - pny * 12}
  " fill="${detailColor}" opacity="0.9"/>
  <polygon points="
    ${winCx + pux * 9},${winCy + puy * 9}
    ${winCx + pnx * 7},${winCy + pny * 7}
    ${winCx - pux * 9},${winCy - puy * 9}
    ${winCx - pnx * 7},${winCy - pny * 7}
  " fill="${detLighter}" opacity="0.35"/>

  <!-- Barrel highlight -->
  <line x1="${nibEnd_x + pnx * (hbw - 8)}" y1="${nibEnd_y + pny * (hbw - 8)}"
        x2="${capStart_x + pnx * (hbw - 8)}" y2="${capStart_y + pny * (hbw - 8)}"
        stroke="${kLighter}" stroke-width="4" stroke-linecap="round" opacity="0.15"/>

  <!-- Pen clip -->
  <line x1="${capStart_x + pnx * (hbw + 4)}" y1="${capStart_y + pny * (hbw + 4)}"
        x2="${penCapX + pnx * (hbw + 4) - pux * 6}" y2="${penCapY + pny * (hbw + 4) - puy * 6}"
        stroke="${kColor}" stroke-width="8" stroke-linecap="round" opacity="0.6"/>
</svg>`;
}

// ====== Concept Registry ======

interface ConceptMeta {
  name: string;
  description: string;
  background: string;
  generator: (size: number) => string;
  viewBox: number;
  defaultScale: number;
  defaultTranslation: [number, number];
}

const concepts: Record<string, ConceptMeta> = {
  scorekeeper: {
    name: 'The Scorekeeper',
    description: 'Typographic confidence — a single bold score number on burnished gold',
    background: '#D4A843',
    generator: iconScorekeeper,
    viewBox: 512,
    defaultScale: 0.75,
    defaultTranslation: [0, 0],
  },
  tally: {
    name: 'The Tally',
    description: 'Universal scoring symbol — pen marks on warm paper',
    background: '#FAF6F0',
    generator: iconTally,
    viewBox: 512,
    defaultScale: 0.75,
    defaultTranslation: [0, 0],
  },
  crown: {
    name: 'The Crown',
    description: 'Geometric victory symbol — gold crown on dark',
    background: '#2C2418',
    generator: iconCrown,
    viewBox: 512,
    defaultScale: 0.75,
    defaultTranslation: [0, 0],
  },
  card: {
    name: 'The Card',
    description: 'Brand material metaphor — score card on the game table',
    background: '#D4A843',
    generator: iconCard,
    viewBox: 512,
    defaultScale: 0.75,
    defaultTranslation: [0, 0],
  },
  podium: {
    name: 'The Podium',
    description: 'Ranked bars — a minimalist leaderboard on dark',
    background: '#2C2418',
    generator: iconPodium,
    viewBox: 512,
    defaultScale: 0.75,
    defaultTranslation: [0, 0],
  },
  penk: {
    name: 'The Pen-K',
    description: 'Lettermark + tool — the K from "Keeping" with a pen as its downstroke',
    background: '#D4A843',
    generator: iconPenK,
    viewBox: 512,
    defaultScale: 0.9,
    defaultTranslation: [0, 0],
  },
  penkcross: {
    name: 'Pen-K Cross',
    description: 'The pen IS the scoring action — sweeping across the K as its cross-stroke',
    background: '#D4A843',
    generator: iconPenKCross,
    viewBox: 512,
    defaultScale: 0.75,
    defaultTranslation: [0, -12.6],
  },
};

// ====== icon.json Assembly ======

function buildIconJson(
  concept: ConceptMeta,
  svgFilename: string,
  options: { scale?: number; translucency?: number }
): object {
  const scale = options.scale ?? concept.defaultScale;
  const translucency = options.translucency ?? 0.5;

  return {
    fill: {
      solid: hexToSrgb(concept.background),
    },
    groups: [
      {
        layers: [
          {
            "blend-mode": "normal",
            "image-name": svgFilename,
            name: svgFilename.replace(/\.(svg|png)$/, ''),
            opacity: 1,
            position: {
              scale,
              "translation-in-points": concept.defaultTranslation,
            },
          },
        ],
        shadow: {
          kind: "neutral",
          opacity: 0.5,
        },
        translucency: {
          enabled: true,
          value: translucency,
        },
      },
    ],
    "supported-platforms": {
      circles: ["watchOS"],
      squares: "shared",
    },
  };
}

// ====== Strip Drop Shadows ======

function stripDropShadows(svg: string): string {
  // Remove <filter> blocks containing <feDropShadow>
  svg = svg.replace(/<filter[^>]*>[\s\S]*?<feDropShadow[\s\S]*?<\/filter>/gi, '');
  // Remove filter="url(#...)" attributes
  svg = svg.replace(/\s*filter="url\(#[^"]*\)"/gi, '');
  return svg;
}

// ====== CLI ======

const args = process.argv.slice(2);
const command = args[0];

if (!command || command === '--help' || command === '-h') {
  console.log(`Icon Composer Tool

Usage:
  icon-tool.ts list                                    List built-in concepts
  icon-tool.ts svg <concept> [options] --output <path> Export standalone SVG
  icon-tool.ts generate <concept> --output <path>      Generate .icon bundle

SVG options:
  --size <n>          SVG size in pixels (default: 512)
  --output <path>     Output file path (required)

Generate options:
  --output <path>     Output directory path (required)
  --format <svg|png>  Asset format (default: svg)
  --scale <n>         Layer scale 0-1 (default: concept default)
  --translucency <n>  Liquid Glass translucency 0-1 (default: 0.5)`);
  process.exit(0);
}

if (command === 'list') {
  console.log('Built-in icon concepts:\n');
  for (const [key, meta] of Object.entries(concepts)) {
    console.log(`  ${key.padEnd(14)} ${meta.name}`);
    console.log(`  ${''.padEnd(14)} ${meta.description}`);
    console.log(`  ${''.padEnd(14)} Background: ${meta.background}\n`);
  }
  process.exit(0);
}

if (command === 'svg') {
  const conceptName = args[1];
  if (!conceptName || !concepts[conceptName]) {
    console.error(`Unknown concept: ${conceptName}`);
    console.error(`Available: ${Object.keys(concepts).join(', ')}`);
    process.exit(1);
  }

  const { values } = parseArgs({
    args: args.slice(2),
    options: {
      size: { type: 'string', default: '512' },
      output: { type: 'string' },
    },
    allowPositionals: false,
  });

  if (!values.output) {
    console.error('--output is required');
    process.exit(1);
  }

  const size = parseInt(values.size!, 10);
  const concept = concepts[conceptName];
  let svg = concept.generator(size);
  svg = stripDropShadows(svg);

  mkdirSync(dirname(values.output), { recursive: true });
  writeFileSync(values.output, svg);
  console.log(JSON.stringify({
    concept: conceptName,
    size,
    output: values.output,
    viewBox: `0 0 ${concept.viewBox} ${concept.viewBox}`,
  }));
  process.exit(0);
}

if (command === 'generate') {
  const conceptName = args[1];
  if (!conceptName || !concepts[conceptName]) {
    console.error(`Unknown concept: ${conceptName}`);
    console.error(`Available: ${Object.keys(concepts).join(', ')}`);
    process.exit(1);
  }

  const { values } = parseArgs({
    args: args.slice(2),
    options: {
      output: { type: 'string' },
      format: { type: 'string', default: 'svg' },
      scale: { type: 'string' },
      translucency: { type: 'string' },
    },
    allowPositionals: false,
  });

  if (!values.output) {
    console.error('--output is required');
    process.exit(1);
  }

  const concept = concepts[conceptName];
  const format = values.format as 'svg' | 'png';
  const scale = values.scale ? parseFloat(values.scale) : undefined;
  const translucency = values.translucency ? parseFloat(values.translucency) : undefined;

  const outputDir = values.output;
  const assetsDir = join(outputDir, 'Assets');
  const svgFilename = `${conceptName}-foreground.${format}`;

  // Clean and create directory structure
  if (existsSync(outputDir)) {
    rmSync(outputDir, { recursive: true });
  }
  mkdirSync(assetsDir, { recursive: true });

  // Generate SVG
  let svg = concept.generator(concept.viewBox);
  svg = stripDropShadows(svg);

  if (format === 'svg') {
    writeFileSync(join(assetsDir, svgFilename), svg);
  } else {
    // PNG fallback: write SVG to temp, note that render-engine.ts would be needed
    // For now, write SVG and note PNG conversion is needed
    const tempSvg = join(assetsDir, `${conceptName}-foreground.svg`);
    writeFileSync(tempSvg, svg);
    console.error(`PNG format requested. SVG written to ${tempSvg}.`);
    console.error(`Convert with: bun scripts/render-engine.ts (wrap SVG in HTML first)`);
    // Still reference the SVG in icon.json for now
  }

  // Build icon.json
  const iconJson = buildIconJson(concept, svgFilename, { scale, translucency });
  writeFileSync(join(outputDir, 'icon.json'), JSON.stringify(iconJson, null, 2));

  console.log(JSON.stringify({
    concept: conceptName,
    output: outputDir,
    format,
    files: [
      'icon.json',
      `Assets/${svgFilename}`,
    ],
    scale: scale ?? concept.defaultScale,
    translucency: translucency ?? 0.5,
    background: concept.background,
  }, null, 2));
  process.exit(0);
}

console.error(`Unknown command: ${command}`);
console.error('Use --help for usage information.');
process.exit(1);
