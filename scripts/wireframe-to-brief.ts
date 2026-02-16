#!/usr/bin/env bun
/**
 * Wireframe → Design Forge Brief Converter
 *
 * Parses a wireframe markdown file (from the wireframe skill) and generates
 * one Design Forge brief per screen. Output goes to /tmp/forge-briefs/.
 *
 * Usage:
 *   wireframe-to-brief <wireframe-markdown-path>
 */

import { mkdirSync, writeFileSync } from "fs";

interface ScreenData {
  name: string;
  slug: string;
  purpose: string;
  navigation: string;
  scroll: string;
  ascii: string;
  annotations: string[];
  accessibility: string[];
  states: string[];
}

function parseWireframe(content: string): ScreenData[] {
  const screens: ScreenData[] = [];

  // Split on screen headings: "## N." or "## Screen:" patterns
  const screenPattern = /^## (?:\d+\.\s+|Screen:\s*)(.+)$/gm;
  const matches: Array<{ index: number; name: string }> = [];

  let match;
  while ((match = screenPattern.exec(content)) !== null) {
    matches.push({ index: match.index, name: match[1].trim() });
  }

  if (matches.length === 0) {
    throw new Error(
      "No screen headings found. Expected '## 1. Screen Name' or '## Screen: Name' format."
    );
  }

  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : content.length;
    const section = content.slice(start, end);
    const name = matches[i].name;

    // Extract purpose from **Purpose:** annotation or first plain paragraph
    const purposeMatch = section.match(/\*\*Purpose:\*\*\s*(.+)/);
    let purpose = "";
    if (purposeMatch) {
      purpose = purposeMatch[1].trim();
    } else {
      // Fallback: first non-heading, non-empty, non-annotation paragraph
      const lines = section.split("\n");
      let pastHeading = false;
      for (const line of lines) {
        if (line.startsWith("## ")) {
          pastHeading = true;
          continue;
        }
        if (pastHeading && line.trim() && !line.startsWith("```") && !line.startsWith("|") && !line.startsWith("**")) {
          purpose = line.trim();
          break;
        }
      }
    }

    // Extract ASCII layout from code blocks
    const codeBlockPattern = /```[^\n]*\n([\s\S]*?)```/g;
    let ascii = "";
    let codeMatch;
    while ((codeMatch = codeBlockPattern.exec(section)) !== null) {
      const block = codeMatch[1];
      // ASCII wireframes contain box-drawing characters
      if (/[┌┐└┘│├┤─┬┴┼]/.test(block) || /\[.*\]/.test(block)) {
        ascii = block.trimEnd();
        break;
      }
    }

    // Extract navigation annotation
    const navMatch = section.match(/\*\*Navigation:\*\*\s*(.+)/);
    let navigation = "pushed";
    if (navMatch) {
      const navText = navMatch[1].toLowerCase();
      if (navText.includes("sheet")) navigation = "sheet";
      else if (navText.includes("tab")) navigation = "tab";
      else if (navText.includes("root")) navigation = "root";
      else if (navText.includes("presented")) navigation = "presented";
      else navigation = "pushed";
    }

    // Extract scroll annotation
    const scrollMatch = section.match(/\*\*Scroll:\*\*\s*(.+)/);
    const scroll = scrollMatch ? scrollMatch[1].trim() : "";

    // Extract annotation table rows
    const annotations: string[] = [];
    const tableRowPattern = /^\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|$/gm;
    let tableMatch;
    while ((tableMatch = tableRowPattern.exec(section)) !== null) {
      const col1 = tableMatch[1].trim();
      // Skip header and separator rows
      if (col1 === "Region" || col1.startsWith("-")) continue;
      const component = tableMatch[2].trim();
      const token = tableMatch[3].trim();
      const notes = tableMatch[4].trim();
      annotations.push(`- **${col1}**: ${component} — ${token}${notes ? ` (${notes})` : ""}`);
    }

    // Extract accessibility bullets
    const accessibility: string[] = [];
    const axSection = section.match(/\*\*Accessibility:\*\*\n((?:- .+\n?)*)/);
    if (axSection) {
      const axLines = axSection[1].split("\n").filter((l) => l.startsWith("- "));
      accessibility.push(...axLines.map((l) => l.trim()));
    }

    // Extract states
    const states: string[] = [];
    const statesSection = section.match(/\*\*States:\*\*\n((?:- .+\n?)*)/);
    if (statesSection) {
      const stateLines = statesSection[1].split("\n").filter((l) => l.startsWith("- "));
      states.push(...stateLines.map((l) => l.trim()));
    }

    screens.push({
      name,
      slug: name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
      purpose,
      navigation,
      scroll,
      ascii,
      annotations,
      accessibility,
      states,
    });
  }

  return screens;
}

function generateBrief(screen: ScreenData, project: string): string {
  const lines: string[] = [];

  // YAML frontmatter
  lines.push("---");
  lines.push(`project: ${project}`);
  lines.push(`screen: ${screen.slug}`);
  lines.push(`purpose: ${screen.purpose || "TODO: describe purpose"}`);
  lines.push(`navigation: ${screen.navigation}`);
  lines.push("---");
  lines.push("");

  // Layout
  lines.push("## Layout");
  lines.push("");
  if (screen.ascii) {
    lines.push("```");
    lines.push(screen.ascii);
    lines.push("```");
  } else {
    lines.push("TODO: Add layout description");
  }
  lines.push("");

  // Design Tokens
  lines.push("## Design Tokens");
  lines.push("");
  if (screen.annotations.length > 0) {
    lines.push(...screen.annotations);
  } else {
    lines.push("TODO: Specify design tokens");
  }
  lines.push("");

  // Constraints
  lines.push("## Constraints");
  lines.push("");
  if (screen.scroll) {
    lines.push(`- Scroll: ${screen.scroll}`);
  }
  if (screen.states.length > 0) {
    lines.push(...screen.states);
  }
  if (!screen.scroll && screen.states.length === 0) {
    lines.push("TODO: Specify constraints");
  }
  lines.push("");

  // Accessibility
  lines.push("## Accessibility");
  lines.push("");
  if (screen.accessibility.length > 0) {
    lines.push(...screen.accessibility);
  } else {
    lines.push("TODO: Specify accessibility requirements");
  }
  lines.push("");

  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

const args = Bun.argv.slice(2);
const inputPath = args[0];

if (!inputPath) {
  console.error("Usage: wireframe-to-brief <wireframe-markdown-path>");
  process.exit(1);
}

try {
  const content = await Bun.file(inputPath).text();

  // Infer project from filename: {project}-{screen}-wireframe(s).md
  const filename = inputPath.split("/").pop() || "";
  const projectMatch = filename.match(/^([a-z]+)-/);
  const project = projectMatch ? projectMatch[1] : "unknown";

  const screens = parseWireframe(content);
  const outputDir = `/tmp/forge-briefs`;
  mkdirSync(outputDir, { recursive: true });

  const results: Array<{ screen: string; path: string; sections: number }> = [];

  for (const screen of screens) {
    const brief = generateBrief(screen, project);
    const outPath = `${outputDir}/${project}-${screen.slug}-brief.md`;
    writeFileSync(outPath, brief);
    results.push({
      screen: screen.name,
      path: outPath,
      sections: [screen.ascii, screen.annotations.length, screen.accessibility.length, screen.states.length].filter(Boolean).length,
    });
  }

  console.log(JSON.stringify({ screens: results, outputDir }, null, 2));
} catch (err: any) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
