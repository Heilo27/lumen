# Lumen Slop Profile

**Purpose:** A persistent, evidence-based list of design patterns Lumen compulsively defaults to. Read this before generating any screen. If you catch yourself reaching for any pattern listed here, stop and choose differently.

**How it grows:** After each slop-detect run (see `.claude/skills/slop-detect/SKILL.md`), findings are appended by domain. Entries include sample counts — if an entry has high counts across multiple runs, it's a deeply embedded default and requires deliberate effort to break.

**How to use it:** This file is a constraint layer, not a checklist. Don't scan it once and move on. Before generating, read the categories relevant to the screen being designed and actively reason about whether you're about to commit one of these patterns.

---

## How to Apply This Profile

**In design-forge briefs:** Add an `## Avoid` section citing relevant entries from this file. Name the specific patterns — don't just say "avoid slop."

**During wireframing:** Before settling on layout structure, check the Layout Defaults section. If the first structure you sketched is on the list, sketch a different one.

**During brand-kit:** Before recommending a palette mode or type scale, check Color & Typography Defaults. If your first instinct is on the list, justify why it's still the right choice before committing.

**During design reviews:** When rating Composition and Layout & Spacing, cross-reference entries here. A screen that avoids rubric violations but still commits 3 defaults from this list should be flagged.

---

## SwiftUI Screen Defaults

*Domain: iOS SwiftUI game scoreboard and stat display screens*
*Last run: 2026-03-23 — 20 samples*

### Layout Defaults

