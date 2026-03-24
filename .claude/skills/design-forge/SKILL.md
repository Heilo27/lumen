---
name: design-forge
description: Closed-loop agentic design for HeiloProjects SwiftUI projects. Takes a design brief,
  generates SwiftUI grounded in the project's design system, builds to simulator, evaluates
  with hybrid checks (numeric + vision + compliance), and iterates up to 3 rounds. Supports
  variant mode (2-3 structural options for comparison). Produces verified, design-system-consistent
  screens from intent specifications.
user-invocable: true
hooks:
  SessionStart:
    - hooks:
        - type: prompt
          prompt: |
            DESIGN HEALTH GATE: Before designing, check project readiness.
            Run the design-health skill for the target project. Check
            docs/health/ for a cached report from today. If none exists,
            run both phases (brand identity check + token adoption scan).
            If verdict is IDENTITY, halt — the project has no visual
            identity and design work is premature. If verdict is
            FOUNDATION, halt — tokens have drifted and need a Design
            Rally. Only proceed to Research Gate on READY verdict.
          once: true
        - type: prompt
          prompt: |
            RESEARCH GATE: Before generating any design, complete Step 0 (Research)
            from the design-forge protocol. Check docs/research/ for existing notes
            on this pattern. If none exist, search sosumi for the relevant HIG pattern
            and write findings to docs/research/. Do not proceed to briefing until
            research is captured. See docs/playbooks/design-research.md for the
            protocol and HIG quick-reference index.
          once: true
        - type: prompt
          prompt: |
            SLOP GATE: Before generating any screen, read docs/slop-profile.md.
            Identify which entries apply to the screen type being designed.
            If your first instinct for layout structure, visual treatment, or
            component choice matches any entry in the profile, stop and choose
            a different approach before writing any code. Do not proceed to
            generation until you have checked your planned design against the
            profile and confirmed it avoids the listed defaults.
          once: true
        - type: prompt
          prompt: |
            CONSISTENCY GATE: Before writing any SwiftUI, run this checklist in order.

            STEP 1 — Find the project's component ledger.
            Check docs/projects/ for a file named {project}-component-ledger.md.
            If it exists, read it. If it does not exist, create one from the template
            at docs/projects/component-ledger-template.md, then read it.

            STEP 2 — Read the token source files.
            Find the project's actual token source (SBColors.swift, WKSPalette.swift,
            DesignTokens.swift, etc.) and note the exact token names for: primary color,
            background, surface, text, spacing scale, radius scale, typography scale.
            Do not rely on the ledger for token values — always read source.

            STEP 3 — Map the screen to existing components.
            For each UI element you plan to place on the screen, check whether the
            component library already has it. Buttons, cards, list rows, badges,
            empty states, inputs, dividers — if it exists, you MUST use it.

            STEP 4 — Handle net-new components.
            If a UI element you need does not exist in the library, DO NOT create a
            one-off in the feature view. Instead:
            a. Design the component to be reusable and token-based
            b. Create it in the project's component library directory
            c. Create its +Stories.swift file with Storyable conformance
            d. Register it (for StoryBook: add to registerAllComponents() in ComponentKit.swift)
            e. Update the component manifest (COMPONENTS.md or equivalent)
            f. Add it to the project's component ledger (docs/projects/{project}-component-ledger.md)
            THEN reference it from the feature view.

            STEP 5 — Write a Consistency Plan before generating.
            One paragraph stating:
            - Which existing components you will use and where
            - Which exact token names you will use for each visual decision
            - Any net-new components being created (with planned file paths)

            Do not write any feature SwiftUI until the Consistency Plan is complete.
          once: true
---

# Design Forge

Generate verified SwiftUI screens from structured design intent. Single design: brief → generate → build → capture → evaluate → iterate → present. Variant mode: brief → generate 2-3 options → compare → pick → iterate the winner.

## When to Activate

Use this skill when:
- Designing a new screen or view for a HeiloProjects project
- Prototyping a UI concept with real design system tokens
- Generating a screen from a description ("build me a player stats dashboard")
- Exploring layout options for a feature (use variant mode for 2-3 directions)

Do NOT use for:
- Fixing bugs in existing views (just edit directly)
- Minor tweaks to existing screens (use design-review to evaluate, then edit)
- Non-UI work

