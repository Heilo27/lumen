---
name: design-review
description: Structured design review for HeiloProjects iOS/macOS apps. Evaluates visual quality
  against a rubric covering layout, typography, color/dark mode, animation, content/copy,
  composition, platform conventions, accessibility, and view architecture. Uses Peekaboo
  for visual capture + AI analysis, AXe for structural inspection, and color-theory skill
  for contrast validation. Activates when evaluating visual design, reviewing UI screenshots,
  or building new screens.
user-invocable: false
hooks:
  SessionStart:
    - hooks:
        - type: prompt
          prompt: |
            DESIGN HEALTH GATE: Before reviewing, check project readiness.
            Run the design-health skill for the target project. Check
            docs/health/ for a cached report from today. If none exists,
            run both phases (brand identity check + token adoption scan).
            If verdict is IDENTITY, halt — a review can't evaluate
            whether design serves the brand if no brand exists. If
            verdict is FOUNDATION, include the health warning in the
            review header but proceed — focus on screen-specific issues,
            not project-wide token drift.
          once: true
---

# Design Review

Structured, repeatable evaluation of visual quality for HeiloProjects apps. Turns "does this look right?" into a scoreable rubric backed by real tools.

## When to Activate

Use this skill when:
- Building or modifying a UI screen
- Evaluating visual design quality
- Reviewing screenshots for issues
- Adding new components to the design system
- Preparing UI for App Store submission
- Running Tier 4 verification (from `verification` skill)

## Review Process

### 1. Capture

Collect the raw material for review:

```bash
# Clean status bar for consistent screenshots
xcrun simctl status_bar <UDID> override \
  --time "9:41" --batteryState charged --batteryLevel 100

# Screenshot the current screen
axe screenshot --udid <UDID> --output /tmp/review-<screen>.png

# Get the accessibility tree for structural analysis
axe describe-ui --udid <UDID> > /tmp/review-<screen>-ax.json

# Peekaboo for element detection (screenshot saved to desktop by default)
peekaboo see --app "Simulator" --path /tmp/review-<screen>-peekaboo.png
```

### 2. Structural Analysis (AXe)

Parse the accessibility tree to check:

```bash
# Count interactive elements and verify labels
python3 -c "
import json
with open('/tmp/review-<screen>-ax.json') as f:
    data = json.load(f)

stats = {'buttons': 0, 'labels': 0, 'unlabeled': 0, 'headings': 0}
def walk(node):
    role = node.get('type', '')
    label = node.get('AXLabel', '')
    if role == 'Button': stats['buttons'] += 1
    if role == 'Heading': stats['headings'] += 1
    if role in ('Button', 'TextField', 'Toggle', 'Slider', 'Link'):
        if label: stats['labels'] += 1
        else: stats['unlabeled'] += 1
    for child in node.get('children', []):
        walk(child)

items = data if isinstance(data, list) else [data]
for item in items:
    walk(item)

print(f\"Buttons: {stats['buttons']}\")
print(f\"Headings: {stats['headings']}\")
print(f\"Labeled interactive: {stats['labels']}\")
print(f\"Unlabeled interactive: {stats['unlabeled']}\")
"
```

### 3. Visual Analysis

Read the screenshot with the Read tool and evaluate against the rubric below. This is where your design judgment matters — the rubric gives you the criteria, the screenshot gives you the evidence.

### 4. Color Validation

Extract and validate colors from the screenshot:

```bash
# Extract dominant palette
bun .claude/skills/color-theory/color-tool.ts extract /tmp/review-<screen>.png 8

# Check text contrast for each text color against its background
bun .claude/skills/color-theory/color-tool.ts contrast "<text-hex>" "<bg-hex>"

# Run color blindness simulation on accent color
bun .claude/skills/color-theory/color-tool.ts blindness "<accent-hex>"
```

### 5. Multi-Appearance Check

```bash
# Dark mode
xcrun simctl ui <UDID> appearance dark
sleep 2
axe screenshot --udid <UDID> --output /tmp/review-<screen>-dark.png

# Large text
xcrun simctl ui <UDID> content_size extra-extra-large
sleep 2
axe screenshot --udid <UDID> --output /tmp/review-<screen>-xxl.png

# Reset
xcrun simctl ui <UDID> appearance light
xcrun simctl ui <UDID> content_size medium
```

---

## Design Rubric

Evaluate each category. Rate: **Pass**, **Minor** (cosmetic, ship it), **Major** (fix before ship).

