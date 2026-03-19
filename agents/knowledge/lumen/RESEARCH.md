# Lumen — Research

Self-directed research to improve domain knowledge. Agents can read this before starting work to benefit from prior research.

---

## Format

### [Date] — [Topic]
**Source:** [URL or document]
**Summary:** [Key findings]
**Applies to:** [When to use this knowledge]

---

## Entries

---

## 2026-03-12 — Source: www-impeccable — AI Slop Anti-Patterns (Named Catalog)
→ Promoted to lumen.yaml [2026-03-19]: All 11 named anti-patterns now in anti_patterns section with visual signatures and fixes.

**Kept (reference detail):**
- "AI Slop Test": If you showed this to someone and said "AI made this," would they believe you immediately? If yes, that's the problem.
- SwiftUI manifestations: "Cardocalypse" = nested ZStack with multiple RoundedRectangle backgrounds. "Massive icons" = oversized SF Symbol with colored background in list rows. "Purple gradients" = LinearGradient from purple to blue everywhere.

---

## 2026-03-12 — Source: www-impeccable — Color System: Advanced Rules Beyond WCAG
→ Promoted to lumen.yaml [2026-03-19]: Chroma at extremes, tinted neutrals, 60-30-10 as weight, gray-on-color, absolute black/white, dark mode elevation, alpha transparency — all now in domain rules.

**Kept (reference detail):**
- Two-layer semantic architecture: Primitive tokens (`--blue-500: oklch(60% 0.15 250)`) + Semantic tokens (`--color-primary: var(--blue-500)`). For dark mode, redefine only semantic layer.
- iOS mapping: tinted neutral = `Color(UIColor { trait in ... })` with tiny OKLCH chroma. Elevation-through-surface = sheet/card backgrounds in dark mode.

---

## 2026-03-12 — Source: www-impeccable — Typography: Advanced System Rules
→ Promoted to lumen.yaml [2026-03-19]: Vertical rhythm, 5-size system, one-font principle, dark mode line-height — all now in domain rules.

**Kept (reference detail):**
- Inter alternatives: Instrument Sans, Plus Jakarta Sans, Outfit. Editorial: Fraunces, Newsreader, Lora.
- OpenType features: `tabular-nums` for data tables, `diagonal-fractions` for measurements, `all-small-caps` for abbreviations, `ligatures: none` for code blocks.
- Fluid type: `clamp(min, 5vw + 1rem, max)`. Not for button labels or UI element labels.
- iOS mapping: Dynamic Type styles = modular scale. `.monospacedDigit()` = tabular-nums. SF Pro is sufficient for most apps.

---

## 2026-03-12 — Source: www-impeccable — Motion Design: Precise Timing and Easing Rules
→ Promoted to lumen.yaml [2026-03-19]: 100/300/500 rule, easing curves, 80ms threshold, reduced motion — all now in domain rules.

**Kept (reference detail):**
- Specific easing curves: ease-out-quart `cubic-bezier(0.25, 1, 0.5, 1)` (default), ease-out-quint `cubic-bezier(0.22, 1, 0.36, 1)`, ease-out-expo `cubic-bezier(0.16, 1, 0.3, 1)`, ease-in `cubic-bezier(0.7, 0, 0.84, 0)` (exiting), ease-in-out `cubic-bezier(0.65, 0, 0.35, 1)` (toggles).
- Perceived performance: preemptive start (begin transitions while loading), early completion (progressive content), optimistic UI (immediate update, graceful failure).
- Counter-intuitive: too-fast responses decrease perceived value for complex operations. 200-400ms delay signals "real work."
- Stagger cap: 10 items at 50ms = 500ms. Cap at first N items; >300ms total stagger feels slow.
- Height animation: `grid-template-rows: 0fr -> 1fr` instead of direct height (GPU-friendly).
- iOS: `.animation(.easeOut(duration: 0.25))` for state changes, `.animation(.spring(response: 0.5, dampingFraction: 0.7))` for entrances.

---

