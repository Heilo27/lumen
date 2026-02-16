#!/usr/bin/env bun
/**
 * Lumen Render Engine
 *
 * HTML → PNG screenshot pipeline using Playwright WebKit.
 * Default viewport: 390×844 @2x (iPhone 16 Pro logical size).
 *
 * Usage:
 *   bun scripts/render-engine.ts --input /tmp/mockup.html --output /tmp/mockup.png [--width 390] [--height 844] [--scale 2]
 *   echo '<html>...</html>' | bun scripts/render-engine.ts --output /tmp/mockup.png
 */

import { parseArgs } from "util";
import { webkit } from "playwright";

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    input: { type: "string" },
    output: { type: "string" },
    width: { type: "string", default: "390" },
    height: { type: "string", default: "844" },
    scale: { type: "string", default: "2" },
  },
  strict: true,
});

if (!values.output) {
  console.error("Error: --output is required");
  process.exit(1);
}

const width = parseInt(values.width!, 10);
const height = parseInt(values.height!, 10);
const scale = parseInt(values.scale!, 10);

// Read HTML from file or stdin
let html: string;
if (values.input) {
  html = await Bun.file(values.input).text();
} else {
  // Read from stdin
  const chunks: string[] = [];
  const reader = Bun.stdin.stream().getReader();
  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(decoder.decode(value, { stream: true }));
  }
  html = chunks.join("");
}

if (!html.trim()) {
  console.error("Error: No HTML content provided");
  process.exit(1);
}

// Launch browser, render, screenshot
const browser = await webkit.launch();
try {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
  });
  const page = await context.newPage();

  // Set a 10s timeout for the entire render
  const timeoutMs = 10_000;

  await page.setContent(html, {
    waitUntil: "networkidle",
    timeout: timeoutMs,
  });

  // If content is shorter than viewport, capture only content height
  const bodyHeight = await page.evaluate(() => document.body.scrollHeight);
  const captureHeight = Math.max(bodyHeight, height);

  await page.screenshot({
    path: values.output!,
    fullPage: captureHeight > height,
    timeout: timeoutMs,
  });

  console.log(JSON.stringify({
    output: values.output,
    viewport: { width, height },
    captureHeight,
    scale,
  }));
} finally {
  await browser.close();
}