### Layout & Spacing

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| Consistent spacing | Values match token system (no magic numbers) | Code grep |
| Alignment | Leading edges align, vertical rhythm maintained | Screenshot |
| Whitespace | Content doesn't feel cramped, room to breathe | Screenshot |
| Touch targets | All interactive elements >= 44pt | AXe frame sizes |
| Safe areas | Content respects safe area insets | Screenshot |

**WKS token reference:** `WKSSpacing` — xSmall(6), small(10), medium(16), large(24), xLarge(32)
**HTW token reference:** `HTWTheme.Spacing` — xs(4), small(8), interCard(12), section/cardPadding/horizontal(16), heroBottom(24), heroTop(32)

**Compliance check** — grep for hardcoded spacing:
```bash
# Find hardcoded padding/spacing values (should use token constants)
grep -rn '\.padding(\.[^w]' --include="*.swift" <project>/apps/Sources/Features/ | \
  grep -v 'WKSSpacing\|HTWTheme\|Spacing\.' | head -20
```

### Typography

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| Hierarchy | title > subtitle > body > caption visible | Screenshot |
| Consistency | Font usage matches token system | Code grep |
| Dynamic Type | Readable at XXL, no truncation | Screenshot (XXL) |
| Contrast | All text meets WCAG AA (4.5:1 normal, 3:1 large) | color-theory |
| Tabular numbers | Number columns/scores use `.monospacedDigit()` | Code grep |
| Truncation | Long text handled with `lineLimit` + `truncationMode` | Code grep + Screenshot |
| Ellipsis | Loading/progress strings use `…` not `...` | Code grep |
| Widows | Headings don't leave single orphan words on last line | Screenshot |

**WKS type scale:** `WKSFont` — display, largeTitle, title, title2, title3, headline, body, subheadline, caption, caption2 (all rounded)
**HTW type scale:** `HTWTheme.Typography` — tabHero(.title2), sectionHeader(.headline), cardTitle(.headline), cardSubtitle(.subheadline), body(.body), statValue(.title3), statLabel(.caption)

**Compliance checks:**
```bash
# Find hardcoded font sizes (should use type scale)
grep -rn '\.font(.system(size:' --include="*.swift" <project>/apps/Sources/Features/ | \
  grep -v 'WKSFont\|HTWTheme' | head -20

# Number columns missing monospacedDigit (scores, stats, counts)
grep -rn 'statValue\|\.font(.*caption\|score\|count\|total' --include="*.swift" \
  <project>/apps/Sources/Features/ | grep -v 'monospacedDigit' | head -10

# Three dots instead of proper ellipsis character
grep -rn '"\.\.\."' --include="*.swift" <project>/apps/Sources/ | head -10
```

### Color & Dark Mode

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| WCAG AA contrast | 4.5:1 normal text, 3:1 large text | color-theory `contrast` |
| Accent consistency | Single accent color used consistently | Screenshot |
| Color independence | No info conveyed by color alone | color-theory `blindness` |
| Dark mode: visibility | No invisible elements (text/icon same as background) | Screenshot (dark) |
| Dark mode: saturation | Colors desaturated 10-15% — no neon/oversaturation | color-theory `extract` |
| Dark mode: elevation | Lighter surfaces = higher elevation; hierarchy maintained | Screenshot (dark) |
| Dark mode: hardcoded | No hardcoded `Color.white`/`.black` — use semantic colors | Code grep |
| Dark mode: borders | Strokes/dividers visible in both appearances | Screenshot (both) |

**WKS palette:** `WKSPalette` — accent, accentWarm, background, surface, surfaceMuted, stroke, shadow (3 theme variants: mintMango, berryApricot, oceanCitrus)
**HTW palette:** `HTWTheme` — accent by StudySetType (competition=blue, topical=green, book=purple, custom=orange), mastery amber/gold, sentence-type backgrounds

**Compliance checks:**
```bash
# Hardcoded colors that break in dark mode
grep -rn 'Color\.white\|Color\.black\|\.white\b\|\.black\b' --include="*.swift" \
  <project>/apps/Sources/Features/ | grep -v 'colorScheme\|Preview\|//\|\.clear' | head -10

# Hardcoded RGB/hex colors outside theme files
grep -rn 'Color(red:\|Color(#\|UIColor(red:\|\.init(red:' \
  --include="*.swift" <project>/apps/Sources/ | \
  grep -v 'Theme\|Palette\|Fixture\|Preview' | head -10
```

### Composition

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| Visual balance | Weight distributed well, not top/bottom heavy | Screenshot |
| Primary action | Most important action is visually prominent | Screenshot + AXe |
| Empty states | Graceful when no data present | Navigate + screenshot |
| Adaptivity | Works on different screen sizes | Multi-device screenshots |

