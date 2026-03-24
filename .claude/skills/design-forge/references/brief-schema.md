# Design Brief Schema

A design brief is a structured document that expresses design intent for a single screen or view. It eliminates ambiguity by referencing concrete design tokens rather than abstract descriptions.

## Format

YAML frontmatter + Markdown sections. All sections are required.

## Frontmatter (Required)

```yaml
---
project: wks                          # wks | htw | beatsmart
screen: player-stats                  # kebab-case identifier, unique per project
purpose: <one-line user-facing goal>  # what the user accomplishes on this screen
theme: berryApricot                   # default theme to generate against
navigation: pushed                    # how the screen is presented
---
```

### `project`

Which HeiloProjects project this screen belongs to. Determines which design system tokens are available.

| Value | Design System | Prefix |
|-------|--------------|--------|
| `wks` | WKSPalette, WKSFont, WKSSpacing, WKSRadius | WKS* |
| `htw` | HTWTheme (Typography, Spacing, colors per study set) | HTW* |
| `beatsmart` | BS* (TBD) | BS* |

### `screen`

Kebab-case identifier. Used for file naming, accessibility identifiers, and screenshot filenames.

### `purpose`

One sentence describing what the user accomplishes on this screen. Guides layout priority — the primary purpose should be the most visually prominent element.

### `theme`

The theme variant to generate and test against. The generator uses this theme's palette for initial development. Multi-theme testing happens during evaluation.

**WKS themes:** `mintMango`, `berryApricot`, `oceanCitrus`

### `navigation`

How the screen is presented in the app's navigation structure:

| Value | Meaning | Implications |
|-------|---------|-------------|
| `pushed` | NavigationStack push | Has back button, navigation title, toolbar space |
| `presented` | Full-screen modal | Needs dismiss mechanism, no tab bar |
| `sheet` | Bottom sheet / half-sheet | Constrained height, drag indicator |
| `tab` | Tab bar root view | Tab bar visible, large navigation title |
| `root` | App root / onboarding | Full screen, no navigation chrome |

## Sections

### Screen Story (Required)

Answer all five questions before proceeding to layout. See `docs/hig/design-discipline.md` for the full rationale.

```markdown
## Screen Story

1. **Purpose:** [One sentence — what is this screen for?]
2. **Primary Action:** [The ONE thing the user does here]
3. **Information Needed:** [Only what the user needs to take that action]
4. **Confusion Points:** [What would confuse a new user within 3 seconds?]
5. **What Can Be Removed:** [What can be removed without losing functionality?]
```

This section gates the design — if the answers reveal multiple primary actions or unclear purpose, the screen must be redesigned before generating code.

### Layout (Required)

Describe the visual structure from top to bottom. Be specific about:
- Section names and their order
- Content within each section
- Scroll behavior (scrollable vertical, horizontal scroll for subsections)
- Grid layouts (columns, spacing)

**Good:**
```markdown
## Layout

- Navigation title: "Player Stats"
- Scrollable vertical content
- Hero section: player name, avatar color, total games played (large number)
- Stats grid: 2x2, games won / games lost / best streak / average score
- Recent games: horizontal scroll, last 5 games as compact cards
```

**Bad:**
```markdown
## Layout

- A nice stats page with some numbers and stuff
```

### Design Tokens (Required)

Reference specific tokens by name. The generator uses these exact values — no guessing.

```markdown
## Design Tokens

- Background: WKSBackground
- Cards: `.wksCard()` modifier
- Hero number: WKSFont.display(48, weight: .bold)
- Section headers: WKSFont.headline(.semibold)
- Body text: WKSFont.body()
- Spacing between sections: WKSSpacing.large
- Spacing within cards: WKSSpacing.medium
- Card corners: WKSRadius.large
- Accent color: palette.accent
```

**Rules:**
- Always reference the actual token name (e.g., `WKSSpacing.large` not "24 points")
- Specify font function calls with weight (e.g., `WKSFont.headline(.semibold)`)
- Reference palette colors through `palette.accent`, `palette.accentWarm`, etc.
- Specify modifiers by name (`.wksCard()`, `.wksGlassCard()`, `.minimumTouchTarget()`)

### Constraints (Required)

Behavioral and technical requirements:

