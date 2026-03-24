# Lumen — Learnings

Discoveries made during real project work. Each agent run that produces a meaningful insight appends here.

---

## Format

### [Date] — [Project] — [Task]
**What:** [What was done]
**Discovery:** [What was learned that wasn't known before]
**Applies to:** [Other contexts where this applies]
**Impact:** [How this changes future behavior]

---

## Entries

---

### 2026-03-19 — IronholtChronicles — Art Generation Pass 1
→ Promoted to lumen.yaml [2026-03-24]: Pencil preflight check, prompt-documentation pivot when Pencil unavailable — now in pencil_rules.preflight.

**Kept (project-specific):**
- CHARACTER-DESIGN-SPEC maps enemy_ids 1:1 to factions. Cinderborn "Emberling" = enemy_skirmisher (fast unit); "Slag" name superseded.
- Prompt documentation file at `.claude/scratch/lumen-art-gen.md` is the reproducible spec for the full art generation pass.

### 2026-03-19 — Knowledge Upgrade — App Design Research + fal.ai Verification
→ Promoted to lumen.yaml [2026-03-19]: fal.ai pricing, image gen alternatives, UX psychology constants, onboarding stats, dark pattern legal liability, Nielsen heuristics. All now in profile domain rules, ux_psychology, and image_generation sections.

---

### 2026-03-15 — DSVideo — Pencil Redesign (TASK-059/060)
→ Promoted to lumen.yaml [2026-03-19]: Lucide icon names, stock image query length, curly quote SyntaxError, fill_container spacer behavior — all now in pencil_rules section.

**Kept (project-specific):**
- For dark cinematic media apps: pure black (#000000) backgrounds outperform dark gray — more immersive and content-forward. Reserve surface colors (#111111, #1C1C1E) for interactive elements.
- Section A wireframes (annotated with amber #FFB547 text) are an effective before/after communication pattern for engineers.

---

### 2026-03-13 — Castle of the Winds — Modernization Revision Pass
→ Promoted to lumen.yaml [2026-03-19]: G() as frame fill, cornerRadius:100 for circles, flex vs layout:null, G() on grid containers — all now in pencil_rules section.

**Kept (project-specific):**
- Paper doll silhouettes: 3 horizontal rows (HEAD, MID with arm+torso+arm, LEGS). Each part #1A1A1A fill, #444-#555 stroke. 5-6px Space Mono labels. Works at 170px panel height.
- Alternating row backgrounds: set fill per odd row (#1A1A1A), leave even rows transparent. padding [4,0] for rhythm.

---

### 2026-02-24 — StoryBook — Design System Wiring

**What:** Full project audit of StoryBook component catalog.

**Kept (project-specific):**
- StoryBook uses ComponentKit at `Packages/ComponentKit/`. Read `COMPONENTS.md` and token files in `Foundation/` before any design work.
- StoryBook is Storybook.js for Swift (component browser), NOT an Interface Builder-style visual editor.
- App views use raw SwiftUI, not SB components — opportunity to adopt SBButton, SBCard, SBListItem etc.
- Project reference: `~/Documents/Development/lumen/docs/projects/storybook-design-system.md`

---

### 2026-02-20 — Research Session — Design Expertise Leveling
→ Promoted to lumen.yaml [2026-03-19]: Liquid Glass rules, OKLCH workflow, fal.ai model selection, .navigationTransition, iOS 26 icon compatibility — all now in profile platforms, domain rules, and image_generation sections.

---

### 2026-02-20 — My-Winslow — Dark Mode Audit & Fix
→ Promoted to lumen.yaml [2026-03-19]: SurfacePrimary token, Color.white anti-pattern, Color(white:) anti-pattern, shadow colors leave-as-is, system colors auto-adapt, Color(UIColor{trait}) pattern, xcassets creation pattern — all now in dark_mode section and anti_patterns.

---

### 2026-02-20 — My-Winslow — Dark Mode Heat Map & Brand Colors
→ Promoted to lumen.yaml [2026-03-19]: Heat map desaturation rule, low-luminance brand color visibility, WCAG AA vs AAA thresholds for UI elements vs text, Color.fromHex migration pattern — all now in dark_mode and domain rules sections.

---

### 2026-02-20 — My-Winslow — Modern Mode Palette Design
→ Promoted to lumen.yaml [2026-03-19]: Single-hue-family scales for colorblind+emotional safety, inverted luminance strategies for light/dark heat maps, adaptive text color per tier — all now in domain rules section.

---

### 2026-02-28 — AIForge — Complete UI/UX Design System (5 deliverables)
→ Promoted to lumen.yaml [2026-03-19]: Dark-mode-first strategy, two-layer Swift token architecture, 60-30-10 accent discipline — now in dark_mode and domain rules sections.

**Kept (project-specific):**
- Developer-audience apps demand restraint: "high-end gym / flight simulator" aesthetic, not cute. Single warm accent, dark-first, SF Symbols only, no custom fonts.
- "Forge" metaphor extended naturally into color system (Forge Amber, Forge Iron, Forge Steel) — metaphor->palette is more productive than palette->metaphor.
- Canvas-drawn radar charts need manual `.accessibilityLabel` listing all scores as text.
- Drag-and-drop games must check `UIAccessibility.isVoiceOverRunning` and suppress `.gesture()` when true.
- Reduced motion for ceremonies: replace confetti with static display but keep haptics + progressive text reveal. Never reduce to just "it appeared."
- Project reference: `/Volumes/Macintosh SSD/Documents/Development/lumen/docs/designs/aiforge/`

---

### 2026-03-05 — TuneScribe — Full Design System (4 deliverables)
→ Promoted to lumen.yaml [2026-03-19]: ButtonStyle placement rule, .system(size:) anti-pattern, SF Symbol substitution anti-pattern — now in anti_patterns section.

**Kept (project-specific):**
- Music utility tension: warmth (amber accent, warm stone neutrals) in the shell, neutrality in notation display. Never apply brand color to notation body.
- Monospace tab notation + Dynamic Type accessibility sizes: enable horizontal scroll, don't reflow.
- Single-primary-flow utility apps: NavigationStack, not TabBar. If 80% of sessions use one linear path, omit TabBar.
- `emberLight` (#EDB564) on dark backgrounds passes AA only as "large text" (14pt+ bold or 18pt+ regular). Verify label size classification before claiming compliance.
- Waveform visualizers: `.accessibilityHidden(true)` — timer with `.accessibilityAddTraits(.updatesFrequently)` is the accessible state signal.
- Touch target compliance (44pt WCAG) is separate from design spec compliance (spec height). Audit both.
- Project reference: `/Volumes/Macintosh SSD/Documents/Development/TuneScribe/docs/design/`

---

### 2026-03-10 — Fathom — Safety-Critical Dive Computer Design System
→ Promoted to lumen.yaml [2026-03-19]: AAA (7:1) for safety-critical data, three-indicator rule, no-animation on safety screens, OKLCH monotonic lightness for colorblind heatmaps — all now in domain rules section.

**Kept (project-specific):**
- watchOS Dynamic Type should be DISABLED on safety-critical screens (fixed sizes for underwater readability at arm's length).
- Pure black OLED backgrounds (oklch(0.08 0.02 260)) make AAA contrast trivial — white text achieves 15.8:1.

---

### 2026-03-11 — Foreman — Field Service Management Design System (5 deliverables)
→ Promoted to lumen.yaml [2026-03-19]: 48pt field-worker targets, three-indicator rule for outdoor apps, no hidden gestures, dark-first for dispatch, emergency color distinct from accent — all now in domain rules section.

**Kept (project-specific):**
- Side-by-side buttons break for one-handed use except Navigate + Call pair (most common field actions, distinct icons, muscle memory).
- Emergency "+" button uses statusCallout (Hazard Amber) distinct from foremanOrange (primary accent). Amber glow shadow separates emergency from standard CTAs.
- Project reference: `/Volumes/Macintosh SSD/Documents/Development/Foreman/docs/design/`

---

### 2026-03-12 — TuneScribe — App Icon Generation with fal.ai
→ Promoted to lumen.yaml [2026-03-19]: response_url vs status_url, recraft-v3 WebP output, two-stage pipeline — all now in fal_ai_operations section.

**Kept (project-specific):**
- Treble clef + microphone beats single-element for music transcription icon (shows both input and output).
- recraft-v3 `digital_illustration` style produces metallic depth; use `vector_illustration` for strictly flat.
- Winning recraft-v3 prompt preserved in project docs.

---

### 2026-03-13 — Castle of the Winds — iOS Art Style Study
→ Promoted to lumen.yaml [2026-03-19]: Space Mono as correct monospaced font, G() requires saved file — now in pencil_rules section.

**Kept (project-specific):**
- Retro pixel art token set: black=#000000 (bg), #1A1A1A (elevated), #333333 (border), amber #FF8C00 (HP), blue #4488FF (MP), red #FF4444 (damage), silver #C0C0C0 (secondary text). Beveled panel = #1A1A1A fill + 2px #555555 stroke, no corner radius.
- 9x9 tile grid pattern: outer frame 288x288 layout:vertical gap:2, row frames fill_container layout:horizontal gap:2, cell rects fill_container.

---

### 2026-03-13 — Castle of the Winds — Pass 3 fal.ai textures + spell screen
→ Promoted to lumen.yaml [2026-03-19]: G() on grid container, generated image paths — now in pencil_rules section.

**Kept (project-specific):**
- fal.ai MCP is NOT installed — only Pencil MCP G() is available for in-design image generation.
- Pencil-generated images at ./images/generated-<timestamp>.png; batch_get fill.url to find path, cp to Assets/.
- Wall vs floor: wall = fill #0A0A0A + stroke #555555 (1px). Lighter stroke on darker fill creates boundary.
- Spell Book layout: Status Bar -> Nav Bar -> Category Tabs -> Spell List (fill_container) -> Detail Panel (fixed height).

---

### 2026-03-12 — Knowledge Mining — www-impeccable Design Library
→ Promoted to lumen.yaml [2026-03-19]: AI Slop Test + 11 named anti-patterns, gray-on-color fix, 4pt grid, motion 100/300/500 rule, accent discipline, 8-state model, undo > confirmation — all now in anti_patterns and domain rules sections.

---

### 2026-03-19 — IronholtChronicles — Visual Identity Spec
→ Promoted to lumen.yaml [2026-03-24]: Metaphor-to-palette approach for game design systems; OKLCH >60-degree faction hue spacing for colorblind safety — now in game_ux_principles.game_design_system and specialized.oklch_details.

---

### 2026-03-19 — IronholtChronicles — Character Design Spec
→ Promoted to lumen.yaml [2026-03-24]: Naming migration strategy and uneven distribution acceptance — now in game_ux_principles.art_production.naming_migration.

**Kept (project-specific):**
- Enemy roster: 14 IDs mapped to 3 factions (5/4/3 distribution). Thornwatch 3 enemies (including split mechanic) have outsized battlefield presence.
- Spec: 6 troop types with tier progression, 3 heroes with 78-frame animation tables, 4 guild building types, sprite sheet standards.
- Cinderborn Emberling (enemy_skirmisher) creates visual surprise via fast low-trajectory movement.

### 2026-03-19 — IronholtChronicles — Level Design Spec
**Kept (project-specific):**
- SpriteKit y-up: y=0 bottom, y=430 top (scaleMode=resizeFill, no anchorPoint override). Path array order = movement direction — PathFollower follows waypoints in order regardless of coordinate direction.
- Levels.json had paths high-y→low-y (incorrect); redesigned to low-y spawn→high-y castle (ascending left→right). All 10 levels now have 12-18 path points (was 4-6).
- Technical, not design-domain — escalate SpriteKit path coordinate issues to Scotty/Geordi.

### 2026-03-19 — IronholtChronicles — Art Checklist + Design Bible
→ Promoted to lumen.yaml [2026-03-24]: P1/P2/P3 priority-tiered art production checklist pattern — now in game_ux_principles.art_production.priority_tiers.

**Kept (project-specific):**
- ART-CHECKLIST.md: 2,155 total assets, 380 P1-critical. Sprite folder has 41 legacy-named assets (enemy_grunt_idle_01.png → canonical enemy_shade_idle_01.png).
- DESIGN-BIBLE.md: 10 sections including faction DNA checklists and golden rules — prevents style drift across multiple artists.
- Project bottleneck: art pipeline volume (2,155 assets). Filter-by-priority checklist essential for parallel production.

---

### 2026-03-22 — ChoreTracker — App Icon Generation and Installation
→ Promoted to lumen.yaml [2026-03-24]: PIL/Pillow as Pencil-down fallback for icon generation; xcodegen asset catalog wiring pattern; modern iOS universal icon format — now in image_generation.pencil_down_fallback and image_generation.xcodegen_asset_catalog.