### Platform Conventions

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| iOS conventions | Standard navigation, gestures, safe areas | Screenshot + AXe |
| Liquid Glass (WKS) | Effects applied correctly on iOS 26 | Screenshot |
| System integration | Dynamic Type, Dark Mode, Reduce Motion | Multi-appearance test |
| Tab bar | Standard tab bar behavior, correct icons | AXe tree |

### Accessibility

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| Labels | All interactive elements labeled | `ax-audit` |
| Identifiers | Key elements have unique `accessibilityIdentifier` | `ax-audit` |
| Duplicate IDs | No interactive elements share an AXUniqueId | `ax-audit` |
| Headings | Screen has heading hierarchy for VoiceOver | AXe tree (type=Heading) |
| Traits | Buttons are buttons, links are links | AXe tree (role) |
| Screen diffs | Accessibility changes between screens are intentional | `ax-diff` |

**Automated accessibility gate:**
```bash
SMOKE=~/Development/jarvis/scripts/smoke
AUDIT=~/Development/jarvis/scripts/ax-audit
DIFF=~/Development/jarvis/scripts/ax-diff

# Capture screens
$SMOKE --bundle-id <BUNDLE_ID> -- label:screen1 capture tap:165,914 wait:1 label:screen2 capture

# Audit each capture (exit 1 = errors found)
$AUDIT artifacts/<dir>/01-screen1.json
$AUDIT artifacts/<dir>/02-screen2.json

# Compare screens for structural accessibility changes
$DIFF artifacts/<dir>/01-screen1.json artifacts/<dir>/02-screen2.json
```

**ax-audit reports:** UNLABELED (error), DUPLICATE_ID (error), NO_ID (warning), NO_HINT (warning). Errors block; warnings are advisory.

### Animation & Motion

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| Reduce Motion | Animations respect `accessibilityReduceMotion` | Code grep |
| Spring defaults | Prefer `.spring()` or `.snappy` over `.linear`/`.easeIn` | Code grep |
| Interruptible | Animations respond to user input mid-flight (no `allowsHitTesting(false)` during) | Code review |
| Explicit properties | `.animation()` scoped to specific values, not blanket `.animation(.default)` | Code grep |
| No decoration-only motion | Every animation communicates state change or spatial relationship | Screenshot |
| Transition matching | `withAnimation` and `.animation` modifiers use consistent curves | Code review |

**Compliance checks:**
```bash
# Missing Reduce Motion support — views with .animation but no reducedMotion check
grep -rn '\.animation(' --include="*.swift" <project>/apps/Sources/Features/ | \
  grep -v 'reduceMotion\|AccessibilitySettings\|Preview\|//' | head -10

# Blanket .animation(.default) — should scope to specific value
grep -rn '\.animation(\.default)' --include="*.swift" <project>/apps/Sources/ | head -10

# .animation(nil) hacks — usually indicates an architecture issue
grep -rn '\.animation(nil' --include="*.swift" <project>/apps/Sources/ | head -10

# Unscoped withAnimation — prefer withAnimation(.spring()) { } over withAnimation { }
grep -rn 'withAnimation {' --include="*.swift" <project>/apps/Sources/Features/ | head -10
```

**SwiftUI guidance:**
- `.animation(.spring(), value: specificProperty)` — scoped, interruptible
- `withAnimation(.snappy) { state = newValue }` — explicit trigger
- `@Environment(\.accessibilityReduceMotion) var reduceMotion` — honor system preference
- Reduce Motion alternative: crossfade or instant transition, never just remove feedback entirely

### Content & Copy

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| Active voice | "Save Game" not "Game will be saved" | Code grep (strings) |
| Specific labels | "Delete Player" not "Continue" or "OK" | Code grep |
| Error messages | Include what went wrong AND what to do next | Code grep |
| Title Case | Button labels and headings use Title Case (Chicago style) | Code grep |
| Numerals | Counts use digits: "8 players" not "eight players" | Code grep |
| Ellipsis | Loading/progress: `"Loading…"` not `"Loading..."` | Code grep |
| Empty states | Helpful message + action, not just "No data" | Screenshot |
| Confirmation | Destructive actions name what's being destroyed | Code grep |

