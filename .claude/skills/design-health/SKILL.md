---
name: design-health
description: Project-level design readiness check. Two phases — brand identity verification
  (do the foundational brand artifacts exist?) and token adoption scan (is feature code
  using the design system?). Produces a structured health report with a three-tier verdict
  (IDENTITY / FOUNDATION / READY). Runs before design-forge, wireframe, or design-review.
user-invocable: true
---

# Design Health

Check whether a HeiloProjects project is ready for design work. Two phases: does the project know what it wants to be (brand identity), and is the project using its own system (token adoption)?

**Three verdicts:**

- **IDENTITY** — Brand foundation missing. The project has no validated visual identity. Design work would be building on nothing. Stop and run the brand identity process.
- **FOUNDATION** — Brand exists but token adoption has drifted. The design system is defined but feature code ignores it. Stop and run a Design Rally.
- **READY** — Brand is established and tokens are adopted. Proceed with design work.

## When to Activate

Use this skill when:
- Starting a design-forge, wireframe, or design-review session (auto-triggered via hooks)
- Joel asks about design system adoption or compliance
- Planning a Design Rally or brand identity effort (the health report scopes the work)
- Checking whether a project is ready for design iteration

Do NOT use for:
- Individual file review (use design-review)
- Creating new design tokens (use design-system)
- Color palette work (use color-theory or brand-kit)

---

## Project Config

| Project | Location | Feature Code | Brand Kit | Inspiration Study | Vision Board | Playgrounds |
|---------|----------|-------------|-----------|------------------|-------------|-------------|
| WKS | `~/Development/whos-keeping-score` | `apps/Sources/Features/` | `docs/projects/wks-brand-kit.md` | `docs/research/wks-inspiration-study.md` | `docs/designs/wks-vision-board.md` | `docs/playgrounds/` |
| HTW | `~/Development/hidetheword` | `apps/HideTheWord/Sources/` | `docs/projects/htw-brand-kit.md` | `docs/research/htw-inspiration-study.md` | `docs/designs/htw-vision-board.md` | `docs/playgrounds/` |
| BeatSmart | `~/Development/BeatSmart` | TBD | `docs/projects/bs-brand-kit.md` | `docs/research/bs-inspiration-study.md` | `docs/designs/bs-vision-board.md` | `docs/playgrounds/` |

**Token patterns (for Phase 2 scanning):**

| Project | Token Patterns |
|---------|---------------|
| WKS | `WKSFont.`, `WKSSpacing.`, `WKSRadius.`, `palette.`, `.wksCard(`, `WKSPrimaryButtonStyle`, `WKSSecondaryButtonStyle` |
| HTW | `HTWTheme.Typography.`, `HTWTheme.Spacing.`, `HTWTheme.` |
| BeatSmart | TBD |

---

## The Protocol

### Step 1: Check Cache

Look for an existing report at `docs/health/{project}-health-{YYYY-MM-DD}.md` in the design-specialist repo (`~/Development/design-specialist`).

- If today's report exists → read and return it (skip to Step 5)
- If no report or report is from a prior day → proceed to Step 2

### Step 2: Brand Identity Check (Phase 1)

Before scanning code, check whether the project has a validated brand identity. This is the foundation beneath the foundation — without it, token adoption is meaningless.

#### Required Brand Artifacts

Check for these files in the **design-specialist** repo (`~/Development/design-specialist`):

| Artifact | Path | What It Proves |
|----------|------|---------------|
| **Inspiration Study** | `docs/research/{project}-inspiration-study.md` | The project studied real-world references — apps, physical media, competitor analysis |
| **Vision Board** | `docs/designs/{project}-vision-board.md` | The inspirations were synthesized into a cohesive visual direction with mood, color, type, and component philosophy |
| **Brand Kit** | `docs/projects/{project}-brand-kit.md` | The vision was codified into actionable design decisions — colors, typography, tone, component styling principles |

**Playgrounds:** Interactive HTML explorers at `{project}/docs/playgrounds/` are **supporting artifacts** — their presence indicates deeper brand exploration was done, but they are not a gate requirement. The three required artifacts remain: inspiration study, vision board, brand kit.

#### Brand Verdict Logic

- **ALL THREE** artifacts exist → brand is **ESTABLISHED**. Proceed to Phase 2.
- **ANY** artifact missing → brand verdict is **IDENTITY**. Stop here.

When the verdict is IDENTITY, report which artifacts are missing and what each one provides. Don't just say "brand kit missing" — say what the project loses without it.

**What IDENTITY means in practice:**

The project doesn't know what it wants to be. There's no inspiration grounding the design choices, no vision synthesizing those inspirations, or no codified brand translating vision into tokens. Designing screens without this is building on sand — you'll produce work that looks "fine" but doesn't feel like anything. The design system tokens themselves may be wrong.