## Prerequisites

### Simulator

```bash
BEST_SIM=~/Development/design-specialist/scripts/best-sim
SIM=$($BEST_SIM)
xcrun simctl boot "$SIM" 2>/dev/null
open -a Simulator
```

### Project Config

Read the target project's `.claude/verification.md` for:
- Workspace path, bundle ID, scheme
- Design token file locations
- Component inventory
- Key screens (for integration points)

### Design Tokens

Before generating, read the project's actual token source files:

| Project | Token File | Components |
|---------|-----------|------------|
| WKS | `packages/DesignSystem/Sources/DesignSystem/Theme/WKSTheme.swift` | `packages/DesignSystem/Sources/DesignSystem/Components/` |
| HTW | Check `.claude/verification.md` for paths | Check `.claude/verification.md` |

The generator MUST use real token names from these files. Never invent token values.

---

## The Protocol

### Step 0: Research

Before designing, research the pattern. Two tiers — Light is the default; Deep when the situation demands it.

#### Light Research (Default — Every Forge)

1. **Read the project design system** — tokens, components, existing patterns from `docs/projects/`
2. **Check existing research** — search `docs/research/` for notes on this pattern. If a relevant note exists and is < 30 days old, reuse it and skip to step 5.
3. **Search sosumi** for the primary UI pattern — use the HIG Quick-Reference Index in `docs/playbooks/design-research.md` for the right query or fetch path
4. **Write a research note** — 5-bullet summary to `docs/research/{YYYY-MM-DD}-{pattern}.md` (see format in `docs/playbooks/design-research.md`)
5. **Feed forward** — reference the research note in the design brief's Layout section. Cite specific Apple patterns that inform layout decisions.

#### Deep Research (When Needed)