## 2026-03-12 — Source: www-impeccable — Spatial Design and Layout System
→ Promoted to lumen.yaml [2026-03-19]: 4pt grid, squint test, cards-are-optional, hierarchy through multiple dimensions — all now in domain rules.

**Kept (reference detail):**
- Optical alignment: text at margin-left:0 looks indented (letterform whitespace). Use -0.05em for flush. Play icons shift right; arrow icons shift toward direction.
- Icon buttons: 24px visual size with 44px touch target via inset: -10px.
- Semantic z-index scale: dropdown(100), sticky(200), modal-backdrop(300), modal(400), toast(500), tooltip(600).
- Shadows: if you can clearly see a shadow, it's probably too strong. Shadows are subconscious depth signals.

---

## 2026-03-12 — Source: www-impeccable — Interaction Design: Eight States and Keyboard Patterns
→ Promoted to lumen.yaml [2026-03-19]: 8-state model now in domain rules. Undo > confirmation now in anti_patterns.

**Kept (reference detail):**
- Focus ring: `:focus-visible` (not `:focus`), 2-3px thick, offset from element, 3:1 contrast minimum.
- Roving tabindex: one item tabindex="0", rest "-1", arrow keys move within, Tab moves to next component.
- Gesture discoverability: swipe-to-delete is invisible. Always: partially reveal action, coach marks on first use, visible fallback menu.
- Modal focus: native `<dialog>` with `showModal()` for automatic focus trap. Or `inert` on background.
- iOS: `.focusable()` + `@FocusState` for keyboard. Always pair swipe actions with context menu equivalents.

---

## 2026-03-12 — Source: www-impeccable — UX Writing: Formulas and Anti-Patterns
→ Promoted to lumen.yaml [2026-03-19]: Button label formula, error 3-part formula, empty state structure, terminology consistency, translation planning — all now in ux_writing section.

**Kept (reference detail):**
- Voice vs tone: Voice = brand personality (consistent). Tone = adapts to moment (celebratory for success, empathetic for errors, serious for destructive). Never humor for errors.
- iOS: Alert buttons always specific ("Delete Contact" / "Keep Contact"), never "Yes"/"No". Destructive = `.destructive` role.

---

## 2026-03-12 — Source: www-impeccable — Design Critique Framework and Evaluation Vocabulary
→ Promoted to lumen.yaml [2026-03-19]: 10-dimension critique, direction vocabulary, polish checklist — all now in design_critique section.

**Kept (reference detail):**
- Bolder diagnosis: generic choices, timid scale, low contrast, static, predictable, flat hierarchy.
- Quieter diagnosis: high saturation, contrast extremes, too many bold elements, animation excess, complexity.
- Quiet fix: saturation 70-85%, 10% accent, more whitespace, remove decorative.
- Bold fix: 3-5x scale jumps, break the grid, asymmetric, dominant color 60%, texture/depth (not glassmorphism).

---

## 2026-03-19 — Agentic UX: The 2026 Paradigm Shift
→ Promoted to lumen.yaml [2026-03-19]: Transparency, trust scaffolding, override controls, status communication, failure recovery, act-then-explain pattern — all now in agentic_ux section.

---

### Archived/Superseded Entries (removed — content now in lumen.yaml)

The following entries were removed because their content has been fully promoted to the profile:
- 2026-02-20 — Apple HIG: Liquid Glass Design Language
- 2026-02-20 — iOS App Icon Design: Liquid Glass + 2025-2026 Trends
- 2026-02-20 — OKLCH Color System: Tools, Adoption, and Design Token Integration
- 2026-02-20 — fal.ai: Image Generation Models, API, and Pricing (2025-2026)
- 2026-03-19 — fal.ai Status Update + AI Image Generation Alternatives
- 2026-03-19 — App Design Psychology: The Constants
- 2026-03-19 — Mobile UX Research: Onboarding, Retention, Behavior
- 2026-02-20 — SwiftUI Design Systems: 2025 Patterns and Animation Updates

---
