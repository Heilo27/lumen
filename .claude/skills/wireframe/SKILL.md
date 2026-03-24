---
name: wireframe
description: ASCII wireframe generation for HeiloProjects apps. Produces structured text
  wireframes with annotated layout, component mapping, and design token specs. Lower
  fidelity than Design Forge — used for early exploration, screen planning, and stakeholder
  alignment before committing to code.
user-invocable: true
hooks:
  SessionStart:
    - hooks:
        - type: prompt
          prompt: |
            DESIGN HEALTH GATE: Before wireframing, check project readiness.
            Run the design-health skill for the target project. Check
            docs/health/ for a cached report from today. If none exists,
            run both phases (brand identity check + token adoption scan).
            If verdict is IDENTITY, halt — even wireframes need brand
            grounding. Component choices, visual weight, and tone all
            depend on knowing what the project aspires to be. If verdict
            is FOUNDATION, warn Joel but proceed — wireframes are planning
            artifacts and don't depend on code-level token adoption.
          once: true
---

# Wireframe

Generate ASCII wireframes for app screens — structured text representations of layout, hierarchy, and content that serve as blueprints for Design Forge or direct implementation.

## When to Activate

Use this skill when:
- Exploring layout options for a new screen before writing SwiftUI
- Communicating screen structure to Joel for alignment before building
- Documenting intended layout for screens that don't exist yet
- Comparing 2-3 layout approaches without the overhead of building each
- Creating a screen spec that feeds into Design Forge

Do NOT use for:
- Screens that already exist and need evaluation (use design-review)
- High-fidelity implementation (use design-forge)
- Mapping navigation between screens (use ux-map)

## Why ASCII

ASCII wireframes are the AI-native design medium:
- **Fast**: Generate in seconds, iterate without builds
- **Unambiguous**: Grid-based layout communicates exact structure
- **Feedforward**: Directly informs Design Forge briefs
- **Portable**: Works in any context — markdown, terminal, documentation
- **Low-commitment**: Easy to throw away and restart

The goal is to capture **structure and hierarchy**, not visual polish. Fonts, colors, and spacing are specified as design tokens in annotations, not rendered visually.

---

## The Protocol

### Step 1: Screen Story

Before wireframing, answer the Five Questions (see `docs/hig/design-discipline.md`):

1. **What is this screen FOR?** (One sentence. If you need two, it does too much.)
2. **What is the user's primary action?** (ONE. Not three.)
3. **What information does the user need?** (Only that. Nothing else.)
4. **What would confuse a new user in 3 seconds?** (Remove it.)
5. **What can be removed?** (Remove it.)

Then establish context:
- **Navigation context**: How is this screen presented? (pushed, sheet, tab, etc.)
- **Data contract**: What data does this screen display/collect?
- **Design system**: Which project's tokens apply? (WKS*, HTW*, BS*)
- **Existing patterns**: Are there similar screens in the app to reference?

**Research the pattern:** Before wireframing, search sosumi for the primary UI pattern. Check `docs/playbooks/design-research.md` HIG Quick-Reference Index for the right query or fetch path. Check `docs/research/` for existing notes — reuse if available. For unfamiliar patterns or when Joel asks for alternatives, use the exemplar study template (`docs/playbooks/exemplar-study-template.md`) for deeper exploration.

Read the project's design system reference in `docs/projects/` and the screen inventory from `docs/ux/` if available.

If the Screen Story reveals the screen is trying to do too much (multiple primary actions, no clear purpose), stop and discuss with Joel before wireframing.

### Step 2: Wireframe

Generate an ASCII wireframe using this notation:

```
┌─────────────────────────────────────┐
│          ← Back    Screen Title     │  ← Navigation bar
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐    │
│  │  Hero Section               │    │  ← Section with label
│  │  ┌───────┐                  │    │
│  │  │ Icon  │  Title Text      │    │  ← Component placement
│  │  │ 44x44 │  Subtitle text   │    │
│  │  └───────┘                  │    │
│  └─────────────────────────────┘    │
│                                     │
│  Section Header            See All >│  ← Section header with action
│  ┌──────┐ ┌──────┐ ┌──────┐       │
│  │Card 1│ │Card 2│ │Card 3│  →    │  ← Horizontal scroll
│  │      │ │      │ │      │       │
│  └──────┘ └──────┘ └──────┘       │
│                                     │
│  ┌─────────────────────────────┐    │
│  │  [ Primary Action Button ]  │    │  ← Button (full width)
│  └─────────────────────────────┘    │
│                                     │
├─────────────────────────────────────┤
│  🏠 Home  │  🔍 Search │  ⚙ Settings│  ← Tab bar
└─────────────────────────────────────┘
```

**Notation conventions:**

| Element | Representation | Example |
|---------|---------------|---------|
| Screen boundary | `┌──┐ └──┘` | Outer frame |
| Section/card | `┌──┐ └──┘` (nested) | Content containers |
| Navigation bar | Top row with back/title | `← Back  Title` |
| Tab bar | Bottom row with icons | `🏠 Home │ 🔍 Search` |
| Button | `[ Button Label ]` | `[ Start Game ]` |
| Text field | `[____________]` | Input area |
| Icon/image | `┌───┐│ Img │└───┘` with size | `44x44` |
| Horizontal scroll | Cards + `→` indicator | Scroll affordance |
| List rows | Stacked single-line items | Repeating pattern |
| Divider | `─────────────` | Section separator |
| Toggle | `[ON ◉ / ○ OFF]` | Switch control |
| Segment | `[Opt A | Opt B | Opt C]` | Segmented control |
| Empty state | `(empty state message)` | No-data placeholder |

