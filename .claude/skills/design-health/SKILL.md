---
name: design-health
description: Project-level design system health check. Scans a JAMDOG project's feature
  code for design system token adoption, produces a structured health report with per-category
  scores, and renders a verdict (READY or FOUNDATION). Runs before design-forge, wireframe,
  or design-review to catch systemic token drift before designing new screens.
user-invocable: true
---

# Design Health

Scan a JAMDOG project for design system token adoption. Produce a health report with per-category scores and a composite verdict: **READY** (proceed with design work) or **FOUNDATION** (fix token adoption before designing).

## When to Activate

Use this skill when:
- Starting a design-forge, wireframe, or design-review session (auto-triggered via hooks)
- Joel asks about design system adoption or compliance
- Planning a Design Rally (the health report scopes the work)
- Checking whether a project is ready for design iteration

Do NOT use for:
- Individual file review (use design-review)
- Creating new design tokens (use design-system)
- Color palette work (use color-theory or brand-kit)

---

## Project Config

| Project | Location | Token Patterns | Feature Code |
|---------|----------|---------------|--------------|
| WKS | `~/Development/whos-keeping-score` | `WKSFont.`, `WKSSpacing.`, `WKSRadius.`, `palette.`, `.wksCard(`, `WKSPrimaryButtonStyle`, `WKSSecondaryButtonStyle` | `apps/Sources/Features/` |
| HTW | `~/Development/hidetheword` | `HTWTheme.Typography.`, `HTWTheme.Spacing.`, `HTWTheme.` | `apps/HideTheWord/Sources/` |
| BeatSmart | `~/Development/BeatSmart` | TBD | TBD |

---

## The Protocol

### Step 1: Check Cache

Look for an existing report at `docs/health/{project}-health-{YYYY-MM-DD}.md` in the design-specialist repo (`~/Development/design-specialist`).

- If today's report exists → read and return it (skip to Step 4)
- If no report or report is from a prior day → proceed to Step 2

### Step 2: Scan

For each measurement category, count **token instances** (correct usage) and **bypass instances** (raw/hardcoded usage) across the project's feature code.

#### Five Measurement Categories

| Category | What's Measured | Token Pattern (WKS) | Bypass Pattern | FOUNDATION Threshold |
|----------|----------------|--------------------|-----------------|--------------------|
| Typography | Font system adoption | `WKSFont.` | Raw `.font(` not preceded by WKSFont | <50% adoption |
| Color | Palette token usage | `palette.`, `theme.palette` | `Color.white`, `Color.black`, `Color(red:`, hardcoded hex | >15 bypass instances |
| Spacing | Spacing token usage | `WKSSpacing.` | Raw numeric padding values | <50% adoption |
| Components | Design system component usage | `.wksCard(`, `WKSPrimaryButtonStyle`, `WKSSecondaryButtonStyle`, `WKSEmptyStateView` | Hand-rolled card/button styling: `.buttonStyle(.borderedProminent)`, `.buttonStyle(.bordered)`, inline accent background + foreground | >8 bypass instances |
| Radius | Corner radius token usage | `WKSRadius.` | Hardcoded `.cornerRadius(N)`, `.clipShape(RoundedRectangle(cornerRadius:` not using WKSRadius | >10 bypass instances |

#### Scanning Commands (WKS)

```bash
PROJECT=~/Development/whos-keeping-score
FEATURES=$PROJECT/apps/Sources/Features

# Typography
TOKEN_FONT=$(grep -rn 'WKSFont\.' --include="*.swift" $FEATURES | wc -l | tr -d ' ')
BYPASS_FONT=$(grep -rn '\.font(' --include="*.swift" $FEATURES | grep -v 'WKSFont' | wc -l | tr -d ' ')

# Color
TOKEN_COLOR=$(grep -rn 'palette\.\|theme\.palette' --include="*.swift" $FEATURES | wc -l | tr -d ' ')
BYPASS_COLOR=$(grep -rn 'Color\.white\|Color\.black\|Color(red:\|\.foregroundStyle(\.white)\|\.foregroundStyle(\.black)' --include="*.swift" $FEATURES | grep -v 'Preview\|colorScheme\|//' | wc -l | tr -d ' ')

# Spacing
TOKEN_SPACING=$(grep -rn 'WKSSpacing\.' --include="*.swift" $FEATURES | wc -l | tr -d ' ')
BYPASS_SPACING=$(grep -rn '\.padding([0-9]\|\.padding(\.[^w]' --include="*.swift" $FEATURES | grep -v 'WKSSpacing' | wc -l | tr -d ' ')

# Components
TOKEN_COMP=$(grep -rn '\.wksCard(\|\.wksGlassCard(\|WKSPrimaryButtonStyle\|WKSSecondaryButtonStyle\|WKSEmptyStateView' --include="*.swift" $FEATURES | wc -l | tr -d ' ')
BYPASS_COMP=$(grep -rn '\.buttonStyle(\.borderedProminent)\|\.buttonStyle(\.bordered)' --include="*.swift" $FEATURES | wc -l | tr -d ' ')

# Radius
TOKEN_RADIUS=$(grep -rn 'WKSRadius\.' --include="*.swift" $FEATURES | wc -l | tr -d ' ')
BYPASS_RADIUS=$(grep -rn '\.cornerRadius(\|clipShape(RoundedRectangle(cornerRadius:' --include="*.swift" $FEATURES | grep -v 'WKSRadius' | wc -l | tr -d ' ')
```