```markdown
## Constraints

- Must support Dynamic Type (use @ScaledMetric for custom sizes)
- Dark mode required (use theme environment, no hardcoded colors)
- Empty state when no data (use WKSEmptyStateView)
- Numbers use .monospacedDigit()
- Horizontal scroll clips to edges (no visible scrollbar)
- Pull-to-refresh on the main scroll view
```

**Common constraints:**
- Dynamic Type support
- Dark mode
- Empty state handling
- Scroll behavior
- Navigation integration (what tapping elements does)
- Data loading states (loading spinner, error state)
- Orientation support (portrait only, or also landscape)

### Accessibility (Required)

Specific accessibility requirements beyond the defaults:

```markdown
## Accessibility

- VoiceOver: stat cards labeled with full context ("28 games won out of 42 total")
- Group related content: accessibilityElement(children: .combine) on cards
- Minimum touch targets: 44pt via .minimumTouchTarget()
- Meaningful identifiers: "gameStats.heroCard", "gameStats.stat.won"
```

**Defaults (always apply, don't need to list):**
- All interactive elements have accessibility labels
- Heading hierarchy for VoiceOver navigation
- accessibilityIdentifiers on key elements

**Specify when non-obvious:**
- Custom VoiceOver descriptions that add context beyond visible text
- Specific grouping strategies
- Custom accessibility actions
- Image descriptions

## Optional Sections

### Reference (Optional)

If there's an existing screen, Figma file, or screenshot to reference:

```markdown
## Reference

- Similar to the Game History screen (GameHistoryListView.swift)
- Hero card style matches the Game Complete screen
- See screenshot: /path/to/reference.png
```

### Variants (Optional)

Request 2-3 structurally different layout options. The forge will generate, build, and screenshot each, then present them side-by-side for comparison before running the full iteration loop on your pick.

**Variants should differ in structure, not cosmetics.** Good axes of variation:
- Layout structure (cards vs. list vs. grid)
- Visual hierarchy (what's the hero element)
- Information density (compact vs. spacious)
- Component choices (glass cards vs. solid, chips vs. rows)

```markdown
## Variants

Generate 3 options:
1. **Compact scoreboard** — Dense rows, inline stats, data-forward, minimal chrome
2. **Card gallery** — Each player in a distinct card with hero score, more visual weight
3. **Dashboard split** — Scoreboard panel + stats panel side by side, tablet-friendly
```

If you omit this section, the forge generates a single design and proceeds directly to the iteration loop. Include it when you're exploring a new screen and want to see different directions before committing.

## Example: Complete Brief

```yaml
---
project: wks
screen: game-stats
purpose: Dashboard showing aggregate statistics across all games played
theme: berryApricot
navigation: pushed
---

## Screen Story

1. **Purpose:** Show a player's aggregate statistics across all games played
2. **Primary Action:** Review personal game performance and trends
3. **Information Needed:** Win/loss record, streaks, averages, recent game results
4. **Confusion Points:** Too many stat categories at once; unclear which stats matter most
5. **What Can Be Removed:** Detailed per-game breakdowns (belong on a drill-down screen)

## Layout

- Navigation title: "Game Stats"
- Scrollable vertical content
- Hero card: total games (large display number), total time, win rate
- Stats grid: 2x2 — games won, games lost, longest streak, average score
- Recent activity: horizontal scroll of last 5 games (name, date, result)
- Favorite games: top 3 most-played templates with play count

## Design Tokens

- Background: WKSBackground (textured, themed)
- Cards: `.wksCard()` modifier for all surfaces
- Hero number: WKSFont.display(48, weight: .bold)
- Stat values: WKSFont.title(.bold)
- Stat labels: WKSFont.caption(.semibold)
- Section headers: WKSFont.headline(.semibold)
- Spacing: WKSSpacing.large between sections, .medium within cards
- Colors: palette.accent for primary highlights, palette.accentWarm for secondary

## Constraints

- Must support Dynamic Type (@ScaledMetric for custom sizes)
- Dark mode required (theme environment, no hardcoded colors)
- Empty state when no games (WKSEmptyStateView)
- All numbers use .monospacedDigit()
- Horizontal scroll clips to card edges

## Accessibility

- VoiceOver: all stats labeled with context ("42 games played, 23h total, 66% win rate")
- Group cards: accessibilityElement(children: .combine)
- Touch targets: 44pt via .minimumTouchTarget()
- Identifiers: "gameStats.root", "gameStats.heroCard", "gameStats.stat.<name>"
```