**Sizing hints:**
- Include pixel dimensions for images/icons: `44x44`, `64x64`
- Mark touch target zones: `(44pt min)`
- Note scroll direction: `↕ scroll`, `→ scroll`

### Step 3: Annotate

Below each wireframe, add structured annotations. Always start with the Screen Story:

```markdown
### Annotations

**Screen Story:**
1. Purpose: [One sentence]
2. Primary Action: [The ONE thing]
3. Information Needed: [Only what's required]
4. Confusion Points: [What to watch for]
5. What Can Be Removed: [What's not essential]

**Navigation:** Pushed from Main Menu
**Scroll:** Vertical, entire content area

| Region | Component | Token | Notes |
|--------|-----------|-------|-------|
| Hero | .wksGlassCard() | WKSSpacing.large padding | Player avatar + name + stats |
| Section header | WKSFont.headline(.semibold) | palette.accent for "See All" | Trailing action optional |
| Cards | .wksCard() | WKSSpacing.medium internal | Horizontal scroll, 3 visible |
| Button | WKSPrimaryButtonStyle | Full width, 52pt height | Primary CTA |

**Accessibility:**
- Hero card: `.accessibilityElement(children: .combine)` with full context label
- Cards: Individual labels with position context ("Game 1 of 5")
- Button: `.accessibilityIdentifier("startGame")`

**States:**
- Loading: Skeleton placeholders in card positions
- Empty: WKSEmptyStateView with "No games yet" + action
- Error: Inline banner below hero
```

### Step 4: Variants (Optional)

When exploring layout options, create 2-3 variants with distinct structural approaches:

```markdown
## Variant A: Card Gallery
<wireframe>
**Approach:** Each item as a distinct card with hero content. More visual weight, spacious.

## Variant B: Compact List
<wireframe>
**Approach:** Dense rows with inline details. Data-forward, fits more items above fold.

## Variant C: Dashboard Split
<wireframe>
**Approach:** Stats panel + content list side by side. Information-dense, tablet-friendly.
```

**Variants must differ structurally** — different layout patterns, hierarchy, or information density. Not just spacing or font changes.

### Step 5: Save & Present

**File location:** `docs/wireframes/` in the **design-specialist** repo.

```
docs/wireframes/
├── {project}-{screen}-wireframe.md     # Single screen
├── {project}-{feature}-wireframes.md   # Feature set (multiple screens)
└── README.md                           # Index
```

**Present to Joel:**
1. Show the ASCII wireframe(s)
2. Highlight key decisions: "Hero section is player-prominent vs. score-prominent"
3. If variants, recommend one and explain why
4. Ask for direction before proceeding to Design Forge

---

## Feeding into Design Forge

Wireframe annotations map directly to forge brief fields. Use the conversion rules below when manually creating briefs, or use the automated script for batch conversion.

### Conversion Rules

| Wireframe Element | Brief Field | Rule |
|-------------------|------------|------|
| Screen heading (`## N. Screen Name`) | Frontmatter `screen:` | Kebab-case the screen name |
| First paragraph after heading | Frontmatter `purpose:` | Use as-is |
| `**Navigation:**` annotation | Frontmatter `navigation:` | Map: "Pushed from X" → `pushed`, "Sheet" → `sheet`, "Tab root" → `tab` |
| ASCII code block | `## Layout` section | Copy verbatim as the layout reference |
| Component/token table | `## Design Tokens` section | Extract token names from the "Token" column |
| `**Accessibility:**` list | `## Accessibility` section | Copy bullet points as requirements |
| `**States:**` list | `## Constraints` section | Map each state (loading, empty, error) to a constraint |
| `**Scroll:**` annotation | `## Constraints` section | Add scroll direction as constraint |
| Variant choice (if applicable) | Brief preamble | Note which variant was selected and why |

### Brief Template (from wireframe data)

```yaml
---
project: <project-prefix>
screen: <kebab-case-screen-name>
purpose: <first paragraph from wireframe>
theme: <project default theme>
navigation: <from Navigation annotation>
---

## Layout

<ASCII wireframe, copied verbatim>

## Design Tokens

<Extracted from annotation table — list each component + token pair>

## Constraints

- Scroll: <from Scroll annotation>
- States: <from States annotation — loading, empty, error>
- <any additional constraints from annotations>

## Accessibility

<From Accessibility annotation bullets>
```

### Automated Conversion

For batch wireframe-to-brief conversion, use the script:

```bash
bun scripts/wireframe-to-brief.ts <wireframe-markdown-path>
```

This parses the wireframe markdown, extracts per-screen data, and outputs one brief file per screen to `/tmp/forge-briefs/`. See `scripts/wireframe-to-brief.ts` for details.

When Joel approves a wireframe direction, generate the brief (manually or via script) and hand off to Design Forge.

---

## Quality Bar

**Good wireframes:**
- Clear visual hierarchy (hero > sections > details)
- Every region annotated with component + token
- States documented (loading, empty, error)
- Accessibility considered from the start
- Sized appropriately (not trying to fit a dashboard into a phone wireframe)

**Bad wireframes:**
- Flat layout with no hierarchy
- Missing annotations (just the ASCII, no specs)
- Only the happy path (no empty/error states)
- Unrealistic content density for the device
- Using wireframe to solve visual design problems (that's the forge's job)

---

## Anti-Patterns

- **Don't wireframe what you should map.** If you're confused about navigation, use ux-map first.
- **Don't over-detail.** ASCII wireframes show structure, not pixel-perfect layout. Leave visual refinement to the forge.
- **Don't wireframe without reading the design system.** Token annotations require knowing what tokens exist.
- **Don't skip variants for uncertain screens.** If there are multiple valid approaches, show Joel the options.
- **Don't wireframe existing screens.** If the screen exists, use design-review to evaluate it. Wireframes are for screens that don't exist yet.
