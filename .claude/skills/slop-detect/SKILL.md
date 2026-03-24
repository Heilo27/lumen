---
name: slop-detect
description: Empirically detect Lumen's design defaults by generating many samples for a domain, analyzing repeated patterns, and updating docs/slop-profile.md with counted findings. Run occasionally to audit Lumen's biases and keep the slop profile current.
user-invocable: true
---

# Slop Detect

Measure Lumen's design defaults before guessing at them. Generates N samples for a domain, identifies what repeats compulsively, and appends concrete findings to `docs/slop-profile.md`.

**Philosophy:** Purely subtractive. This skill finds patterns to stop using — it does not prescribe a replacement style. The goal is to remove defaults that keep repeating and force fresher choices.

---

## When to Activate

Run slop-detect when:
- It's been > 30 days since the last run for a domain
- Joel notices Lumen's output feels repetitive or generic
- A new domain is being designed for the first time (establish a baseline)
- After a Design Rally — verify the defaults have actually shifted

Don't run for:
- Domains with < 10 total designed screens (not enough signal)
- One-off explorations (slop-detect needs volume)

---

## Domains to Run

Priority domains for HeiloProjects:

| Domain | Sample Count | Recommended Frequency |
|--------|-------------|----------------------|
| SwiftUI game scoreboard / stat display screens | 20 | Quarterly |
| SwiftUI onboarding flows for family apps | 15 | Quarterly |
| SwiftUI settings / profile screens | 15 | Quarterly |
| SwiftUI empty states and error screens | 15 | Semi-annually |
| SwiftUI card components and list rows | 20 | Semi-annually |

---

## Protocol

### Step 1: Define the Domain

Clarify the domain before generating. A good domain:
- Is specific enough to yield coherent patterns (not "iOS screens")
- Is broad enough to get 10+ genuinely varied samples ("SwiftUI game scoreboard screens that show player names, scores, and round history")
- Matches real work done in design-forge sessions

Write a 1-2 sentence domain description that will anchor all prompt generation.

### Step 2: Generate Prompt Set

Ask Claude to generate N diverse prompts for the domain. The prompt set must vary across:
- Specific use case (scoreboard vs. stat history vs. leaderboard vs. round summary)
- Data complexity (2 players vs. 8 players, 1 stat vs. 5 stats)
- Visual weight (glanceable vs. data-dense)
- Interaction model (static display vs. interactive with actions)
- Emotional context (mid-game vs. post-game vs. historical)

Generate prompts as a JSON array. Save to `/tmp/slop-detect/prompts.json`.

**Meta-prompt for prompt generation:**
```
Generate {N} diverse design prompts for Lumen (a SwiftUI design specialist) to use when designing {domain}. Each prompt should specify a distinct use case, data set, and context. Return a JSON array of strings — each element is a complete prompt that could be handed directly to a designer. Vary the prompts significantly across sub-topic, specificity, number of players/items, emotional context, and interaction model. No two prompts should feel like variations of the same scenario.
```

### Step 3: Generate Samples

For each prompt, generate a design output. The output format depends on what's being measured:

#### Option A: HTML Approximations (Recommended for layout/visual analysis)

Generate self-contained HTML files that approximate the SwiftUI layout. This enables visual pattern analysis across many samples without building each one.

**Prompt wrapper:**
```
You are Lumen, a SwiftUI design specialist for HeiloProjects apps. Design the following screen as a self-contained HTML approximation of how it would look in SwiftUI. Use only inline CSS and HTML — no external dependencies. Approximate WKS design tokens: rounded typography, generous spacing, warm color palette. Aim for 200-400 lines. The HTML should visually represent the screen layout and content hierarchy.

Prompt: {prompt}
```

Save each to `/tmp/slop-detect/samples/sample_{NNNN}.html`.

#### Option B: SwiftUI Descriptions (Recommended for code pattern analysis)

Generate structured descriptions of the SwiftUI layout — component choices, token usage, hierarchy decisions — without writing full code.

**Prompt wrapper:**
```
You are Lumen, a SwiftUI design specialist for HeiloProjects apps. Describe the design for the following screen. Include: (1) overall layout structure, (2) specific SwiftUI components and containers used, (3) visual hierarchy decisions, (4) color and spacing choices, (5) any animations or transitions. Be concrete — name specific components, not categories.

Prompt: {prompt}
```

Save each to `/tmp/slop-detect/samples/sample_{NNNN}.md`.

**Run all prompts:** Execute sequentially or with limited concurrency (max 3 parallel). Save each output. Skip if the file already exists (resumable).

### Step 4: Screenshot Samples (HTML mode only)

If using HTML approximations, render screenshots using Playwright:

