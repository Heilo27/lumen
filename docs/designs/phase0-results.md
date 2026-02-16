# Design Forge — Phase 0 Results

**Date:** 2026-02-10
**Target:** WKS (Who's Keeping Score)
**Screen:** Game Stats dashboard (new, generated from brief)
**Rounds:** 2 (converged, Round 3 unnecessary)

## Summary

Phase 0 validates the Design Forge loop. The evaluation-driven iteration produced measurable improvement across 2 rounds. The loop works.

## Timeline

| Step | Duration | Notes |
|------|----------|-------|
| Design brief | ~2 min | YAML + Markdown, referenced actual WKS tokens |
| Round 1 generate | ~2 min | 250-line SwiftUI view with mock data |
| Round 1 build | ~45s | Full build (incremental would be faster) |
| Round 1 screenshot + eval | ~3 min | AXe screenshot, accessibility tree, color extraction, AI evaluation |
| Round 2 fixes | ~3 min | 3 targeted edits based on evaluation findings |
| Round 2 build | ~30s | Incremental build |
| Round 2 screenshot + eval | ~3 min | Including dark mode verification |
| **Total loop** | **~15 min** | 2 rounds, brief → verified output |

## Round-Over-Round Comparison

### Round 1 → Round 2 Improvements

| Dimension | Round 1 | Round 2 | Change |
|-----------|---------|---------|--------|
| Layout & Spacing | Pass (minor — hero spacing tight) | Pass (divider adds separation, even stat distribution) | Improved |
| Typography | Pass | Pass (uppercase labels + kerning = more polished) | Improved |
| Color/Dark Mode | Pass (light), untested (dark) | Pass (both verified) | Verified |
| Composition | Minor (2 cards visible, poor discoverability) | Pass (3 cards visible, peek affordance) | Fixed |
| Platform Conventions | Pass | Pass | Stable |
| Accessibility | Pass (labels excellent) | Pass | Stable |
| Label Contrast | Minor (`.secondary` = 3.02:1) | Pass (`.primary.opacity(0.6)` = stronger) | Fixed |

### Scores
- **Round 1:** 7.5/9
- **Round 2:** 8.5/9
- **Remaining:** 1 token-level contrast issue (accentWarm in light mode) — not fixable at view level

## Key Findings

### What Worked

1. **Hybrid evaluation is the differentiator.** The accessibility tree caught the touch target issue and provided exact frame dimensions. Color-theory gave numeric contrast ratios. Vision evaluation caught composition and spacing issues. Together they produced actionable, specific findings — not vague "looks off" feedback.

2. **Structured briefs produce good first passes.** Round 1 was already 7.5/9 because the brief specified exact tokens, layout structure, and constraints. The generator didn't have to guess — it had concrete values. This validates the twocentstudios finding: explicit specs beat reference images.

3. **Evaluation-driven fixes are specific and verifiable.** Each Round 1 finding mapped to a concrete code change. Round 2 visually confirms each fix. No guessing, no "let me try something" — the evaluation told the generator exactly what to fix.

4. **2 rounds was sufficient.** After Round 2, no major issues remained. The 3-round ceiling from the research was conservative for this case. The loop knows when to stop.

5. **Dark mode is free when you use the design system.** Because the generated code uses `theme.palette` and environment-based tokens, dark mode worked perfectly without any dark-mode-specific code. The design system does the heavy lifting.

### What Needs Work

1. **Build + install cycle is the bottleneck.** Full build: ~45s. Incremental: ~30s. With install + launch + navigation: add another 10-15s. Each iteration round costs ~1 minute just in build/deploy. For a 3-round loop, that's 3 minutes of waiting. Acceptable but not ideal.

2. **Navigation to the target screen is manual.** We used AXe coordinate taps to navigate Settings → Game Stats (Forge). A production skill would need either deep linking, a preview target, or smarter navigation automation.

3. **Vision evaluation is qualitative but adequate.** It caught the composition issue (2 cards visible = poor discoverability) and the spacing tightness, which numeric checks couldn't. But it can't judge "does this feel right" at a fine level. For gross issues → great. For polish → human review is still needed.

4. **Token-level issues are out of scope.** The accentWarm contrast failure is a design system problem, not a generation problem. The generator correctly used the specified token. A production evaluator should distinguish between "your code is wrong" and "the design system has an issue" and report them differently.

## Architecture Validation

| Component | Status | Notes |
|-----------|--------|-------|
| Design Brief format | ✅ Validated | YAML + Markdown works. Token references are resolvable. |
| Token Resolver | ✅ Validated | Read WKSTheme.swift → used in generation. Manual for Phase 0. |
| SwiftUI Generator | ✅ Validated | Produced clean, idiomatic SwiftUI on first pass. |
| Build Pipeline | ✅ Validated | xcodebuild + simctl install works. Could be faster. |
| Visual Capture | ✅ Validated | AXe screenshots + accessibility tree = rich signal. |
| Hybrid Evaluator | ✅ Validated | Numeric + vision produced actionable findings. |
| Iteration Controller | ✅ Validated | 2 rounds, converged, stopped correctly. |
| Gallery Presenter | ⬜ Not tested | Phase 0 used manual comparison. Needs automation. |

## Recommendation

**Proceed to Phase 1.** The loop works. The architecture is validated. Build the skill.

Priority order:
1. **Design Brief schema** — formalize the YAML spec, add validation
2. **Orchestrator skill** — wire the loop into `.claude/skills/design-forge/SKILL.md`
3. **Automated navigation** — solve the "get to the target screen" problem
4. **Gallery output** — render comparison images automatically

## Artifacts

- Brief: `docs/designs/phase0-brief.md`
- Architecture: `docs/designs/design-forge-architecture.md`
- Flow diagram: `docs/designs/design-forge-loop.mmd`
- Generated view: `whos-keeping-score/apps/Sources/Features/GameStats/GameStatsView.swift`
- Screenshots: `/tmp/forge-r{1,2}-gamestats.png`, `/tmp/forge-r2-dark.png`
