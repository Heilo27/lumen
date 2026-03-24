# Design Discipline

> Structural quality constraints for HeiloProjects app screens. Ensures every screen has a clear purpose, one primary action, appropriate modality, and visual restraint. Referenced by design-review, design-forge, and wireframe skills.

These rules catch the class of problems that visual rubrics miss — redundant actions, wrong modality, excessive decoration, unclear purpose. A screen can score perfectly on spacing and typography and still confuse users if it has three "Create" buttons.

---

## 1. Screen Story — Five Questions

**Mandatory pre-design gate.** Answer all five before wireframing, forging, or building.

1. **What is this screen FOR?** (One sentence. If you need two, the screen does too much.)
2. **What is the user's primary action?** (ONE. Not three. One.)
3. **What information does the user need to take that action?** (Only that. Nothing else.)
4. **What would confuse a new user within 3 seconds?** (Remove it.)
5. **What can be removed without losing functionality?** (Remove it.)

**Gate rule:** If the answers reveal multiple primary actions or unclear purpose, the screen must be split or redesigned before proceeding.

### Anti-Pattern

The WKS Play tab had a `+` button in the navigation bar, a "Create New Game" button in the content area, and a banner cell with another "Create New Game" button. Three controls for one action. A user seeing this wonders: "Are these different? Did I miss something? Which one do I tap?"

---

## 2. One Primary Action Rule

Every screen has ONE primary action. One button for it. Period.

### How Apple Does It

| App | "Create New" Pattern | Placement |
|-----|---------------------|-----------|
| **Notes** | Single compose button | Bottom toolbar, right |
| **Reminders** | "New Reminder" text button | Bottom-left of list |
| **Calendar** | Single `+` button | Top-right navigation bar |
| **Contacts** | Single `+` button | Top-right navigation bar |
| **Mail** | Single compose button | Bottom-right floating |

**Pattern:** ONE prominent button, consistently placed, unmistakable purpose.

### Rules

- One primary action per screen, visually prominent (`.borderedProminent` or equivalent)
- All other actions are visually subordinate
- Count every way a user can accomplish each action — if the count is greater than 1, consolidate
- Every button/control must do something unique

---

## 3. Progressive Disclosure Rule

Show a curated subset. Let the user drill deeper if they want. Don't show every access path simultaneously.

### How Apple Does It

| App | Pattern | Complexity Management |
|-----|---------|----------------------|
| **App Store** | Curated sections → "See All" | Shows 4-6 items per section, full list on demand |
| **Music** | Category → drill into genre/mood | Hierarchical — don't show everything at once |
| **Photos** | Tabs (Library/For You/Albums/Search) | Separate concerns into tabs, search is a distinct mode |
| **Settings** | Grouped list with section headers | Visual grouping, no filters or search |

### Rules

- Show only the information needed for the primary action
- Additional information available on demand (tap to expand, "See All", drill-down)
- Filters, search, and quick-selects should not all be visible simultaneously
- If it's not needed in the first 3 seconds, it belongs behind a disclosure

### Anti-Pattern

Showing a scrollable list + filter chips + search bar + quick-select buttons — all visible simultaneously. Each of these is an access path to the same content. Pick one primary path. Offer alternatives progressively.

---

## 4. Button Hierarchy

SwiftUI provides four button styles in a clear hierarchy:

```swift
// Level 1: Primary action (ONE per screen)
Button("Start Game") { }
    .buttonStyle(.borderedProminent)

// Level 2: Secondary actions
Button("Edit Template") { }
    .buttonStyle(.bordered)

// Level 3: Tertiary actions (most common)
Button("Cancel") { }
    .buttonStyle(.borderless)

// Level 4: De-emphasized actions
Button("Delete") { }
    .buttonStyle(.plain)
```

### Rules

- **ONE `.borderedProminent` button per screen.** It's the primary action. Two prominent buttons means zero hierarchy.
- Secondary controls should visually recede — smaller, less color, less prominence
- Size, color, and spacing communicate importance — use them intentionally
- Don't add a button for an action that can be accomplished through direct manipulation (swipe, tap, drag)

---

## 5. Modality Decision Framework

