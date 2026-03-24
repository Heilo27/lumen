# Design Research Protocol

> How Lumen researches before designing. Shared protocol referenced by design-forge, wireframe, and design-review skills.

Research happens before committing to layout decisions. The goal: ground design work in Apple's guidance and real-world exemplars, not assumptions.

---

## Research Tiers

### Light Research (Default)

**When:** Every design-forge and wireframe. Takes 2-5 minutes.

1. **Read the project design system** — tokens, components, existing patterns (`docs/projects/`)
2. **Check existing research** — search `docs/research/` for notes on this pattern. If a relevant note exists and is < 30 days old, reuse it.
3. **Search sosumi** for the primary UI pattern (use HIG Quick-Reference Index below for the right query)
4. **Write a research note** — 5-bullet summary to `docs/research/{YYYY-MM-DD}-{pattern}.md`
5. **Reference the note** in your design brief or wireframe annotations

### Deep Research

**When:** Triggered by any of:
- Unfamiliar pattern (you haven't designed this type of screen before)
- Brief explicitly requests exploration or alternatives
- Joel asks "how do others handle this?"
- Design-review REDESIGN verdict — must research before prescribing the replacement

Takes 10-15 minutes.

1. **All Light Research steps** (1-5 above)
2. **Fetch the full HIG page** — use `fetchAppleDocumentation` with the path from the Quick-Reference Index
3. **Search adjacent patterns** — related HIG pages that inform the design (e.g., researching empty states? also check lists, content unavailable views)
4. **Study 2-3 exemplar apps** — use the Exemplar Study Template (`docs/playbooks/exemplar-study-template.md`). Pick apps from the "Which Apps to Study" table.
5. **Synthesize a pattern brief** — write to `docs/research/{YYYY-MM-DD}-{pattern}.md` using the extended research note format (see below)

---

## sosumi Usage Guide

Lumen has access to Apple Developer documentation via the **sosumi** MCP tool. Three operations:

### searchAppleDocumentation

Searches Apple's developer documentation index. Good for finding the right page when you know what you're looking for.

```
searchAppleDocumentation({ query: "empty states" })
searchAppleDocumentation({ query: "NavigationSplitView" })
```

**Tips:**
- API-weighted — searches developer docs, not HIG prose. Technical terms work better than design concepts.
- For SwiftUI views, search the view name directly: `"List"`, `"NavigationStack"`, `"TabView"`
- For design concepts, add "human interface guidelines": `"modality human interface guidelines"`
- Returns paths you can feed to `fetchAppleDocumentation`

### fetchAppleDocumentation

Fetches a specific documentation page by path. Use for HIG pages and API docs.

```
fetchAppleDocumentation({ path: "design/human-interface-guidelines/lists-and-tables" })
fetchAppleDocumentation({ path: "documentation/swiftui/navigationstack" })
```

**Tips:**
- HIG paths start with `design/human-interface-guidelines/`
- API paths start with `documentation/`
- This is faster and more reliable than search when you know the path — use the Quick-Reference Index below
- Returns full page content as markdown

### fetchExternalDocumentation

Fetches Swift-DocC documentation from external URLs (non-Apple).

```
fetchExternalDocumentation({ url: "https://apple.github.io/swift-argument-parser/documentation/argumentparser" })
```

### Common Pitfalls

| Problem | Solution |
|---------|----------|
| Search returns nothing for a design concept | Use fetch with a known HIG path instead (see index below) |
| Search returns API docs when you want HIG | Add "human interface guidelines" to query, or fetch HIG path directly |
| HIG page is too broad | Search for the specific sub-pattern (e.g., "empty states" not "content") |
| Not sure what to search for | Check the Quick-Reference Index first |

---

## HIG Quick-Reference Index

Common design patterns mapped to sosumi queries and fetch paths. Check here before searching.

| Pattern | sosumi Search Query | Fetch Path (HIG) | Local Fallback |
|---------|-------------------|-------------------|----------------|
| **Empty states** | `"content unavailable view"` | `design/human-interface-guidelines/providing-help` | `docs/hig/ios-essentials.md` |
| **Lists & tables** | `"lists and tables"` | `design/human-interface-guidelines/lists-and-tables` | — |
| **Navigation patterns** | `"navigation"` | `design/human-interface-guidelines/navigation` | `docs/platforms/ios26-patterns.md` |
| **Modality (sheets/alerts)** | `"modality"` | `design/human-interface-guidelines/modality` | `docs/hig/design-discipline.md` §5 |
| **Tab bars** | `"tab bars"` | `design/human-interface-guidelines/tab-bars` | `docs/platforms/ios26-patterns.md` |
| **Sidebars** | `"sidebars"` | `design/human-interface-guidelines/sidebars` | `docs/platforms/macos-design-patterns.md` |
| **Split views** | `"split views"` | `design/human-interface-guidelines/split-views` | `docs/platforms/macos-navigationsplitview.md` |
| **Toolbars** | `"toolbars"` | `design/human-interface-guidelines/toolbars` | — |
| **Search** | `"search"` | `design/human-interface-guidelines/searching` | — |
| **Color & dark mode** | `"dark mode color"` | `design/human-interface-guidelines/color` | `docs/hig/accessibility.md` |
| **Typography** | `"typography"` | `design/human-interface-guidelines/typography` | `docs/hig/ios-essentials.md` |
| **Spacing & layout** | `"layout"` | `design/human-interface-guidelines/layout` | — |
| **Cards & grouped content** | `"content containers"` | `design/human-interface-guidelines/materials` | — |
| **Buttons** | `"buttons"` | `design/human-interface-guidelines/buttons` | `docs/hig/design-discipline.md` §4 |
| **Menus & actions** | `"menus"` | `design/human-interface-guidelines/menus` | — |
| **Alerts & confirmations** | `"alerts"` | `design/human-interface-guidelines/alerts` | — |
| **Progress & loading** | `"progress indicators"` | `design/human-interface-guidelines/progress-indicators` | — |
| **Accessibility** | `"accessibility"` | `design/human-interface-guidelines/accessibility` | `docs/hig/accessibility.md` |
| **Liquid Glass** | `"liquid glass"` | `design/human-interface-guidelines/materials` | `docs/hig/liquid-glass.md` |
| **Icons & SF Symbols** | `"sf symbols"` | `design/human-interface-guidelines/icons` | — |
| **Drag and drop** | `"drag and drop"` | `design/human-interface-guidelines/drag-and-drop` | — |
| **Onboarding** | `"onboarding"` | `design/human-interface-guidelines/onboarding` | — |
| **Settings** | `"settings"` | `design/human-interface-guidelines/settings` | — |
| **Gestures** | `"gestures"` | `design/human-interface-guidelines/gestures` | — |
| **Animation & motion** | `"motion"` | `design/human-interface-guidelines/motion` | — |

---

## Research Capture Format

### Light Research Note (5 bullets)

```markdown
# Research: {Pattern Name}

**Date:** {YYYY-MM-DD}
**Tier:** Light
**Source:** sosumi — {query or path used}

## Findings

1. {Key HIG principle or recommendation}
2. {How Apple's own apps handle this pattern}
3. {Specific guidance relevant to our use case}
4. {Constraints or gotchas}
5. {Recommended approach for HeiloProjects}
```

### Deep Research Note (Extended)

```markdown
# Research: {Pattern Name}

**Date:** {YYYY-MM-DD}
**Tier:** Deep
**Sources:**
- sosumi: {paths/queries used}
- Exemplars: {apps studied}

## HIG Guidance

{Key principles from Apple's Human Interface Guidelines. Quote specific recommendations.}

## Exemplar Observations

### {App 1}
- How it handles this pattern
- What works well
- What doesn't

### {App 2}
- How it handles this pattern
- What works well
- What doesn't

## Cross-App Patterns

{What's consistent across exemplars? What does Apple's own guidance align with?}

## HeiloProjects Recommendation

{Specific recommendation for our project, grounded in the research above.
Reference which Apple patterns to follow and which to adapt.}
```

---

## Compound Flow

Research compounds across sessions. Follow this flow every time:

```
Check docs/research/ for existing notes on this pattern
  ├── Found (< 30 days old) → Reuse. Reference in your design work.
  ├── Found (> 30 days old) → Quick refresh. Update the note if HIG has changed.
  └── Not found → Research (Light or Deep). Write the note. Reference it.
```

**Never re-research a pattern you've already studied** unless the context has fundamentally changed. The research directory is a compounding knowledge base — each note saves time for every future session.

---

## References

- ux-map Step 1 — model for structured research before design
- `docs/reviews/macos-exemplar-app-analysis.md` — proof the exemplar format works at scale
- `docs/hig/design-discipline.md` — design constraints that research should inform
