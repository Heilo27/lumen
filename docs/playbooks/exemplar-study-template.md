# Exemplar Study Template

> Reusable template for analyzing how reference apps handle a specific design pattern. Generalized from the macOS exemplar app analysis (`docs/reviews/macos-exemplar-app-analysis.md`).

Use this template during Deep Research (see `docs/playbooks/design-research.md`) when studying how established apps solve a design problem before committing to a solution.

---

## Template

Copy the structure below into `docs/research/{YYYY-MM-DD}-{pattern}.md`:

```markdown
# Exemplar Study: {Pattern Name}

**Date:** {YYYY-MM-DD}
**Context:** {Why are we researching this? What design problem triggered the study?}
**Platform:** iOS / macOS / Both

---

## Apple HIG Guidance

{Fetch the relevant HIG page via sosumi. Summarize key principles.
Quote specific recommendations that apply to our use case.
Note any platform-specific differences (iOS vs macOS).}

**Source:** {sosumi path or search query used}

---

## App Studies

### {App 1 — Apple first-party preferred}

**How it handles {pattern}:**
- {Specific interaction model}
- {Layout and visual treatment}
- {Edge cases — empty state, error, loading}

**What works:**
- {Strength 1}
- {Strength 2}

**What doesn't:**
- {Weakness or limitation}

---

### {App 2}

**How it handles {pattern}:**
- {Specific interaction model}
- {Layout and visual treatment}
- {Edge cases}

**What works:**
- {Strength 1}
- {Strength 2}

**What doesn't:**
- {Weakness or limitation}

---

### {App 3 — optional}

**How it handles {pattern}:**
- {Observations}

**What works / What doesn't:**
- {Key takeaways}

---

## Cross-App Patterns

{What's consistent across all studied apps?}

1. {Common pattern 1 — e.g., "All three apps use inline creation, never modals"}
2. {Common pattern 2}
3. {Common pattern 3}

{What varies? When do approaches diverge, and why?}

---

## HeiloProjects Recommendation

**Recommended approach:** {Specific pattern to adopt, grounded in the research}

**Why:** {Which exemplars support this? What HIG principles align?}

**Adapt, don't copy:** {How our context differs — project constraints, target audience, platform}

**Implementation notes:**
- {Specific SwiftUI patterns, components, or tokens to use}
- {What to watch out for}
```

---

## Which Apps to Study

Reference table mapping common design patterns to recommended exemplar apps. **Always include at least one Apple first-party app** — they define platform conventions.

### iOS Patterns

| Pattern | Apple First-Party | Third-Party Exemplars |
|---------|------------------|----------------------|
| **Empty states** | Notes, Reminders, Files | Things, Bear |
| **Lists & rows** | Settings, Mail, Reminders | Things, Todoist |
| **Cards & grids** | App Store, Photos | Pinterest, Dribbble |
| **Modality (sheets)** | Calendar, Reminders, Contacts | Things (Quick Entry) |
| **Tab navigation** | Music, App Store, Health | Spotify, Instagram |
| **Search** | Spotlight, App Store, Maps | Craft, Obsidian |
| **Onboarding** | Health, Journal, Fitness | Headspace, Duolingo |
| **Settings & preferences** | Settings app | — |
| **Drag and drop** | Files, Photos, Notes | — |
| **Progress & streaks** | Fitness, Health | Duolingo, Headspace |
| **Dashboard / summary** | Health, Fitness, Stocks | — |
| **Creation flow** | Notes, Reminders, Calendar | Things, Craft |
| **Detail views** | Contacts, Health, Stocks | — |
| **Inline editing** | Reminders, Notes | Bear, Craft |
| **Alerts & confirmations** | Photos (delete), Files | — |
| **Floating action button** | Mail (compose) | — |
| **Segmented controls** | Maps, Music, App Store | — |
| **Swipe actions** | Mail, Reminders | Things |

### macOS Patterns

| Pattern | Apple First-Party | Third-Party Exemplars |
|---------|------------------|----------------------|
| **Sidebar navigation** | Notes, Music, Finder | Things, Bear, Craft |
| **Three-column layout** | Mail, Notes, Finder | Bear, Reeder |
| **Inspector panels** | Xcode, Keynote, Preview | Bear (info panel) |
| **Toolbar** | Finder, Preview, Pages | — |
| **Keyboard-first navigation** | Finder, Mail | Things (Type Travel), Obsidian |
| **Context menus** | Finder, Mail, Notes | — |
| **Multi-window** | Notes, Xcode, Preview | Day One |
| **Responsive columns** | Mail, Notes | Reeder, Bear |

---

## Guidelines

1. **Study 2-3 apps maximum.** More than three yields diminishing returns and delays the design.
2. **Apple first-party first.** They set platform conventions. Third-party apps are supplementary.
3. **Observe the pattern, not the aesthetic.** You're studying interaction models, not copying visual style.
4. **Note edge cases.** How does the app handle empty state, error, loading, long content? These reveal design maturity.
5. **Time-box.** A study should take 10-15 minutes total, not an hour. You're gathering enough to make an informed decision, not writing a thesis.
6. **Reuse existing studies.** Check `docs/research/` and `docs/reviews/` before starting. The macOS exemplar analysis (`docs/reviews/macos-exemplar-app-analysis.md`) already covers sidebar, modality, multi-view, and keyboard patterns.
