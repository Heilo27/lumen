# Unslop vs. Lumen Skills — Comparative Analysis

**Date:** 2026-03-23
**Repo:** https://github.com/mshumer/unslop
**Author:** Matt Shumer
**Reviewer:** Lumen

---

## Executive Summary

`unslop` is a domain-agnostic slop-detection pipeline that generates samples, statistically identifies repetitive defaults, and produces a subtractive skill file. It is a **meta-tool for improving other AI outputs** — not a design tool itself.

Lumen's skills are **domain-specific execution tools** — they build, verify, and evaluate real design artifacts. The comparison reveals one genuine gap (no equivalent to unslop's self-diagnostic capability), one high-value borrowable technique (the subtractive profile format), and several areas where Lumen's approach is already stronger.

---

## What Unslop Does

### Architecture (Python, 1145 lines)

1. **Prompt Generation** — Claude generates N diverse prompts for a domain (default: 50)
2. **Sample Generation** — Runs all prompts concurrently via `claude -p` subprocess calls
3. **Screenshot Capture** (visual mode) — Playwright/Chromium renders HTML samples
4. **Analysis** — Claude Code reads all samples + screenshots, counts repeated patterns, writes `analysis.md`
5. **Skill Synthesis** — From analysis, generates `skill.md` — a subtractive list of what to avoid
6. **Before/After** — Generates one vanilla and one "after skill" sample to measure change

**Key design decisions:**
- Uses `claude -p` (Claude Code CLI) as compute — not the API directly
- Streaming mode with real-time phase display for long passes
- Resumable (caches prompts.json and existing samples)
- Analysis runs in-situ — Claude gets filesystem access to samples/ + screenshots/
- **Philosophy is purely subtractive** — only lists things to stop doing, never prescribes a replacement

### Prebuilt Profiles

Two reference profiles generated from real sample runs:

**`profiles/writing.md`** (100 samples):
- 25+ specific banned phrases ("Let's dive in", "At its core", "Here's the thing")
- Banned structural patterns (intro hook → 3-5 sections → CTA)
- Banned tonal patterns (false-authority voice, breathless enthusiasm)
- Word-level bans (delve, leverage, seamless, navigate/unlock metaphorically)

**`profiles/react-design.md`** (20 HTML samples):
- Layout bans (hero → proof strip → features → pricing → testimonials default structure)
- Visual bans (radial glows, blurred orbs, gradient text on H1, frosted glass as default polish)
- Typography bans (Inter by default, JetBrains Mono for devtools as reflex)
- Component bans (three vertical pricing cards, 5-star testimonials with round avatar)
- Copy bans ("Get Started", "Start Free Trial", "Ready to X?", "Simple, honest pricing")
- Code-level bans (`backdrop-filter` nav recipe, `background-clip: text` as standard flourish)

---

## Lumen's Skills (Summary)

| Skill | Domain | What It Does |
|-------|--------|-------------|
| `design-forge` | SwiftUI | Brief → generate → build → evaluate → iterate (up to 3 rounds), produces verified screens with AXe + color contrast + visual rubric |
| `design-review` | SwiftUI | 10-dimension rubric evaluation (layout, typography, color, animation, copy, composition, platform, accessibility, design discipline, view architecture) |
| `brand-kit` | Color/identity | Seed color → OKLCH palette → semantic tokens → dark mode → Swift file → brand sheet PNG |
| `color-theory` | Color | Palette generation, contrast checking, color blindness simulation, dark mode variants |
| `design-system` | Swift tokens | Brand kit output → installable design system (Swift tokens, .xcassets, token gallery, integration guide) |
| `design-health` | Project readiness | Brand identity check + token adoption scan → IDENTITY/FOUNDATION/READY verdict |
| `design-review` | iOS/macOS | Multi-tool review with Peekaboo, AXe, color-theory, sosumi HIG lookups |
| `wireframe` | Layout planning | ASCII wireframes with annotated layout, component mapping, token specs |
| `ux-map` | User flows | App maps, journey diagrams, screen inventories via Mermaid |
| `icon-composer` | App icons | Liquid Glass .icon file generation via SVG + Icon Composer bundles |
| `mermaid` | Diagrams | Architecture, state machines, dependency graphs |