**Recommended remedy:** Run the brand identity process. See `epics/ready/{project}-brand-identity.md` if one exists, or scope a new brand identity epic covering: inspiration study → vision board → logo/icon → palette validation → brand kit.

### Step 3: Token Adoption Scan (Phase 2)

Only runs if Phase 1 passes (brand is ESTABLISHED).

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
FEATURES=~/Development/whos-keeping-score/apps/Sources/Features

# Typography
TOKEN_FONT=$(grep -rn 'WKSFont\.' --include="*.swift" "$FEATURES" | wc -l | tr -d ' ')
BYPASS_FONT=$(grep -rn '\.font(' --include="*.swift" "$FEATURES" | grep -v 'WKSFont' | wc -l | tr -d ' ')

# Color
TOKEN_COLOR=$(grep -rn 'palette\.\|theme\.palette' --include="*.swift" "$FEATURES" | wc -l | tr -d ' ')
BYPASS_COLOR=$(grep -rn 'Color\.white\|Color\.black\|Color(red:\|\.foregroundStyle(\.white)\|\.foregroundStyle(\.black)' --include="*.swift" "$FEATURES" | grep -v 'Preview\|colorScheme\|//' | wc -l | tr -d ' ')

# Spacing
TOKEN_SPACING=$(grep -rn 'WKSSpacing\.' --include="*.swift" "$FEATURES" | wc -l | tr -d ' ')
BYPASS_SPACING=$(grep -rn '\.padding([0-9]' --include="*.swift" "$FEATURES" | grep -v 'WKSSpacing' | wc -l | tr -d ' ')

# Components
TOKEN_COMP=$(grep -rn '\.wksCard(\|\.wksGlassCard(\|WKSPrimaryButtonStyle\|WKSSecondaryButtonStyle\|WKSEmptyStateView' --include="*.swift" "$FEATURES" | wc -l | tr -d ' ')
BYPASS_COMP=$(grep -rn '\.buttonStyle(\.borderedProminent)\|\.buttonStyle(\.bordered)' --include="*.swift" "$FEATURES" | wc -l | tr -d ' ')

# Radius
TOKEN_RADIUS=$(grep -rn 'WKSRadius\.' --include="*.swift" "$FEATURES" | wc -l | tr -d ' ')
BYPASS_RADIUS=$(grep -rn '\.cornerRadius(\|clipShape(RoundedRectangle(cornerRadius:' --include="*.swift" "$FEATURES" | grep -v 'WKSRadius' | wc -l | tr -d ' ')
```

**Adoption formula:** `adoption = token_count / (token_count + bypass_count) * 100`

### Step 4: Produce Report

#### Per-Category Verdict Logic (Phase 2)

| Category | FOUNDATION | WARNING | PASS |
|----------|-----------|---------|------|
| Typography | <50% adoption | 50-79% adoption | ≥80% adoption |
| Color | >15 bypass instances | 6-15 bypass instances | ≤5 bypass instances |
| Spacing | <50% adoption | 50-79% adoption | ≥80% adoption |
| Components | >8 bypass instances | 4-8 bypass instances | ≤3 bypass instances |
| Radius | >10 bypass instances | 4-10 bypass instances | ≤3 bypass instances |

#### Composite Verdict

Three tiers, worst wins:

1. **Phase 1 failed** (any brand artifact missing) → overall **IDENTITY**
2. **Phase 1 passed, any Phase 2 category FOUNDATION** → overall **FOUNDATION**
3. **Phase 1 passed, no FOUNDATION, some WARNING** → overall **READY** (with notes)
4. **Phase 1 passed, all PASS** → overall **READY** (clean)

#### Health Report Format

Write to `docs/health/{project}-health-{YYYY-MM-DD}.md`:

```markdown
---
project: {project}
date: {YYYY-MM-DD}
verdict: {IDENTITY|FOUNDATION|READY}
brand: {ESTABLISHED|IDENTITY}
---

# Design Health Report: {Project Name}

## Phase 1: Brand Identity

| Artifact | Status | Path |
|----------|--------|------|
| Inspiration Study | {✅ Found / ❌ Missing} | {path or "—"} |
| Vision Board | {✅ Found / ❌ Missing} | {path or "—"} |
| Brand Kit | {✅ Found / ❌ Missing} | {path or "—"} |

**Brand Verdict: {ESTABLISHED|IDENTITY}**