- [20/20] Player name anchored left, score anchored right (`justify-content: space-between`) on every row — don't default to this horizontal split. Consider score above name, score centered, or score-only rows where name is contextually known.
- [18/20] Nav bar with back chevron + centered screen title — reflexive on every screen regardless of navigation context. Consider full-bleed headers, large title styles, or no nav bar for modal/sheet contexts.
- [18/20] 16px border-radius on every card, 12px on every secondary element — two radii, always these two, never justified by content. Don't apply 16px radius as the default card treatment without considering whether cards are the right component at all.
- [16/20] Centering used for anything that feels "important" (scores, winner name, section titles) — don't default to center alignment for emphasis. Left-aligned hierarchy is almost always stronger.
- [20/20] Warm cream/linen background (#F5F0EB, #FAFAF8, #F5F4F0 family) on every light-mode screen — this palette has become Lumen's reflex neutral. Don't reach for it without considering the project's actual color system.
- [Before/after finding] When cream is blocked, Lumen defaults to dark mode instead of finding a third option. The two-default trap: cream → dark, dark → cream. Consider cool gray, warm stone, mid-tone saturated, or actual project surface tokens.

### Visual Defaults

- [19/20] Dark background (#1a1a2e, #1C1C1E, deep navy/charcoal) as the reflex for "exciting" game states (victory, live game, tournament) — dark mode is being used as a signal for intensity rather than as a considered appearance choice. Don't switch to dark just because the context is competitive.
- [18/20] `linear-gradient` applied somewhere on screen as a texture reflex (progress bars, headers, badges, score fills) — gradients appear even when they communicate nothing. Don't use gradient as default polish.
- [17/20] Box shadow on every white card (`box-shadow: 0 2px 8px rgba(0,0,0,0.06)`) — applied without discrimination to every card surface including informational blocks that don't need elevation. Don't shadow everything.
- [17/20] White cards on warm cream page background as the default depth model — one layer of elevation, always. Don't default to this; consider flat surfaces, tinted cards, or no-card list rows.
- [20/20] Heavy top / medium middle / light bottom composition on every screen — nav bar hero, player rows, bottom CTA. No screens explored bottom-heavy, middle-focused, or edge-to-edge compositions.

### Component Defaults

- [17/20] Circular avatar with player initials (40-48px circle, colored background, 2-letter initials centered) for every player representation — don't default to this. Consider player color blocks, sport-style jerseys, emoji, or names alone.
- [20/20] Rank or position indicator on every player in every context (1st/2nd/3rd, rank badges, ordinal text) — rank is shown even on mid-game provisional screens and historical logs where it's meaningless. Don't show rank reflexively; show it only when rank is the point of the screen.
- [20/20] Score change/delta indicator (↑↓ arrows, "+N this round") present on every screen — even static historical records show deltas. Don't add delta callouts unless the change is the reason the user is looking at the screen.
- [17/20] Horizontal progress/fill bar beneath player rows showing relative score proportion — appears even when the score gap makes the bar a single pixel wide on one side. Don't add progress bars unless the relative position is uncertain and meaningful.
- [14/20] Trophy 🏆 or crown 👑 emoji on winner — applied reflexively to any screen that has a winner including low-stakes historical summaries. Don't use winner emoji by default; it cheapens the signal.
- [10/20] "Score Gap: +44" derived-stat callout as a separate section below the main scoreboard — this restates information already visible as player scores. Don't add derived stats that repeat visible data.
- [10/20] Round progress as filled/empty dot-pips (● ● ● ○ ○) — same component appeared in 4+ samples independently for showing rounds completed. Reflexive round indicator.

### Color Defaults

- [17/20] Coral/orange (#E8735A, #FF6B6B, #F5A623 family) as the reflex accent color — appears in 85% of samples even when the prompt didn't specify warmth. Don't reach for coral as default; use the project's actual accent.
- [14/20] Single accent color applied liberally to borders, buttons, icons, progress fills, and badges (5+ uses per screen) — accent color loses its signaling value when used everywhere. Reserve it for one or two semantic roles per screen.
- [10/20] Blue/teal as reflexive secondary accent when a second color is needed — always the complement to coral in an obvious warm/cool pairing. Don't default to the obvious complement.
- [9/20] Purple used reflexively for "special" or "premium" contexts (records, tournaments, personal bests) — purple = distinction is a Lumen reflex.

### Copy Defaults

- [20/20] Score labeled "POINTS" or "PTS" beneath every number — small-caps subtitle below every large number. Don't label units when they're contextually obvious.
- [20/20] Player names bolded in every context regardless of hierarchy need — even secondary players in 6-person lists are bold. Don't bold names as a reflex; use weight to establish hierarchy, not to mark player-ness.

---

## Landing Page / Web Defaults

*Domain: SaaS landing pages, marketing sites, HTML/CSS*
*Source: Adapted from unslop react-design.md profile (20 samples, 2026-03-23)*

### Layout

- Don't default to the fixed top navbar with logo left, 3-4 links, CTA button right
- Don't use blurred glass nav chrome as the default header treatment
- Don't default to: hero → proof strip → features → pricing → testimonials → closing CTA
- Don't make every hero a centered headline block floating in a max-width column with two buttons
- Don't add a stats row under the hero as a reflex
- Don't add a logo bar or trust strip just because the page feels empty
- Don't stretch weak content into giant viewport-height sections to manufacture "premium"

### Visual

- Don't rely on radial glows, blurred orbs, or haze behind the hero as the main visual idea
- Don't stack `linear-gradient` and `radial-gradient` everywhere just to feel designed
- Don't default technical products to charcoal/ink + cyan/teal/lime/purple glow
- Don't default friendly products to white/cream + sky/amber/sage/coral accents
- Don't use gradient text on the key word in H1 as the main flourish
- Don't use frosted glass cards or translucent panels as default polish
- Don't add grid textures, dot fields, or fake noise just to fill space

### Typography

- Don't reach for Inter by default
- Don't fake originality by pairing one serif display face with a generic sans system
- Don't switch to JetBrains Mono / DM Mono / Space Mono just because the product is for developers
- Don't use typography as a brand shortcut while leaving the layout completely generic

### Components

- Don't default pricing to three vertical cards with the middle tier featured
- Don't present three tiers as cards AND again in a comparison table
- Don't use a "Most Popular" badge as the automatic way to make pricing feel real
- Don't default testimonials to five stars + one quote + round avatar
- Don't default FAQ to hairline rows with plus icon on the far right
- Don't isolate the money-back guarantee in a tiny rounded badge at the bottom

### Copy

- Don't use "Trusted by…", "Loved by…" by default
- Don't use floating proof numbers like "2,400+", "99.9%", "4.9/5" unless they're real
- Don't use "Built for…" as the framing line
- Don't use "Everything your team needs" or close variants
- Don't use "Ready to…?" as the closing CTA headline
- Don't use "Simple, honest pricing" or "Plans that scale"
- Don't default CTA copy to "Get Started", "Start Free Trial", "Book a Demo", "Talk to Sales"

---

## Writing / Copy Defaults

*Domain: UI microcopy, error messages, button labels, empty states*
*Source: Adapted from unslop writing.md profile (100 samples, 2026-03-23)*

### Banned Phrases (never use)

- "In today's [adjective] landscape/world/era"
- "It's not just about X — it's about Y"
- "Here's the thing" / "Here's why that matters"
- "Let's dive in" / "Let's dive deeper" / "Let's unpack this"
- "At its core" / "At the end of the day"
- "This is where things get interesting"
- "But here's the catch"
- "The reality is"
- "Make no mistake"
- "Perhaps most importantly"
- "The good news is" / "The bad news is"

### Structural Patterns to Avoid

- Don't start with a sweeping statement about the state of the world before narrowing to the topic
- Don't end with a paragraph that restates the thesis in grander terms than the piece warrants
- Don't organize everything as: intro hook → context → 3-5 sections → takeaway → CTA
- Don't use rhetorical questions as transitions between sections

### Word-Level Bans

- Don't use: landscape, paradigm, leverage, robust, seamless, ecosystem, holistic, nuanced, compelling, innovative, crucial, essential, fundamental
- Don't use "delve" or "delve into"
- Don't use "navigate" metaphorically
- Don't use "unlock" metaphorically

---

## Slop-Detect Run History

| Date | Domain | Samples | Key Findings | Profile Section |
|------|--------|---------|--------------|-----------------|
| 2026-03-23 | SwiftUI game scoreboard / stat display screens | 20 | Dark bg as excitement reflex (19/20), initials circle on every player (17/20), progress bar whether useful or not (17/20), rank shown even when meaningless (20/20) | SwiftUI Screen Defaults |

*After each run, append a row and update the relevant domain section above.*

---

## How Entries Are Added

Entries come from two sources:

1. **slop-detect runs** — automated sample generation + pattern analysis. Counted, specific, domain-scoped. See SKILL.md for protocol.
2. **Manual forge observations** — after a design-forge, if the evaluation identifies a repeated default that wasn't caught by slop-detect, add it here with a note: `[Manual, YYYY-MM-DD]`.

**Format for new entries:**
```
- [N occurrences / Manual, YYYY-MM-DD] Brief description of the pattern
```

Drop the count prefix once a pattern is well-established (appears 3+ runs) — at that point it's a known default, not a statistical observation.