**Compliance checks:**
```bash
# Generic button labels that should be more specific
grep -rn '"OK"\|"Continue"\|"Submit"\|"Done"\|"Yes"\|"No"' --include="*.swift" \
  <project>/apps/Sources/Features/ | grep -i 'button\|label\|title' | head -10

# Error messages without guidance (just the problem, no next step)
grep -rn 'errorMessage\|alertMessage\|\.alert(' --include="*.swift" \
  <project>/apps/Sources/Features/ | head -10

# Three dots instead of ellipsis
grep -rn '"\.\.\."' --include="*.swift" <project>/apps/Sources/ | head -10

# Destructive actions — verify they name what's destroyed
grep -rn '\.destructive\|\.red\|delete\|remove' --include="*.swift" \
  <project>/apps/Sources/Features/ | grep -i 'button\|action\|alert' | head -10
```

**Writing rules:**
- Active voice: "Install the app" not "The app will be installed"
- Title Case for buttons and headings (Chicago style): "Add New Player", "Game Settings"
- Sentence case for body text and descriptions
- Second person ("You have 3 games") over first person ("I found 3 games")
- `&` over "and" when space-constrained (tab bars, compact labels)
- Error messages: "[What happened]. [What to do]." — e.g. "Couldn't save the game. Check your connection and try again."
- Destructive confirmations name the target: "Delete 'Family Game Night'?" not "Are you sure?"

### Design Discipline

Structural design quality — catches redundant actions, wrong modality, excessive decoration, unclear purpose. A screen can score perfectly on spacing and typography and still confuse users if it violates these constraints. See `docs/hig/design-discipline.md` for the full reference.

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| Screen purpose | Can the screen's purpose be stated in ONE sentence? | Brief/spec |
| Primary action | Is there exactly ONE visually prominent primary action? | Screenshot + AXe |
| Redundant controls | Does each action have exactly ONE control? No duplicates? | AXe button count + Screenshot |
| Modality | Push for browsing, modal for self-contained creation? Correct? | Code review (presentation style) |
| Progressive disclosure | Information layered (curated → detail on demand)? Or everything shown at once? | Screenshot |
| Button hierarchy | At most ONE .borderedProminent? Others visually subordinate? | Code grep + Screenshot |
| Shadow restraint | Shadows used only for elevation (0-2 levels)? No decorative shadows? | Code grep + Screenshot |
| Deference | Does the UI support content without competing with it? | Screenshot |

**Compliance checks:**
```bash
# Multiple .borderedProminent buttons (should be exactly 0 or 1)
grep -rn 'borderedProminent' --include="*.swift" <path> | wc -l

# Shadow usage — should be minimal and intentional
grep -rn '\.shadow(' --include="*.swift" <path> | head -10

# Modal presentations — verify each is a self-contained task
grep -rn '\.sheet(\|\.fullScreenCover(' --include="*.swift" <path> | head -10
```

### View Architecture

Code-level checks for SwiftUI composition quality. Not visual — these catch structural problems that lead to bugs and maintenance pain.

| Criterion | What to Check | Tool |
|-----------|---------------|------|
| Boolean prop explosion | Views with 3+ Bool parameters → should be separate views | Code grep |
| God views | View bodies > ~80 lines → extract subviews | Code grep |
| Hardcoded state | Logic in View body instead of ViewModel/model | Code review |
| Environment misuse | Custom data passed via Environment when it should be explicit | Code review |
| Modifier stacking | 5+ chained modifiers → extract to ViewModifier | Code grep |

**Compliance checks:**
```bash
# Views with many Bool parameters (composition smell)
grep -rn 'var \w\+: Bool' --include="*.swift" <project>/apps/Sources/Features/ | \
  awk -F: '{print $1}' | sort | uniq -c | sort -rn | head -10

# Large view bodies (> 80 lines between var body and closing brace)
# Manual check: read the file and count lines in body

# Inline string literals that should be localized or extracted
grep -rn 'Text("' --include="*.swift" <project>/apps/Sources/Features/ | \
  grep -v 'Preview\|LocalizedStringKey\|String(localized' | head -10
```

**SwiftUI composition heuristics:**
- If a View has 3+ Bool params, it's trying to be multiple views — split it
- If `var body` exceeds ~80 lines, extract computed properties or subviews
- If the same modifier chain appears 3+ times, extract a `ViewModifier`
- Prefer explicit params over `@Environment` for non-system values
- Each View should have one clear responsibility — if you can't name it concisely, split it

---

## Design Token Compliance

These grep commands find hardcoded values that should use design tokens. Run on the project after changes:

### WKS Token Compliance