```bash
# Install if needed
pip install playwright && playwright install chromium

# Screenshot each sample
for f in /tmp/slop-detect/samples/*.html; do
  name=$(basename "$f" .html)
  python3 -c "
import asyncio
from playwright.async_api import async_playwright

async def screenshot(path, output):
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={'width': 390, 'height': 844})
        await page.goto(f'file://{path}')
        await page.wait_for_timeout(1000)
        await page.screenshot(path=output, full_page=True)
        await browser.close()

asyncio.run(screenshot('$f', '/tmp/slop-detect/screenshots/${name}.png'))
"
done
```

### Step 5: Analyze for Patterns

This is the core step. Dispatch an analysis pass with full filesystem access to all samples.

**Analysis prompt:**

```
You have access to {N} design samples for the domain: "{domain}".

Read all files in /tmp/slop-detect/samples/. For HTML mode, also look at the screenshots in /tmp/slop-detect/screenshots/.

Your job: identify patterns that repeat across samples. Be specific and counted. Do not describe general design principles — find the actual repeated choices.

For each pattern found:
1. Quote or describe the EXACT pattern (specific component, specific CSS property, specific layout choice)
2. Count how many samples use it (e.g., "17/20 samples")
3. Categorize it: Layout | Visual | Component | Copy | Typography | Color

A pattern worth flagging appears in at least 40% of samples. Patterns in 70%+ of samples are strong defaults — flag these prominently.

Report format:

## Strong Defaults (70%+)
- [N/N samples] Exact description of pattern

## Notable Defaults (40-69%)
- [N/N samples] Exact description of pattern

## Weak Defaults (20-39%) — for reference only
- [N/N samples] Exact description of pattern

Be ruthless. If every sample uses the same layout structure, that's a default. If every sample uses the same color for the score display, that's a default. Don't soften findings.
```

Write analysis to `/tmp/slop-detect/analysis.md`.

### Step 6: Generate Slop Entries

From the analysis, extract entries for the slop profile. Apply these rules:
- Strong defaults (70%+) → add immediately
- Notable defaults (40-69%) → add with count annotation
- Weak defaults (20-39%) → do not add (not a reliable pattern yet)
- Prescriptive alternatives → do not include (slop-detect is subtractive only)

**Format each entry:**
```
- [N/N samples] Description of the pattern to avoid
```

### Step 7: Update docs/slop-profile.md

1. **Find the relevant domain section** in `docs/slop-profile.md`. If no section exists for this domain, create one following the existing format.

2. **Append new entries** under the appropriate category (Layout, Visual, Component, Copy). If an entry already exists and the new run confirms it, update the count annotation.

3. **Add a row to the Run History table:**

```
| {YYYY-MM-DD} | {domain} | {N} | {2-3 key findings} | {section name} |
```

4. **Write findings to `/tmp/slop-detect/analysis.md`** — keep this as the detailed record. The profile entry is the distilled, actionable version.

### Step 8: Before/After Verification

Generate one sample without the slop profile (baseline) and one with the updated profile injected as constraints. Compare.

**Baseline prompt:**
```
{original prompt from samples}
```

**Constrained prompt:**
```
{slop-profile entries for this domain, formatted as a constraint list}

Now design: {same prompt}
```

For HTML mode: screenshot both and review visually.
For description mode: compare the two descriptions for divergence.

Document the comparison in `/tmp/slop-detect/before-after.md`. Note: divergence = the profile is working. Similarity = the constraints aren't strong enough, or the pattern is too deeply embedded.

### Step 9: Present Findings

Report to Joel:

```
## Slop Detect: {domain}

**Samples:** {N}
**Run date:** {YYYY-MM-DD}

### Strong Defaults Found
{list from Step 6}

### Notable Defaults Found
{list from Step 6}

### Before/After
{summary of whether the constrained sample diverged meaningfully}

### Profile Updated
docs/slop-profile.md — {section} section updated with {N} new entries.
```

---

## Anti-Patterns

- **Don't run with < 10 samples.** Patterns need volume to be signal rather than noise.
- **Don't include prescriptive alternatives.** Slop-detect tells you what to stop doing. It does not prescribe a replacement style — that would just create new defaults.
- **Don't add weak defaults (< 40%) to the profile.** They're not reliable enough to be actionable constraints.
- **Don't generate samples that are too similar.** The prompt set must genuinely vary — otherwise you're measuring prompt-level defaults, not design defaults.
- **Don't skip the before/after.** Without it, you can't verify the profile has any effect.
- **Don't let the profile grow unbounded.** If a section exceeds ~15 entries, consolidate similar items. The profile should be scannable in 2 minutes.

---

## Output Artifacts

- `/tmp/slop-detect/prompts.json` — generated prompt set
- `/tmp/slop-detect/samples/` — all generated samples
- `/tmp/slop-detect/screenshots/` — screenshots (HTML mode only)
- `/tmp/slop-detect/analysis.md` — detailed pattern analysis
- `/tmp/slop-detect/before-after.md` — constrained vs. unconstrained comparison
- `docs/slop-profile.md` — updated with new entries (the persistent output)