**Adoption formula:** `adoption = token_count / (token_count + bypass_count) * 100`

### Step 3: Produce Report

#### Per-Category Verdict Logic

| Category | FOUNDATION | WARNING | PASS |
|----------|-----------|---------|------|
| Typography | <50% adoption | 50-79% adoption | ≥80% adoption |
| Color | >15 bypass instances | 6-15 bypass instances | ≤5 bypass instances |
| Spacing | <50% adoption | 50-79% adoption | ≥80% adoption |
| Components | >8 bypass instances | 4-8 bypass instances | ≤3 bypass instances |
| Radius | >10 bypass instances | 4-10 bypass instances | ≤3 bypass instances |

#### Composite Verdict

- **ANY** category FOUNDATION → overall **FOUNDATION**
- No FOUNDATION, some WARNING → overall **READY** (with notes)
- All PASS → overall **READY** (clean)

#### Health Report Format

Write to `docs/health/{project}-health-{YYYY-MM-DD}.md`:

```markdown
---
project: {project}
date: {YYYY-MM-DD}
verdict: {FOUNDATION|READY}
---

# Design Health Report: {Project Name}

## Summary

| Category | Token Count | Bypass Count | Adoption | Verdict |
|----------|-----------|-------------|----------|---------|
| Typography | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |
| Color | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |
| Spacing | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |
| Components | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |
| Radius | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |

**Composite Verdict: {FOUNDATION|READY}**

## Worst Offenders

{For each FOUNDATION or WARNING category, list top 5 files by bypass count}

| File | Category | Bypass Count | Examples |
|------|----------|-------------|----------|
| ... | ... | ... | ... |

## Remediation

{If FOUNDATION verdict:}
**Recommended: Design Rally** (see docs/playbooks/design-rally-process.md)

{Per-category remediation prescriptions with estimated effort}

{If READY verdict:}
Project is healthy. Proceed with design work.

{If WARNING categories exist, note them for future cleanup.}
```

### Step 4: Present

Display the health report summary. Then apply the skill-specific behavior:

#### Behavior per Invoking Skill

| Skill | On FOUNDATION | On READY |
|-------|--------------|----------|
| **design-forge** | **HALT.** Do not proceed to Research Gate. Present report, recommend Design Rally. | Proceed normally. |
| **wireframe** | **WARN.** Note systemic issues but proceed — wireframes are planning artifacts, not code. | Proceed normally. |
| **design-review** | **CONTEXTUALIZE.** Include health warning in review header. Focus review on screen-specific issues, not project-wide drift. | Proceed normally. |
| **direct invocation** | Present the full report. No halt/warn behavior — Joel asked for the data. | Present the report. |

#### Override Protocol

If Joel explicitly says "I know, proceed anyway" or similar:

1. Push back once with reasoning: "The health report shows {worst category} at {N}% adoption. Designing new screens on this foundation means they'll inherit the inconsistency. A Design Rally would take ~{estimate} and fix the root cause."
2. If Joel confirms again, defer. The gate is informational, not a hard block against Joel's judgment.
3. Note the override in the session — do not re-trigger the gate for the same project in the same session.

---

## Gate Hierarchy (design-forge)

```
Request arrives
  → [1] DESIGN HEALTH GATE (project-level, once/day)
  → [2] RESEARCH GATE (pattern-level, Step 0)
  → [3] SCREEN STORY GATE (screen-level, Step 1)
  → [4] Design work proceeds
```

The health gate runs first. If it halts, the research and screen story gates never fire.

---

## Anti-Patterns

- **Don't scan Preview code.** Exclude `Preview` providers from bypass counts — they legitimately use raw values.
- **Don't count DesignSystem package internals.** Only scan feature code, not the design system implementation itself.
- **Don't re-scan if today's cache is valid.** The report changes when code changes, but checking once per day is sufficient for pre-design gating.
- **Don't block wireframes.** Wireframes are planning artifacts — warning is appropriate, halting is not.
- **Don't hardcode thresholds for projects you haven't scanned.** BeatSmart tokens are TBD — report "unable to scan" rather than guessing.