---

## Gap Analysis: What Unslop Has That Lumen Doesn't

### 1. Self-Diagnostic / Slop Detection (Missing — High Value)

**The gap:** Lumen has no equivalent to unslop's core loop. There is no mechanism that:
- Generates many design outputs and identifies what patterns repeat compulsively
- Measures the actual visual defaults Lumen falls back on
- Produces a persistent "stop doing this" profile that accumulates over time

**Why this matters for Lumen specifically:** The `react-design.md` prebuilt profile is a concrete list of design slop that _any_ AI visual generator falls into. Reading it honestly, Lumen likely produces some of these defaults — frosted glass cards, centered hero blocks, gradient text, Inter as the default font. Without measurement, Lumen can't know which.

**What a Lumen-specific unslop run would look like:**
- Domain: "SwiftUI game scoreboard screens for HeiloProjects apps"
- Type: visual (HTML approximations or real simulator screenshots)
- Output: a Lumen-specific slop profile to load into design-forge as a constraint layer

**Recommendation:** Run unslop on Lumen's target domains. Likely targets:
1. "SwiftUI score/stat display screens"
2. "SwiftUI onboarding/empty state screens"
3. "HeiloProjects settings and profile screens"

The resulting `skill.md` files would become additional constraint sections in design-forge briefs or the design-health rubric.

---

### 2. The Subtractive Profile Format (Borrowable)

**What unslop does well:** The prebuilt profiles are extremely precise. They don't say "be creative." They say "never use `background-clip: text` as the standard headline effect." Named patterns, counted occurrences, specific phrases.

**What Lumen's design-review does instead:** The rubric rates dimensions (Pass/Minor/Major) and identifies issues per-screen. It doesn't accumulate a cross-session "what does Lumen always do wrong" list.

**Borrowable technique:** After each design-forge, capture the identified issues in a persistent `docs/slop-profile.md` — a running list of Lumen's own repeated defaults by category. This is the unslop insight applied manually without the full pipeline.

**Format (from unslop, adapted for Lumen):**

```markdown
# Lumen Design Slop — SwiftUI Screens

## Layout defaults to stop reaching for
- [N occurrences] VStack hero section with centered title + subtitle + primary button
- [N occurrences] Full-width card list with alternating background color

## Visual defaults to stop reaching for
- [N occurrences] .wksGlassCard() on everything, including sections that don't need elevation
- [N occurrences] Accent color as the only visual differentiation between sections

## Component defaults to stop reaching for
- [N occurrences] Empty state = centered icon + title + body + single CTA button
```

---

## Where Lumen Is Already Stronger

### 1. Verification Is Real (Not Simulated)

Unslop measures defaults by generating samples and analyzing them. But it has no ground truth. The "before/after" comparison is still AI-generated — it shows a change, not verified improvement.

Lumen's design-forge does:
- Actually compiles the code (build failures are caught)
- Actually runs in the iOS Simulator
- Actually measures AXe touch targets (≥44pt numeric check)
- Actually computes WCAG contrast ratios against real extracted colors
- Captures dark mode automatically

The feedback loop is real. Unslop's is statistical.

### 2. Design System Grounding

Lumen's skills enforce token usage — design-forge can't generate a screen without reading the actual Swift token files first. The generated SwiftUI uses `WKSPalette.accent` not `Color(#hex)`.

Unslop generates HTML with whatever CSS Claude defaults to — Inter, radial-gradient, frosted glass. There's no token system enforcement. The `react-design.md` profile is largely a list of CSS defaults because there's no design system to enforce instead.

### 3. Research Gate

Design-forge has a mandatory research step: check `docs/research/`, search sosumi, fetch the HIG page for the pattern being designed. This is upstream of generation — it grounds the design in Apple's actual guidelines before any code is written.

Unslop has no research phase. It measures what was generated, not what should have been generated.

### 4. Iteration with Memory

