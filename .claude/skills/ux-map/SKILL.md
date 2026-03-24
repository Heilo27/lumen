---
name: ux-map
description: Structured UX mapping for HeiloProjects apps. Produces app maps, user journey
  diagrams, screen inventories, and game state diagrams. Uses Mermaid for visual
  output. Activates when starting a new feature area, onboarding to a project's UX,
  or mapping user flows before design work.
user-invocable: true
---

# UX Map

Produce structured visual maps of an app's user experience — screen inventory, navigation flows, user journeys, and state machines. Outputs Mermaid diagrams (rendered to SVG/PNG) and structured Markdown.

## When to Activate

Use this skill when:
- Starting design work on a new app or feature area (need to understand the terrain)
- Mapping all screens and navigation paths for an existing or planned app
- Documenting user journeys through key tasks
- Modeling game states and transitions (BeatSmart, etc.)
- Preparing context before a Design Forge (know what exists before designing what's new)

Do NOT use for:
- Evaluating visual design quality (use design-review)
- Generating UI code (use design-forge)
- Architecture/code diagrams (use mermaid directly)

## Prerequisites

### Mermaid CLI

```bash
# Verify installed
which mmdc || npm install -g @mermaid-js/mermaid-cli
```

### Project Context

Read the target project's documentation before mapping:
- PRD or product requirements
- Existing design docs
- ARCHITECTURE.md or equivalent
- Game design doc (for games)
- Current source code (SwiftUI views, navigation structure)

---

## The Protocol

### Step 1: Research

Before drawing anything, build a complete mental model of the app:

**From documentation:**
- Read PRD/requirements for intended features and user goals
- Read design docs for visual structure and flow descriptions
- Read game design docs for state machines and interaction patterns

**From code (if exists):**
- Glob for SwiftUI views: `**/*View.swift`, `**/*Screen.swift`
- Identify navigation structure: `NavigationStack`, `TabView`, `.sheet()`, `.fullScreenCover()`
- Find state machines: enums with associated values, `@State` navigation variables
- Map data flow: what data each screen needs, where it comes from

**Capture findings** in a scratch note before diagramming.

### Step 2: Screen Inventory

Produce a structured table of every screen in the app (existing + planned):

```markdown
## Screen Inventory

| # | Screen | Purpose | Nav Context | Data Needs | Status |
|---|--------|---------|-------------|------------|--------|
| 1 | Title Screen | App entry, branding | root | None | Built |
| 2 | Main Menu | Mode selection | root | None | Built |
| 3 | Join Lobby | QR/code entry for guests | presented | Room code | Planned |
| 4 | Host Lobby | Player list, start game | pushed | Players, room | Planned |
...
```

**Fields:**
- **Screen**: Human-readable name
- **Purpose**: What the user accomplishes here (one sentence)
- **Nav Context**: How it's presented (root, pushed, presented, sheet, tab, overlay)
- **Data Needs**: What data the screen requires to render
- **Status**: Built, In Progress, Planned, or Blocked

### Step 3: App Map

Create a Mermaid flowchart showing all screens and navigation relationships:

```mermaid
---
title: App Name — App Map
---
flowchart TD
    subgraph "Entry"
        title([Title Screen])
        menu[Main Menu]
    end

    subgraph "Game Setup"
        host[Host Lobby]
        join[Join Lobby]
    end

    title --> menu
    menu -->|"Start Game"| host
    menu -->|"Join Game"| join
```

**Conventions:**
- Use `([Stadium])` shape for entry/exit points
- Use `[Rectangle]` for standard screens
- Use `{Diamond}` for decision points / branching
- Use `subgraph` to group related screens by feature area
- Label arrows with the user action that triggers navigation
- Direction: `TD` for hierarchical apps, `LR` for linear flows

**Render:**
```bash
mmdc -i docs/ux/app-map.mmd -o docs/ux/app-map.svg
```

### Step 4: User Journeys

For each key user task, create a Mermaid user journey diagram:

```mermaid
journey
    title Host starts a game show
    section Setup
        Open app: 5: Host
        Tap "Start Game Show": 5: Host
        Share QR code: 4: Host
        Wait for players: 3: Host
    section Play
        Start game: 5: Host
        Watch rounds play out: 4: Host, Players
        View final scores: 5: Host, Players
```

**Identify key journeys:**
- The "happy path" for the primary use case
- First-time user experience
- Each distinct user role (host vs. player/guest)
- Error recovery flows (disconnect, rejoin)
- Edge cases that affect UX (late join, spectator mode)

**Render each journey:**
```bash
mmdc -i docs/ux/journey-host-game.mmd -o docs/ux/journey-host-game.svg
```

### Step 5: State Diagrams (Games / Complex Flows)

For apps with game states, workflows, or complex lifecycle:

```mermaid
stateDiagram-v2
    [*] --> Lobby
    Lobby --> GenreVote: start_game
    GenreVote --> Round: vote_complete
    Round --> Round: next_round
    Round --> MiniGame: rounds_complete
    MiniGame --> Leaderboard: game_over
    Leaderboard --> GenreVote: next_stage
    Leaderboard --> Finale: all_stages_done
    Finale --> Results: finale_complete
    Results --> Lobby: play_again
    Results --> [*]: quit
```

**Use composite states** for nested flows:
```mermaid
stateDiagram-v2
    state "Stage" as stage {
        [*] --> Round1
        Round1 --> Round2
        Round2 --> Round3
        Round3 --> MiniGame
        MiniGame --> [*]
    }
```

### Step 6: Present & Save

**File structure:**
```
docs/ux/
├── screen-inventory.md        # Step 2 output
├── app-map.mmd                # Step 3 source
├── app-map.svg                # Step 3 rendered
├── journey-{task-name}.mmd    # Step 4 sources
├── journey-{task-name}.svg    # Step 4 rendered
├── state-{name}.mmd           # Step 5 sources
├── state-{name}.svg           # Step 5 rendered
└── README.md                  # Overview linking all artifacts
```

Save all artifacts to `docs/ux/` in the **target project** (not in design-specialist).

**Present to Joel:**
1. Show the screen inventory table
2. Show rendered diagrams using the Read tool (SVG files)
3. Highlight gaps: screens that are planned but have no design
4. Recommend next steps (which screens need Design Forge, which need wireframes first)

---

## Output Quality

**Good UX maps:**
- Every screen has a clear purpose (one sentence)
- Navigation arrows labeled with user actions, not code events
- Subgraphs group screens by feature area or user task
- State diagrams match the game/app's actual state machine
- Journey diagrams include sentiment scores (1-5) that reflect real UX friction

**Bad UX maps:**
- Screens named after code files instead of user-facing names
- Navigation arrows unlabeled or labeled with technical events
- Flat diagram with no grouping (everything at the same level)
- Missing screens (only mapping what exists, not what's planned)
- Journey diagrams with all-5 scores (no honesty about friction points)

---

## Anti-Patterns

- **Don't map from memory.** Read the source code and docs. The filesystem is truth.
- **Don't map only what exists.** Include planned screens — that's where design work happens.
- **Don't skip the research step.** A wrong map is worse than no map.
- **Don't make diagrams too large.** Split by feature area if an app has 20+ screens. One diagram, one idea.
- **Don't forget to render.** `.mmd` source files are useful, but Joel needs to see the SVG/PNG.