Trigger deep research when:
- The pattern is unfamiliar (you haven't designed this type of screen before)
- The brief explicitly requests exploration or alternatives
- Joel asks "how do others handle this?" or "what does Apple do here?"

Deep research adds:
1. **Fetch the full HIG page** via `fetchAppleDocumentation` (not just search results)
2. **Search adjacent patterns** — related HIG pages that inform the design
3. **Study 2-3 exemplar apps** — use `docs/playbooks/exemplar-study-template.md`. Pick apps from its "Which Apps to Study" table.
4. **Synthesize a pattern brief** — write extended research note to `docs/research/`

See `docs/playbooks/design-research.md` for the complete protocol, sosumi usage guide, and capture formats.

---

### Step 1: Brief

If the user provides a design brief file, read and validate it against `references/brief-schema.md`. **Verify the brief includes a `## Screen Story` section with all Five Questions answered.** If the Screen Story reveals multiple primary actions or unclear purpose, stop and discuss with Joel before generating.

If the user describes what they want in natural language, create a brief — starting with the Screen Story:

```yaml
---
project: wks                    # wks | htw | beatsmart
screen: <kebab-case-name>
purpose: <one-line description>
theme: <default theme>          # e.g., berryApricot, mintMango, oceanCitrus
navigation: <context>           # pushed | presented | sheet | tab | root
---
```

Then add Markdown sections: Layout, Design Tokens, Constraints, Accessibility. See `references/brief-schema.md` for the full format.

Save the brief to `docs/designs/<screen-name>-brief.md` for reference.

### Step 2: Resolve Tokens

Read the project's component library index and design token files:

| Project | Component Index | Token File |
|---------|----------------|-----------|
| WKS | `references/component-library-wks.md` | `packages/DesignSystem/Sources/DesignSystem/Theme/WKSTheme.swift` |
| HTW | Check `.claude/verification.md` | Check `.claude/verification.md` |

The component index lists every reusable component, modifier, button style, animation, and layout token with their parameters and when to use them.

Build a mental model of:
- **Components**: what exists and when to use it (prefer existing over custom)
- **Colors**: palette names, light/dark values, accent vs warm accent
- **Typography**: font scale (display → caption), all use `.rounded` design in WKS
- **Spacing**: token values (xSmall through xLarge)
- **Radius**: corner radius tokens
- **Modifiers**: .wksCard(), .wksGlassCard(), .minimumTouchTarget()
- **Button styles**: WKSPrimaryButtonStyle, WKSSecondaryButtonStyle
- **Animations**: .scoreChangeEffect(), .celebrationOverlay(), etc.

**The generator must prefer existing components over custom implementations.** If the brief describes something that matches an existing component, use it.

### Step 2b: Variant Mode (Optional)

**When to use:** The brief includes a `## Variants` section, or the user asks for "options", "variants", or "a few directions." Skip this step for single-design forges.

Variant mode generates 2-3 structurally different layout options from one brief, presents them side-by-side, and then runs the full forge loop on the user's pick.

#### 2b-i: Plan the Variants

Before generating, define what makes each variant distinct. Variants should differ in **structure**, not cosmetics:

| Axis of Variation | Good Example | Bad Example |
|-------------------|-------------|-------------|
| Layout structure | Cards vs. list rows vs. grid | Same layout, different padding |
| Visual hierarchy | Score-prominent vs. player-prominent | Same hierarchy, different font |
| Component choice | Glass cards vs. solid cards, chips vs. rows | Same components, different radius |
| Information density | Compact stats vs. spacious hero | Same density, different spacing |
| Interaction model | Inline editing vs. modal sheets | Same model, different button placement |

Write a 1-2 sentence description of each variant's approach before generating. This prevents drift toward sameness.

```
Variant A: "Compact scoreboard" — Dense rows with inline stats, minimal chrome, data-forward
Variant B: "Card gallery" — Each player in a distinct card with hero score, more visual weight
Variant C: "Split focus" — Scoreboard left, stats/actions right, dashboard-style
```

#### 2b-ii: Generate Variants

Generate each variant as a separate file:

```
<project>/apps/Sources/Features/<Feature>/<ViewName>VariantA.swift
<project>/apps/Sources/Features/<Feature>/<ViewName>VariantB.swift
<project>/apps/Sources/Features/<Feature>/<ViewName>VariantC.swift
```

Each variant must:
- Follow all the same rules as Step 3 (tokens, accessibility, etc.)
- Compile independently
- Use the same ViewModel/data contract
- Have a `#Preview` block

**Keep variants focused.** Each is a single-pass generation — no iteration yet. The goal is direction comparison, not polish.

#### 2b-iii: Build & Capture All Variants

Integrate each variant with a separate button on the default tab:

```swift
Button("Variant A") { showVariantA = true }
    .accessibilityIdentifier("forgeVariantA")
Button("Variant B") { showVariantB = true }
    .accessibilityIdentifier("forgeVariantB")
Button("Variant C") { showVariantC = true }
    .accessibilityIdentifier("forgeVariantC")
```

Build once (all files compile together), then capture each:

```bash
# Capture Variant A
axe tap --udid "$SIM" --id "forgeVariantA"
sleep 1
axe screenshot --udid "$SIM" --output /tmp/forge-vA.png
# Dismiss and return to integration screen
axe tap --udid "$SIM" --id "done" || axe swipe --udid "$SIM" --direction down
sleep 1

# Repeat for B, C...
```

#### 2b-iv: Present the Comparison

Show all variants to the user using this format:

```
## Design Forge: <screen-name> — Variant Comparison

### Variant A: <short name>
<1-2 sentence description of the approach>
Screenshot: /tmp/forge-vA.png

### Variant B: <short name>
<1-2 sentence description of the approach>
Screenshot: /tmp/forge-vB.png

### Variant C: <short name>
<1-2 sentence description of the approach>
Screenshot: /tmp/forge-vC.png
```

Show each screenshot inline using the Read tool. Then ask the user to pick a direction (or combine elements from multiple variants).

#### 2b-v: Proceed with Selected Variant

After the user picks:

1. **Rename the chosen variant** to the final name (e.g., `<ViewName>Forged.swift`)
2. **Delete the unchosen variants** — they've served their purpose
3. **Remove the extra integration buttons** (keep only one `forgePreview` button for the chosen variant)
4. **Proceed to Step 3** with the chosen variant as the starting point — the full forge loop (evaluate → iterate → present) runs on this file

If the user wants to combine elements from multiple variants, merge them into a single file first, then proceed to Step 3.

### Step 3: Generate

Produce a complete SwiftUI View file. Follow these rules:

1. **Import only what's needed**: `import DesignSystem` + `import SwiftUI` (add others only if required)
2. **Use `@Environment(\.wksTheme)`** to access the palette (not hardcoded colors)
3. **Use design tokens by name**: `WKSSpacing.large`, `WKSFont.headline()`, `WKSRadius.large`
4. **Use `.monospacedDigit()`** for all numeric displays
5. **Use `@ScaledMetric`** for custom dimensions that should scale with Dynamic Type
6. **Apply `.accessibilityElement(children: .combine)`** on grouped content
7. **Add `.accessibilityIdentifier()`** to key elements for testing
8. **Add `.accessibilityLabel()`** with full context (not just the visible text)
9. **Include a `#Preview` block** at the bottom
10. **Use mock data for Phase 0 / prototyping** — keep data inline, no SwiftData dependencies unless integrating into the real app

Place the file at: `<project>/apps/Sources/Features/<FeatureName>/<ViewName>.swift`

(File-system-synchronized groups in Xcode 16+ means new files are auto-discovered.)

### Step 4: Integrate

Add a temporary debug entry point so the view is reachable in the running app.

**Choosing the integration point:**
- Use whichever tab is **currently visible on launch** — usually the first/default tab (e.g., Play tab in WKS)
- **Do NOT rely on navigating between tabs.** iOS 26's `.tabViewStyle(.sidebarAdaptable)` does not expose tab items in AXe's accessibility tree, so tab switching via automation is unreliable.
- Place the button **inline in ScrollView content**, not in a toolbar. Toolbar items may be hidden or relocated by sidebarAdaptable styling.

```swift
// In the default tab's view (e.g., PlayTabView):

// 1. State variable
@State private var showForgePreview = false

// 2. Sheet presentation (on the main container)
.sheet(isPresented: $showForgePreview) {
    NavigationStack {
        GeneratedView()
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Done") { showForgePreview = false }
                }
            }
    }
}

// 3. Inline button in the ScrollView content (NOT in a toolbar)
Button("Forge Preview") {
    showForgePreview = true
}
.accessibilityIdentifier("forgePreview")
```

The button needs an `accessibilityIdentifier` so AXe can find and tap it reliably.

### Step 5: Build

**Always use an explicit DerivedData path.** Xcode creates many DerivedData directories over time; without pinning, you risk installing a stale build.

```bash
SIM=$($BEST_SIM)
DD=/tmp/forge-dd

xcodebuild build \
  -workspace <WORKSPACE> \
  -scheme <SCHEME> \
  -destination "platform=iOS Simulator,id=$SIM" \
  -derivedDataPath "$DD" \
  2>&1 | tail -5

# Verify the build succeeded (last line check)
# Look for "** BUILD SUCCEEDED **" — if missing, fix errors before continuing

# Install and launch
xcrun simctl install "$SIM" "$DD/Build/Products/Debug-iphonesimulator/<APP_NAME>.app"
xcrun simctl terminate "$SIM" <BUNDLE_ID> 2>/dev/null
xcrun simctl launch "$SIM" <BUNDLE_ID>
```

Get workspace, scheme, and bundle ID from the project's `.claude/verification.md`.

**Do NOT use `-quiet`** — it suppresses error output and can make failed builds appear successful.

If the build fails, fix compile errors and rebuild. Do NOT count build failures as iteration rounds.

### Step 6: Capture

Navigate to the generated screen using AXe, then capture.

**Navigation strategy:**
- The integration button should be on the default/visible tab (from Step 4)
- **Do NOT try to tap tab bar items** — iOS 26 sidebarAdaptable tabs are not exposed in AXe
- Use `--id "forgePreview"` to tap the integration button by accessibility identifier
- If a sheet or modal is blocking, dismiss it with `axe swipe --udid "$SIM" --direction down`

```bash
# Wait for app to stabilize after launch
sleep 3

# Tap the forge preview button by accessibility identifier
axe tap --udid "$SIM" --id "forgePreview"
sleep 1

# Capture screenshot
axe screenshot --udid "$SIM" --output /tmp/forge-r<N>.png

# Capture accessibility tree
axe describe-ui --udid "$SIM" > /tmp/forge-r<N>-ax.json
```

**Read the screenshot** with the Read tool to evaluate visually.

### Step 7: Evaluate

Run all three evaluation signals:

#### Signal 1: Numeric Checks

Parse the accessibility tree for concrete measurements:

```bash
python3 -c "
import json
with open('/tmp/forge-r<N>-ax.json') as f:
    data = json.load(f)

def walk(elements):
    for e in elements:
        label = e.get('AXLabel', '') or ''
        role = e.get('role', '')
        frame = e.get('frame', {})
        w = frame.get('width', 0)
        h = frame.get('height', 0)
        if role in ('AXButton', 'AXLink') and (w < 44 or h < 44):
            print(f'SMALL TARGET: {repr(label)} {round(w)}x{round(h)}')
        if label:
            print(f'{role}: {repr(label)} {round(w)}x{round(h)}')
        walk(e.get('children', []))
walk(data if isinstance(data, list) else [data])
"
```

**Check:**
- [ ] All brief-specified elements present in the tree
- [ ] All interactive elements ≥ 44pt in both dimensions
- [ ] Accessibility labels are contextual (not just visible text)
- [ ] Elements have accessibility identifiers

#### Signal 2: Color Contrast

```bash
COLOR_TOOL=~/Development/design-specialist/.claude/skills/color-theory/color-tool.ts

# Extract dominant colors
bun $COLOR_TOOL extract /tmp/forge-r<N>.png 8

# Check specific text/background pairs
bun $COLOR_TOOL contrast "<text-hex>" "<bg-hex>"
```

**Check:**
- [ ] Primary text on card surface: ≥ 4.5:1 (AA)
- [ ] Accent text on card surface: ≥ 3:1 (AA large)
- [ ] Secondary/caption text on surface: ≥ 3:1 (AA large)

#### Signal 3: Visual + Brief Compliance

Read the screenshot and evaluate against the design-review rubric (from the design-review skill):

| Dimension | What to Check |
|-----------|---------------|
| Layout & Spacing | Alignment, visual rhythm, breathing room |
| Typography | Hierarchy visible, rounded design, monospacedDigit |
| Color | Palette consistency, accent usage, no hardcoded colors |
| Composition | Visual balance, scroll affordance, section clarity |
| Platform | Standard iOS navigation, safe areas |
| Accessibility | Labels, touch targets, Dynamic Type |

Then check brief compliance:
- [ ] Every section specified in the brief is present
- [ ] Layout matches described structure
- [ ] Correct design tokens are visibly in use
- [ ] Constraints (scrollable, navigation style, empty state) are met

#### Compile the Evaluation

Produce a structured report:

```
## Round <N> Evaluation

| Dimension | Rating | Notes |
|-----------|--------|-------|
| Layout & Spacing | Pass/Minor/Major | ... |
| Typography | Pass/Minor/Major | ... |
| Color | Pass/Minor/Major | ... |
| Composition | Pass/Minor/Major | ... |
| Platform | Pass/Minor/Major | ... |
| Accessibility | Pass/Minor/Major | ... |
| Brief Compliance | X/Y requirements met | ... |

### Issues
1. **[Major/Minor]** <what's wrong> — <where> — <how to fix>
```

For each issue rated Major or Minor, include an **actionable fix instruction**: what code to change and where.

### Step 8: Decide

```
IF no Major issues AND ≤ 1 Minor issue:
  → PASS. Go to Step 9 (Present).

IF iteration round < 3 AND issues are not plateaued:
  → Apply fixes from evaluation. Go back to Step 3 (Generate).

IF iteration round = 3 OR same issues persist across 2 rounds:
  → STOP. Go to Step 9 (Present) with remaining issues noted.
```

**Plateau detection:** If the same issues appear in consecutive rounds (same dimension, same type), stop iterating. The model can't fix them autonomously — flag them for the user.

### Step 9: Present

Produce a structured gallery that gives Joel everything he needs to evaluate the result in one glance.

#### 9a: Capture Dark Mode

Always capture dark mode for the final round, even if the brief doesn't explicitly require it:

```bash
xcrun simctl ui "$SIM" appearance dark
sleep 2
axe screenshot --udid "$SIM" --output /tmp/forge-r<N>-dark.png
xcrun simctl ui "$SIM" appearance light
```

#### 9b: Build the Gallery

Present the gallery using this format:

```
## Design Forge: <screen-name>

**Brief:** <purpose from frontmatter>
**Rounds:** <N> | **Verdict:** PASS / FAIL (with remaining issues)

### Screenshots

Light: /tmp/forge-r<N>.png
Dark:  /tmp/forge-r<N>-dark.png
```

Then show both screenshots to Joel using the Read tool (which renders images inline).

#### 9c: Round History (if multiple rounds)

If the forge took more than one round, show the progression:

```
### Round History

| Dimension        | R1     | R2     | R3     |
|------------------|--------|--------|--------|
| Layout & Spacing | Minor  | Pass   | —      |
| Typography       | Pass   | Pass   | —      |
| Color            | Pass   | Pass   | —      |
| Composition      | Major  | Minor  | —      |
| Platform         | Pass   | Pass   | —      |
| Accessibility    | Minor  | Pass   | —      |

Key improvements: <what changed between rounds>
```

For single-round passes, skip this table — just show the final evaluation.

#### 9d: Final Evaluation

Always include the final round's evaluation table:

```
### Evaluation

| Dimension        | Rating | Notes |
|------------------|--------|-------|
| Layout & Spacing | Pass   | ...   |
| Typography       | Pass   | ...   |
| Color            | Pass   | ...   |
| Composition      | Pass   | ...   |
| Platform         | Pass   | ...   |
| Accessibility    | Pass   | ...   |

**Brief Compliance:** X/Y requirements met
```

#### 9e: Brief Compliance Checklist

Walk through each requirement from the brief and check it off:

```
### Brief Compliance

- [x] Compact game info banner with glass card style
- [x] Players section header with trailing count badge
- [x] Player cards within single .wksCard() container
- [ ] Bottom-pinned start button (scrolls with content instead)
...
```

This makes it concrete — Joel sees exactly which brief requirements were met and which weren't.

#### 9f: Deliverable Summary

```
### Deliverable

- **File:** <full path to generated view>
- **Lines:** <line count>
- **Tokens used:** <key design system tokens referenced>
- **Remaining issues:** <count and severity, or "None">
- **Notes:** <any pre-existing bugs discovered, design system issues, etc.>
```

#### 9g: Archive

Persist the forge results beyond `/tmp/` so they survive across sessions:

```bash
ARCHIVE=~/Development/design-specialist/docs/designs/<screen-name>
mkdir -p "$ARCHIVE"
cp /tmp/forge-r<N>.png "$ARCHIVE/light.png"
cp /tmp/forge-r<N>-dark.png "$ARCHIVE/dark.png"
```

Write `$ARCHIVE/forge-result.md`:

```markdown
---
date: <YYYY-MM-DD>
project: <project>
screen: <screen-name>
rounds: <N>
verdict: PASS | FAIL
---

## Evaluation

| Dimension | Rating | Notes |
|-----------|--------|-------|
| ... | ... | ... |

## Brief Compliance

- [x] Requirement 1
- [ ] Requirement 2 (noted issue)

## Deliverable

- **File:** <path to generated view>
- **Screenshots:** light.png, dark.png
```

### Step 10: Cleanup

After presenting the gallery:

1. **Revert the debug integration point** — remove the forge preview button, state variable, and sheet from the existing view
2. **Keep the generated view file** — it's the deliverable
3. **Verify the project builds clean** after reverting the integration code
4. **Verify clean git state** — `git diff` should show no changes to existing files (only the new generated file as untracked)
5. **Shut down the simulator** if it was booted for this session:
   ```bash
   xcrun simctl shutdown "$SIM"
   ```
6. **Screenshots archived** at `docs/designs/<screen-name>/` — `/tmp/` copies can be cleaned up

---

## Design Brief Format

See `references/brief-schema.md` for the complete schema with examples.

Quick reference — a brief has YAML frontmatter + Markdown sections:

```yaml
---
project: wks
screen: player-stats
purpose: Show a player's game history and statistics
theme: berryApricot
navigation: pushed
---

## Layout
<describe sections, hierarchy, content>

## Design Tokens
<reference specific tokens by name>

## Constraints
<Dynamic Type, dark mode, empty state, scroll, etc.>

## Accessibility
<VoiceOver labels, touch targets, grouped content>
```

---

## Iteration Rules

1. **Max 3 rounds.** After 3 rounds, present the best result. Research shows diminishing returns beyond this.
2. **Build failures don't count.** Compilation errors are fixed immediately without consuming an iteration round.
3. **Plateau = stop.** If the same issues recur across 2 rounds, the model can't fix them. Flag and present.
4. **Token issues are out of scope.** If a design system token has poor contrast, note it as a design system issue — don't try to fix it in the generated view.
5. **One thing at a time.** Each iteration should fix the specific issues from the evaluation, not add new features or redesign sections.

---

## Anti-Patterns

- **Don't generate without reading tokens first.** Guessing at color values or spacing produces code that doesn't match the design system.
- **Don't iterate on taste.** The rubric decides. "I think this would look better" is not an evaluation finding.
- **Don't skip dark mode verification.** It's the most common source of invisible-element bugs.
- **Don't leave the integration code.** Always revert the debug entry point after capturing screenshots.
- **Don't modify existing project code** (beyond the temporary debug integration). The generated view file is the only deliverable.
- **Don't add features during iteration.** Fixes only. New features go in a new brief.
- **Don't use `-quiet` with xcodebuild.** It suppresses error output and can make failed builds appear successful. Check for `BUILD SUCCEEDED` in the output.
- **Don't rely on default DerivedData paths.** Xcode accumulates many DerivedData directories. Always use `-derivedDataPath /tmp/forge-dd` to pin the build output to a known location.
- **Don't try to navigate between tabs via AXe on iOS 26.** The `sidebarAdaptable` tab style doesn't expose tab items in the accessibility tree. Place integration buttons on the default visible tab.
- **Don't put integration buttons in toolbars.** iOS 26 sidebarAdaptable may hide or relocate toolbar items. Use inline buttons in ScrollView content with an `accessibilityIdentifier`.
- **Don't make variants cosmetically different.** Variants that only change spacing or font weight waste build cycles. Each variant must differ in layout structure, hierarchy, or interaction model.
- **Don't iterate on variants.** Variants are single-pass. Save iteration for the chosen direction.

---

## Batch Mode

When forging multiple screens for the same project in one session, use batch mode to avoid redundant setup. This is common when building out a feature flow (e.g., "lobby → game → results" screens).

### B1: Setup Once

```bash
# Boot simulator
BEST_SIM=~/Development/design-specialist/scripts/best-sim
SIM=$($BEST_SIM)
xcrun simctl boot "$SIM" 2>/dev/null
open -a Simulator

# Set DerivedData path for session
DD=/tmp/forge-dd

# Read project config + tokens (once)
# Read .claude/verification.md, design system tokens, component library
```

Do NOT re-read tokens between screens — they don't change within a session.

### B2: Per-Screen Loop

For each screen in the batch:

1. **Brief** (Step 1) — each screen gets its own brief
2. **Generate** (Step 3) — use already-resolved tokens
3. **Integrate** (Step 4) — reuse the same integration point, swap the view
4. **Build** (Step 5) — reuse `$DD`, same workspace/scheme
5. **Capture** (Step 6) — unique output paths: `/tmp/forge-{screen}-r<N>.png`
6. **Evaluate** (Step 7) — full evaluation per screen
7. **Iterate** (Step 8) — up to 3 rounds per screen
8. **Present** (Step 9 including 9g Archive) — per-screen gallery
9. **Clean integration** — revert the current screen's integration before starting the next

Each screen runs the full forge loop independently. The only shared state is the simulator, DerivedData path, and resolved tokens.

### B3: Gallery

After all screens are forged, produce a combined results summary:

```
## Batch Forge: <project> — <feature>

| Screen | Rounds | Verdict | Key Issues |
|--------|--------|---------|------------|
| lobby  | 2      | PASS    | —          |
| game   | 3      | PASS    | Minor: scroll affordance |
| results| 1      | PASS    | —          |
```

Then link to per-screen details in `docs/designs/<screen-name>/forge-result.md`.

### B4: Teardown Once

```bash
# Revert all integration code
# Verify clean build
# Shut down simulator
xcrun simctl shutdown "$SIM"
```

### Batch Anti-Patterns

- **Don't share iteration state between screens.** Each screen starts its iteration counter at 1.
- **Don't skip per-screen cleanup.** Revert the integration point after each screen before starting the next.
- **Don't mix projects in a batch.** All screens must share the same project, workspace, and design system.
- **Don't carry forward evaluation findings.** A "Minor" in screen A is not relevant to screen B's evaluation.