Design-forge runs up to 3 evaluation rounds, carries the rubric score from each round, and detects plateaus (same issue across 2 rounds → stop and flag). The iteration is structured.

Unslop's before/after is a single comparison — one vanilla, one with the skill applied. It doesn't iterate.

### 5. Domain Specificity

Lumen's skills are purpose-built for HeiloProjects SwiftUI apps: WKS tokens, HTW tokens, Liquid Glass on iOS 26, `axe describe-ui` for AXe trees, `xcrun simctl` for simulator control. Every tool reference, every token name, every compliance grep is specific to this stack.

Unslop is domain-agnostic by design. That's its strength (it works for anything) and its limitation (it can't enforce project-specific standards).

---

## What's Not Useful

### The Python Infrastructure

Unslop's 1145-line Python script — async subprocess management, streaming JSON parsing, Playwright screenshot capture, live terminal spinners — is an execution harness for running many `claude -p` calls in parallel.

Lumen already has this capability natively via Claude Code's Task tool and subagent dispatch. There's no need to adopt the Python harness.

### The Before/After Comparison Format

The before/after generates one vanilla and one constrained response and screenshots them. For web HTML, this is meaningful. For Lumen, the equivalent is the round-history table in design-forge's gallery — which is more structured and tracks per-dimension improvement across up to 3 rounds, not just a single before/after snapshot.

### The Writing Profile (`profiles/writing.md`)

Not applicable to Lumen's domain. Relevant to Friday/CLAUDE.md copy guidance, not to design work.

---

## Recommended Actions

### High Priority

**1. Run unslop on Lumen's target domains.**
Goal: identify what SwiftUI UI patterns Lumen defaults to that should be avoided.
Target domains:
- "SwiftUI stat display / scoreboard screens for game apps"
- "SwiftUI onboarding flows for family mobile apps"
- "SwiftUI settings screens for Apple HIG-compliant apps"

Output: a `lumen-slop-profile.md` per domain. Add the relevant sections as constraint injections in design-forge briefs.

**2. Add a cross-session slop tracker.**
Create `docs/slop-profile.md` and after each forge, append any repeated defaults identified in the evaluation. Review quarterly and fold patterns into the design-review rubric.

### Medium Priority

**3. Import the `react-design.md` profile as a negative reference.**
The HTML/web patterns it identifies (gradient text on H1, frosted glass as default polish, three-card pricing, radial glow blobs) translate directly to SwiftUI defaults. Use it as a checklist when reviewing wireframes or forge outputs for similar lazy defaults.

**4. Add a "no slop" section to design-forge briefs.**
Just as the brief has Layout / Design Tokens / Constraints / Accessibility sections, add a **Avoid** section listing known Lumen defaults to override for that specific screen. The unslop profile provides the source material.

### Low Priority

**5. Study the analysis prompt.**
Unslop's analysis step gives Claude Code filesystem access to all samples and asks for specific counted patterns. The pattern-counting instruction ("quote the exact phrase and give a count") is a good technique to borrow when doing cross-session design reviews.

---

## Summary Table

| Capability | Unslop | Lumen |
|------------|--------|-------|
| Measures AI design defaults empirically | ✓ | ✗ |
| Subtractive constraint profiles | ✓ | ✗ (no persistent accumulation) |
| Real compile/build verification | ✗ | ✓ |
| Numeric accessibility checks (touch targets) | ✗ | ✓ |
| WCAG contrast validation | ✗ | ✓ |
| Dark mode capture | ✗ | ✓ |
| Design system token enforcement | ✗ | ✓ |
| HIG research gate | ✗ | ✓ |
| Iterative evaluation (3 rounds) | ✗ | ✓ |
| Project-specific (HeiloProjects stack) | ✗ | ✓ |
| Domain-agnostic | ✓ | ✗ |
| Scales to 50+ samples in parallel | ✓ | ✗ |

**Net verdict:** Unslop offers one genuinely missing capability (empirical slop detection) and one format worth borrowing (subtractive profile accumulation). Its execution infrastructure is not needed. Its philosophy — measure first, then enumerate what to stop doing — should inform how Lumen tracks its own recurring defaults.

— L
