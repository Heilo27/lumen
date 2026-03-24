# Design Forge — Architecture

**Status:** Complete (all phases shipped)
**Date:** 2026-02-10
**Updated:** 2026-02-11
**Author:** Jarvis

## What It Is

Design Forge is a closed-loop agentic design system for HeiloProjects SwiftUI projects. It takes structured design intent, generates SwiftUI code grounded in your design system, builds it, screenshots it, evaluates it against a rubric, and iterates — autonomously.

It is **not** a visual canvas (that's Pencil/Figma territory). It's an autonomous design *worker* that produces verified, design-system-consistent SwiftUI screens from intent specifications.

## Why It's Different

| Approach | Human in Loop | Output | Feedback |
|----------|--------------|--------|----------|
| Figma → Export | Designer draws, developer translates | Approximate code | Manual comparison |
| Pencil.dev | Designer draws in IDE | React/web code | Visual diff |
| v0 / screenshot-to-code | User prompts, reviews | Web components | User judgment |
| **Design Forge** | **User specifies intent, reviews result** | **Native SwiftUI** | **Automated rubric + numeric checks + vision** |

The key insight: we don't need a canvas because we have a *verification pipeline*. The agent generates, the pipeline judges, the agent fixes. Joel reviews the final output, not every iteration.

## Core Loop

```
┌─────────────────────────────────────────────────────────┐
│                    DESIGN FORGE LOOP                     │
│                                                         │
│  [Brief] → [Generate] → [Build] → [Capture] → [Eval]  │
│              ↑                                   │      │
│              └────── Fix ◄── Issues? ◄───────────┘      │
│                        (max 3 rounds)                   │
│                              │                          │
│                           Pass / Round 3                │
│                              ↓                          │
│                         [Present]                       │
└─────────────────────────────────────────────────────────┘
```

See `design-forge-loop.mmd` for the detailed flow diagram.

## Architecture Components

### 1. Design Brief (Input Format)

A structured YAML-frontmatter + Markdown document that expresses design intent without ambiguity. Lives in the project repo.

```yaml
---
project: wks                          # wks | htw | beatsmart
screen: player-stats                  # kebab-case identifier
purpose: Show a player's game history and statistics
theme: mintMango                      # Project palette theme
navigation: pushed                    # pushed | presented | sheet | tab | root
---

## Layout

- Navigation title: "Player Stats"
- Scrollable vertical content
- Hero section: player name, avatar color, total games
- Stats grid: 2 columns, wins/losses/streak/average
- Recent games list: last 10 games with scores

## Design Tokens

- Cards: WKSCardModifier with standard spacing
- Typography: WKSFont.headline for stats, .body for list items
- Spacing: WKSSpacing.large between sections
- Colors: Player's assigned color as accent

## Constraints

- Must support Dynamic Type (accessibility sizes)
- Dark mode required
- Empty state when no games played
- Tap game row → navigate to game detail

## Accessibility

- VoiceOver: all stats labeled with context ("3 wins out of 5 games")
- Minimum touch targets: 44pt
```

**Why this format:** Research shows explicit design specs (hex values, font names, spacing in points) outperform reference images for SwiftUI generation. Structured briefs eliminate ambiguity while staying human-readable.

**Token resolution:** The generator reads the project's actual design token files (WKSPalette.swift, WKSFont.swift, etc.) and resolves abstract references to concrete values. No guessing.

### 2. Generator

The SwiftUI code generation step. Grounded by three context sources:

1. **Design tokens** — Resolved from the project's actual source files
2. **Component library** — Existing components (WKSPlayerChip, WKSScoreboardRow, etc.) preferred over custom implementations
3. **HIG conventions** — Platform patterns for navigation, layout, spacing

The generator produces a complete SwiftUI View file. On iteration rounds, it receives the previous code + specific issues to fix.

**Key principle:** Generate *within* the design system. Never invent new colors, spacing values, or components when existing ones fit. The brief references tokens by name; the generator uses them.

### 3. Build Pipeline

Already exists in the verification skill. For Design Forge:

```bash
SIM=$(~/Development/jarvis/scripts/best-sim)
DD=/tmp/forge-dd
xcrun simctl boot "$SIM" 2>/dev/null
xcodebuild build -workspace <project>.xcworkspace \
  -scheme <scheme> -destination "platform=iOS Simulator,id=$SIM" \
  -derivedDataPath "$DD" 2>&1 | tail -5
# Verify "BUILD SUCCEEDED" in output — do NOT use -quiet
xcrun simctl install "$SIM" "$DD/Build/Products/Debug-iphonesimulator/<app>.app"
xcrun simctl launch "$SIM" <bundle-id>
# Navigate to the target screen via AXe accessibility identifier
```

**Key lessons:**
- Always use `-derivedDataPath` to avoid stale DerivedData confusion (Xcode accumulates many)
- Never use `-quiet` — it suppresses errors and can mask failed builds
- iOS 26 `sidebarAdaptable` tab bars are invisible to AXe — place integration buttons inline on the default tab

**Incremental builds** keep iteration fast. First build may take 15-30s; subsequent iterations with single-file changes should be 5-10s.

### 4. Visual Capture

Two complementary captures per iteration:

```bash
# Screenshot (what it looks like)
axe screenshot --udid "$SIM" --output /tmp/forge-round-N.png

# Accessibility tree (what it actually is — numeric layout data)
axe describe-ui --udid "$SIM" > /tmp/forge-round-N-ax.json
```

**Why both:** Screenshots show visual result. The accessibility tree provides *structured, numeric* data — frame positions, sizes, labels, traits — that doesn't depend on vision model accuracy. This is the hybrid evaluation strategy.

### 5. Design Evaluator

The evaluation engine. This is the critical differentiator — it combines three signal sources:

#### Signal 1: Numeric Checks (Automated, Deterministic)
- **Color contrast** via color-theory skill: extract dominant colors from screenshot, check WCAG ratios
- **Touch targets** via accessibility tree: verify all interactive elements ≥ 44pt
- **Spacing consistency** via accessibility tree: check frame gaps match design token values
- **Missing elements** via accessibility tree: verify all brief-specified elements exist

#### Signal 2: Rubric Evaluation (AI, Structured)
The existing design-review rubric applied to the screenshot:
- Layout & Spacing (alignment, visual rhythm)
- Typography (hierarchy, readability)
- Color & Dark Mode (palette consistency, contrast)
- Composition (visual weight, breathing room)
- Platform Conventions (iOS patterns, HIG compliance)

#### Signal 3: Brief Compliance (AI, Targeted)
Direct comparison of the screenshot against the design brief:
- Are all specified sections present?
- Does the layout match the described structure?
- Are the correct design tokens visually evident?

**Evaluator output:** A structured report with:
- Overall pass/fail (pass = no Major issues)
- Per-dimension scores
- Issue list with severity (Major/Minor/Nit)
- For each Major/Minor issue: **what's wrong**, **where**, and **how to fix it** (actionable fix instructions, not just observations)

### 6. Iteration Controller

Manages the generate→evaluate loop:

- **Max rounds:** 3 (research-backed ceiling before diminishing returns)
- **Exit conditions:**
  - All checks pass (rare but ideal)
  - Round 3 reached (present best result with remaining issues)
  - **Plateau detected:** Same issues persist across 2 rounds → stop iterating, the model can't fix them autonomously
- **Context accumulation:** Each round carries forward the previous code + evaluation, so the generator has full history
- **Progress tracking:** Scores per dimension per round, to verify improvement (not regression)

### 7. Gallery Presenter

Formalized in SKILL.md Step 9. Produces structured inline output — no separate tooling.

The gallery includes:
1. **Screenshots** — light + dark mode for the final round, rendered inline via Read tool
2. **Round history table** — per-dimension scores across rounds (if multi-round), showing progression
3. **Final evaluation** — the last round's full evaluation table
4. **Brief compliance checklist** — each brief requirement checked off explicitly
5. **Deliverable summary** — file path, line count, tokens used, remaining issues

**Design decision:** Inline markdown over HTML gallery. Joel reviews in the terminal where the conversation happens. No context switch, no extra tooling. The Read tool renders screenshots inline, which is sufficient for evaluation.

## Tool Chain

```
Existing (no work needed)          New (to build)
─────────────────────────          ──────────────
├─ AXe (screenshot, a11y tree)     ├─ Design Brief format & parser
├─ best-sim (simulator discovery)  ├─ Token Resolver (per project)
├─ color-theory (contrast, extract)├─ Iteration Controller
├─ design-review (rubric)          ├─ Hybrid Evaluator (numeric + vision)
├─ verification (build pipeline)   ├─ Gallery Presenter
└─ xcodebuild (compile)            └─ Design Forge skill (orchestrator)
```

**Ratio: 6 existing tools, 6 new components.** And the new components are orchestration logic, not new infrastructure.

## Implementation Plan

### Phase 0: Validate the Loop — COMPLETE

Validated on WKS GameSetupView redesign (2026-02-10). Results:
- Brief → generate → build → capture → evaluate loop works end-to-end
- Hybrid evaluation (numeric + vision + compliance) drives real improvement (7.5→8.5)
- Passed Round 1 with no Major issues on the final forge run
- Key operational lessons captured in Phase 2 hardening

### Phase 1: Design Brief Format + Token Resolver — COMPLETE

Done:
- Brief YAML schema defined (`references/brief-schema.md`)
- Component library index for WKS (`references/component-library-wks.md`) — all components, modifiers, styles, animations, tokens
- 3 example briefs for existing screens:
  - `docs/designs/game-setup-redesign-brief.md` — form-like setup screen (pushed, sheet context)
  - `docs/designs/active-game-brief.md` — complex adaptive scoring screen (pushed, iPad split)
  - `docs/designs/game-complete-brief.md` — celebration/terminal screen (pushed, hidden back button)

### Phase 2: Orchestrator Skill — COMPLETE

Done:
- `.claude/skills/design-forge/SKILL.md` — the main skill
- Wires: brief → generate → build → capture → evaluate → iterate
- Handles incremental builds, simulator management, file placement
- Structured evaluator output (numeric + vision hybrid)
- Hardened with operational lessons (2026-02-11): DerivedData pinning, iOS 26 tab navigation, build verification

### Phase 3: Gallery + Polish — COMPLETE

Done (pragmatic approach — formalized Step 9 in SKILL.md):
- Iteration-over-iteration visual comparison (round history table)
- Dark mode capture automation (always captured, both modes shown inline)
- Score tracking across rounds (per-dimension progression table)
- Brief compliance report (explicit checklist against brief requirements)
- Deliverable summary (file, lines, tokens, remaining issues)

Design decision: inline markdown in the conversation, not a separate HTML gallery. Joel reviews where the conversation happens.

### Phase 4: Variant Generation — COMPLETE

Done:
- Variant mode added as Step 2b in SKILL.md (optional, triggered by `## Variants` section in brief or user request)
- Generates 2-3 structurally different variants (layout, hierarchy, component choice — not cosmetic)
- Single-pass generation per variant (no iteration until user picks)
- Side-by-side comparison gallery with inline screenshots
- User picks direction → chosen variant enters full forge loop
- Variant axis guidance table (structure > cosmetics)
- Brief schema updated with expanded Variants section guidance
- Anti-patterns: no cosmetic-only variants, no iterating on variants

## Design Decisions

### Why a Skill, Not a Tool

Skills are self-contained documentation that activate within Claude Code. No external daemon, no API, no new infrastructure. The skill file describes the protocol; Claude executes it using existing tools. This matches our "one tuned orchestrator" principle.

### Why Hybrid Evaluation (Not Vision-Only)

Research shows VLMs can spot gross layout errors but miss subtle spacing and alignment. The accessibility tree gives us **exact frame positions and sizes** — we can numerically verify spacing matches design tokens, touch targets meet minimums, and all elements exist. Vision handles the qualitative judgments (visual weight, composition, "does this look right"). Together they're much stronger than either alone.

### Why 3 Rounds Max

The twocentstudios experiments and Apple's UICoder research both converge on this: after 3 rounds, the model either solved the issues or it's stuck. Continuing to iterate wastes compute and often introduces regressions. Present the best result and let Joel make the call.

### Why Not MCP

We could build this as an MCP server, but there's no benefit. Claude Code already has direct access to all the tools (AXe, xcodebuild, Bun scripts). MCP adds a protocol layer with no upside for our use case. If we ever wanted to expose Design Forge to Cursor/other editors, MCP would make sense then.

### Why Not Figma Integration (Yet)

Joel's design workflow is intent-based, not canvas-based. He describes what he wants; the system builds it. Figma MCP integration would be valuable if designs lived in Figma first, but for HeiloProjects' workflow, the design brief is the right input format. Figma import could be Phase 5.

## What Could Go Wrong

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Vision evaluation too weak to drive iteration | Medium | High | Hybrid eval (numeric + vision). Phase 0 validates this. |
| Build times too slow for iteration | Low | Medium | Incremental builds. Preview target approach if needed. |
| Generated code doesn't fit project patterns | Medium | Medium | Token resolver + component library context. |
| Over-engineering the brief format | Medium | Low | Start minimal, add fields only when needed. |
| Navigation integration complexity | Medium | Medium | Start with standalone screens. Navigation in Phase 4. |

## Relationship to Existing Skills

```
design-forge (new)
├── uses: verification (build pipeline, Tier 1)
├── uses: design-review (evaluation rubric)
├── uses: color-theory (contrast checks, color extraction)
├── uses: epistemic-planning (for brief → plan grounding)
└── uses: mermaid (architecture documentation)
```

Design Forge is an *orchestrator skill* — it doesn't replace existing skills, it composes them into a loop.