Source: [Apple HIG — Modality](https://developer.apple.com/design/human-interface-guidelines/modality)

### Push vs. Modal Decision Table

| Use Push (Drill-Down) | Use Modal (Sheet) |
|----------------------|-------------------|
| Exploring related content | Self-contained creation task |
| Hierarchical navigation | Requires explicit commit/cancel |
| User is browsing | Task is unrelated to current context |
| Modeless, always reversible | Blocks background intentionally |

### Use a Modal ONLY When

- It's critical to get someone's attention
- A task must be completed OR abandoned to continue
- You need to save important data

### Do NOT Use Modals For

- Navigation between related content (use push)
- Browsing or exploring (use drill-down)
- Showing supplementary information (use inline disclosure)
- Anything the user does frequently (modals add friction)

### Modal Rules

- Keep modal tasks simple, short, and narrowly focused
- If a modal needs sub-navigation, reconsider whether it should be modal
- Always provide clear Done/Cancel
- Cancel must NEVER directly discard data — show confirmation if changes exist
- No nested modals (modal presenting another modal)

### Anti-Pattern

Using sheets for things that should be navigation pushes. Viewing a template's details? Push. Editing settings? Push. Only "create new game" (a self-contained task with commit/cancel) warrants a sheet.

---

## 6. Shadow Restraint

Shadows communicate elevation — "this element is above other content." If everything has a shadow, nothing is elevated.

### Rules

- Define 0-2 shadow levels in your design system
- Apply shadows to specific elevation contexts only (cards floating above content, modals)
- Never use shadows for decoration
- In iOS 26 (Liquid Glass), shadows are replaced by glass materials for navigation/toolbar elements
- If a shadow doesn't answer "what is above what?", remove it

### Anti-Pattern

Drop shadows on everything. If a score card, a button, a header, and a section all have shadows, the visual hierarchy is flat — the shadows cancel each other out.

---

## 7. The Deference Principle

UI supports content, doesn't compete with it.

### Rules

- Content is the hero. Chrome (buttons, toolbars, decorations) recedes
- Padding follows the 8pt grid (4, 8, 12, 16, 24, 32, 48, 64) and varies by grouping
- More whitespace between groups, less within groups — equal padding everywhere is the same as no padding
- Color used for meaning (state, emphasis, semantic), not decoration
- Every visual element earns its place — if it's decorative and doesn't serve the primary action, question it

### The Test

Cover the content areas. If the remaining chrome is more visually prominent than the content was, the UI is competing with its own content.

---

## 8. View Audit Checklist

Run against every screen before implementation. If any answer is wrong, redesign before coding.

### Screen Purpose (4 checks)

- [ ] Can you describe this screen's purpose in ONE sentence?
- [ ] Does the screen have ONE primary action?
- [ ] Is the primary action visually prominent (`.borderedProminent` or equivalent)?
- [ ] Are all other actions visually subordinate?

### Redundancy (3 checks)

- [ ] Count every way a user can accomplish each action. Is it exactly 1?
- [ ] Are there duplicate controls doing the same thing? Remove them.
- [ ] Does every button/control do something UNIQUE?

### Information Hierarchy (4 checks)

- [ ] What does the user's eye land on first? Is that the right thing?
- [ ] Is information grouped logically (related items together, whitespace between groups)?
- [ ] Can anything be hidden behind progressive disclosure (show on demand)?
- [ ] Would a new user know what to do within 3 seconds?

### Navigation (4 checks)

- [ ] Push or modal? (Push for browsing/exploring, modal for self-contained creation tasks)
- [ ] If modal: is the task simple, short, and narrowly focused?
- [ ] If modal: does it have clear Done/Cancel?
- [ ] No nested modals (modal presenting another modal)?

### Visual Restraint (5 checks)

- [ ] Shadows used ONLY for elevation (0-2 levels defined)?
- [ ] Padding follows the 8pt grid and varies by grouping?
- [ ] At most ONE `.borderedProminent` button on screen?
- [ ] Color used for meaning, not decoration?
- [ ] No visual clutter (every element earns its place)?

### Accessibility (5 checks)

- [ ] Minimum 44x44pt touch targets for all interactive elements?
- [ ] Text at least 11pt, supports Dynamic Type?
- [ ] Adequate contrast (4.5:1 text, 3:1 UI)?
- [ ] Accessibility labels on all interactive elements?
- [ ] Reduce Motion alternative for animations?

---

## Quick Reference

| Constraint | Rule | Check |
|-----------|------|-------|
| Screen Story | Five Questions answered before design begins | Brief/spec |
| Primary Action | Exactly ONE visually prominent primary action per screen | Screenshot + AXe |
| Redundancy | Each action has exactly ONE control | AXe button count |
| Progressive Disclosure | Curated subset → drill deeper on demand | Screenshot |
| Button Hierarchy | At most ONE `.borderedProminent` per screen | Code grep |
| Modality | Push for browsing, modal for self-contained creation | Code review |
| Shadow Restraint | 0-2 elevation levels, no decorative shadows | Code grep |
| Deference | UI supports content, doesn't compete | Screenshot |