{If IDENTITY: explain what each missing artifact provides and why design work
can't meaningfully proceed without it. Be specific — "Without an inspiration
study, design choices have no grounding in real-world references. Without a
vision board, there's no shared understanding of what {project} should feel
like. Without a brand kit, tokens are arbitrary values, not expressions of
identity."}

{If IDENTITY: stop here. Phase 2 is not run.}

## Phase 2: Token Adoption

{Only present if brand is ESTABLISHED}

| Category | Token Count | Bypass Count | Adoption | Verdict |
|----------|-----------|-------------|----------|---------|
| Typography | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |
| Color | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |
| Spacing | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |
| Components | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |
| Radius | {N} | {N} | {N}% | {FOUNDATION|WARNING|PASS} |

**Token Verdict: {FOUNDATION|READY}**

## Worst Offenders

{For each FOUNDATION or WARNING category, list top 5 files by bypass count}

## Remediation

{If IDENTITY:}
**Required: Brand Identity Process.**
{project} needs a visual identity before design system work is meaningful.
Scope: inspiration study → vision board → logo/icon → palette validation → brand kit.
See epics/ready/{project}-brand-identity.md if one exists.

{If FOUNDATION:}
**Recommended: Design Rally** (see docs/playbooks/design-rally-process.md)
{Per-category remediation prescriptions with estimated effort}

{If READY:}
Project is healthy. Proceed with design work.
```

### Step 5: Present

Display the health report summary. Then apply the skill-specific behavior:

#### Behavior per Invoking Skill

| Skill | On IDENTITY | On FOUNDATION | On READY |
|-------|------------|--------------|----------|
| **design-forge** | **HALT.** Do not proceed. Present report. The project has no visual identity — designing screens is premature. Recommend brand identity process. | **HALT.** Do not proceed to Research Gate. Present report, recommend Design Rally. | Proceed normally. |
| **wireframe** | **HALT.** Even wireframes need brand grounding — component choices, visual weight, and tone depend on knowing what the project aspires to be. | **WARN.** Note systemic issues but proceed — wireframes are planning artifacts, not code. | Proceed normally. |
| **design-review** | **HALT.** A review can't evaluate whether design serves the brand if no brand exists. Present report. | **CONTEXTUALIZE.** Include health warning in review header. Focus review on screen-specific issues, not project-wide drift. | Proceed normally. |
| **direct invocation** | Present the full report. No halt behavior — Joel asked for the data. | Present the full report. No halt behavior — Joel asked for the data. | Present the report. |

**Key difference from FOUNDATION:** IDENTITY halts *everything*, including wireframes. You can wireframe without consistent tokens (that's just planning), but you can't wireframe without knowing what the project wants to be — you'd be making component and hierarchy choices with no brand grounding.

#### Override Protocol

If Joel explicitly says "I know, proceed anyway" or similar:

1. **For IDENTITY:** Push back firmly: "There's no brand identity for {project}. No inspiration study, no vision board, no brand kit. Every design choice will be arbitrary — we'll produce work that looks 'fine' but doesn't feel like anything. The brand identity process takes 3-4 sessions and gives everything that follows a foundation. I'd strongly recommend doing that first."
2. **For FOUNDATION:** Push back once: "The health report shows {worst category} at {N}% adoption. Designing new screens on this foundation means they'll inherit the inconsistency. A Design Rally would take ~{estimate} and fix the root cause."
3. If Joel confirms again after pushback, defer. The gate is informational, not a hard block against Joel's judgment.
4. Note the override in the session — do not re-trigger the gate for the same project in the same session.

---

## Gate Hierarchy (design-forge)

```
Request arrives
  → [1] DESIGN HEALTH GATE
      Phase 1: Brand Identity Check
        → IDENTITY? HALT. Brand process required.
      Phase 2: Token Adoption Scan
        → FOUNDATION? HALT. Design Rally required.
        → READY? Continue.
  → [2] RESEARCH GATE (pattern-level, Step 0)
  → [3] SCREEN STORY GATE (screen-level, Step 1)
  → [4] Design work proceeds
```

The health gate runs first. If it halts at either phase, downstream gates never fire.

---

## Anti-Patterns

- **Don't skip Phase 1.** Token adoption is meaningless without brand identity. A project with 100% token adoption and no brand kit is just consistently arbitrary.
- **Don't scan Preview code.** Exclude `Preview` providers from bypass counts — they legitimately use raw values.
- **Don't count DesignSystem package internals.** Only scan feature code, not the design system implementation itself.
- **Don't re-scan if today's cache is valid.** The report changes when code changes, but checking once per day is sufficient for pre-design gating.
- **Don't block wireframes for FOUNDATION.** Wireframes are planning artifacts — warning is appropriate, halting is not. But DO block wireframes for IDENTITY — even planning needs brand grounding.
- **Don't hardcode thresholds for projects you haven't scanned.** BeatSmart tokens are TBD — report "unable to scan" rather than guessing.
- **Don't treat the brand check as a checkbox exercise.** The artifacts need to be substantive. An empty `wks-brand-kit.md` with just a title doesn't count. If the file exists but lacks substance (no color rationale, no inspiration references, no tone guidance), flag it as incomplete and treat as IDENTITY.