```bash
PROJECT=~/Development/whos-keeping-score

# Hardcoded RGB/hex colors outside theme files
grep -rn 'Color(red:\|Color(#\|UIColor(red:\|\.init(red:' \
  --include="*.swift" $PROJECT/apps/Sources/ $PROJECT/packages/DesignSystem/Sources/ | \
  grep -v 'Theme\|Palette\|Fixture\|Preview' | head -10

# Hardcoded corner radius
grep -rn '\.cornerRadius(\|\.clipShape(RoundedRectangle(cornerRadius:' \
  --include="*.swift" $PROJECT/apps/Sources/ | \
  grep -v 'WKSRadius' | head -10

# Hardcoded font sizes
grep -rn '\.font(.system(size:' --include="*.swift" $PROJECT/apps/Sources/ | \
  grep -v 'WKSFont' | head -10
```

### HTW Token Compliance

```bash
PROJECT=~/Development/hidetheword

# Hardcoded RGB/hex colors outside theme files
grep -rn 'Color(red:\|Color(#\|UIColor(red:\|\.init(red:' \
  --include="*.swift" $PROJECT/apps/HideTheWord/Sources/ | \
  grep -v 'HTWTheme\|Theme\|Palette\|Preview' | head -10

# Hardcoded corner radius
grep -rn '\.cornerRadius(\|\.clipShape(RoundedRectangle(cornerRadius:' \
  --include="*.swift" $PROJECT/apps/HideTheWord/Sources/ | \
  grep -v 'HTWTheme\|cornerRadius\b' | head -10

# Hardcoded spacing
grep -rn '\.padding(\s*[0-9]' --include="*.swift" $PROJECT/apps/HideTheWord/Sources/ | \
  grep -v 'HTWTheme\|Spacing' | head -10
```

---

## Report Format

After completing a design review, report findings as:

```
## Design Review: <Screen Name>

**Project:** WKS / HTW
**Date:** YYYY-MM-DD
**Appearance:** Light / Dark / Both

### Results

| Category | Rating | Notes |
|----------|--------|-------|
| Layout & Spacing | Pass/Minor/Major | ... |
| Typography | Pass/Minor/Major | ... |
| Color & Dark Mode | Pass/Minor/Major | ... |
| Animation & Motion | Pass/Minor/Major | ... |
| Content & Copy | Pass/Minor/Major | ... |
| Composition | Pass/Minor/Major | ... |
| Platform | Pass/Minor/Major | ... |
| Accessibility | Pass/Minor/Major | ... |
| Design Discipline | Pass/Minor/Major | ... |
| View Architecture | Pass/Minor/Major | ... |

### Structural Verdict

Before listing individual issues, render a verdict on the screen's fundamental design:

- **REFINE** — The screen's structure is sound. Issues are cosmetic or incremental. Fix the specifics.
- **REDESIGN** — The screen has structural problems (unclear purpose, redundant actions, wrong patterns). Patching symptoms won't fix it. Recommend what it should be instead, not how to fix what's there.

If the verdict is REDESIGN, **research before prescribing.** Don't guess at the correct pattern — find it:

1. **Search sosumi** for the pattern that should replace the current design. Use the HIG Quick-Reference Index in `docs/playbooks/design-research.md` for the right query or fetch path.
2. **Identify 1-2 Apple apps** that handle this pattern correctly. Check the "Which Apps to Study" table in `docs/playbooks/exemplar-study-template.md`.
3. **Include specific Apple guidance and exemplar observations** in the recommendation.

Then lead with what the screen SHOULD be — the ideal Screen Story, the correct pattern, what Apple does in this situation. List the structural failures as evidence. Don't soften the message to preserve sunk cost. A well-polished broken screen is still broken.

**REDESIGN section format:**

```
### Structural Verdict: REDESIGN

**Research:**
- Fetched: {sosumi path or search query used}
- Exemplar: {Apple app and how it handles this pattern}
- HIG Guidance: {Key quote or principle}

**What this screen should be:**
{Ideal Screen Story based on research}

**Structural failures:**
1. {Issue backed by HIG reference}
2. ...
```

### Issues Found
1. ...

### Recommendations
1. ...
```

---

## Anti-Patterns

- **Don't evaluate from memory.** Always capture a fresh screenshot. The filesystem is the source of truth.
- **Don't skip dark mode.** It's the most common source of invisible-element bugs.
- **Don't trust color names.** "Blue" looks different on every display. Use hex values and contrast ratios.
- **Don't review in isolation.** Look at the screen in context of the navigation flow, not just standalone.
- **Don't confuse "different from what I expected" with "wrong."** Evaluate against the rubric, not assumptions.
- **Don't patch broken foundations.** If the Design Discipline dimension reveals structural failures (multiple primary actions, unclear purpose, wrong modality), the verdict is REDESIGN — not a list of incremental fixes. Say what it should be, not how to bandage what's there.
