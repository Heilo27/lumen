# Ironholt Chronicles — Information Architecture

**Phase:** 6 — UI/UX (Lumen)
**Status:** Approved Design Deliverable
**Date:** 2026-02-17
**Engine:** SpriteKit + SwiftUI HUD overlay
**Platform:** iOS 26+, landscape only

---

## 1. App Navigation Hierarchy

```
[Splash / Loading Screen]
        │
        ▼
[Main Menu]
    │
    ├── Play
    │     │
    │     ▼
    │   [Mission Map]
    │       │
    │       ├── Level Node (Locked)
    │       │       └── Tooltip: "Complete [X] to unlock"
    │       │
    │       ├── Level Node (Unlocked / Incomplete)
    │       │       └── [Level Detail Panel — slide-up sheet]
    │       │               └── "Begin Mission" → [Narrative Preamble]
    │       │                                           └── [Pre-Mission Loadout]
    │       │                                                       └── "Begin" → [Game Scene (SpriteKit)]
    │       │                                                                           │
    │       │                                                                           ├── Pause Button
    │       │                                                                           │       └── [Pause Menu]
    │       │                                                                           │               ├── Resume → back to Game Scene
    │       │                                                                           │               ├── Restart → [Game Scene, fresh]
    │       │                                                                           │               ├── Skill Tree → [Progression Hub — read-only/Army purchases]
    │       │                                                                           │               ├── Settings → [Settings Panel]
    │       │                                                                           │               └── Abandon → [Mission Map]
    │       │                                                                           │
    │       │                                                                           └── Mission End (Win/Lose)
    │       │                                                                                   └── [Mission Results Screen]
    │       │                                                                                           ├── Win: "Next Level" → [Mission Map]
    │       │                                                                                           ├── Win: "Return to Map" → [Mission Map]
    │       │                                                                                           └── Lose: "Retry" → [Pre-Mission Loadout]
    │       │                                                                                                "Return to Map" → [Mission Map]
    │       │
    │       ├── Level Node (Completed)
    │       │       └── [Level Detail Panel] (same as above, replay path)
    │       │
    │       └── "Progression Hub" button
    │               └── [Progression Hub]
    │                       ├── Tab: Warden (Hero Tree)
    │                       └── Tab: Army Tree
    │
    ├── Settings → [Settings Panel]
    └── Credits → [Credits Screen]
```

---

## 2. Screen Inventory

| Screen ID | Screen Name | Entry Point(s) | Exit Point(s) |
|-----------|-------------|----------------|---------------|
| SCR-001 | Splash / Loading | App launch | Auto-advances to SCR-002 |
| SCR-002 | Main Menu | App launch (after splash) | SCR-003, SCR-010, SCR-011 |
| SCR-003 | Mission Map | Main Menu → Play, Mission Results | SCR-004 (tap level), SCR-008 (Progression Hub) |
| SCR-004 | Level Detail Panel | Mission Map (tap level node) | SCR-003 (dismiss), SCR-005 (Begin Mission) |
| SCR-005 | Narrative Preamble | Level Detail Panel → Begin Mission | SCR-006 (auto/tap) |
| SCR-006 | Pre-Mission Loadout | Narrative Preamble | SCR-007 (Begin), SCR-003 (Back) |
| SCR-007 | Game Scene (In-Game) | Pre-Mission Loadout → Begin | SCR-007a (Pause), SCR-009 (Mission End) |
| SCR-007a | Pause Menu | Game Scene (Pause button) | SCR-007 (Resume), SCR-003 (Abandon), SCR-008 (Skill Tree), SCR-010 (Settings) |
| SCR-008 | Progression Hub | Mission Map, Pause Menu | Back to origin |
| SCR-009W | Mission Results — Win | Game Scene (win condition) | SCR-003, next level Pre-Mission Loadout |
| SCR-009L | Mission Results — Lose | Game Scene (lose condition) | SCR-006 (Retry), SCR-003 (Return to Map) |
| SCR-010 | Settings Panel | Main Menu, Pause Menu | Back to origin |
| SCR-011 | Credits | Main Menu | SCR-002 |
| SCR-012 | Guild Codex | Mission Map, Pause Menu | Back to origin |

---

## 3. Screen States

### SCR-003 Mission Map
- **Empty (first launch):** Level 1 unlocked, all others locked
- **In progress:** Partial unlock chain, completed levels show challenge stars
- **Act I complete:** All 10 nodes completed, "Endless Mode" badge visible on each

### SCR-004 Level Detail Panel
- **Locked level:** Lock icon, predecessor tooltip, no Begin button
- **Unlocked — never played:** No best score, challenges unchecked, Begin enabled
- **Completed:** Best score shown, challenge checkboxes (0–3 filled), difficulty badge if Hard completed

### SCR-006 Pre-Mission Loadout
- **Empty slots:** 4 empty artifact slots, collection empty if no artifacts earned yet
- **Partially filled:** Mix of equipped and empty slots, collection list scrollable
- **Fully loaded:** All 4 slots occupied, "Begin" button fully activated

### SCR-007 Game Scene (HUD states)
- **Wave active:** All HUD visible, ability buttons enabled/greyed per cooldown
- **Wave incoming (5 sec warning):** Wave preview icons appear below wave counter
- **Boss wave:** Boss HP bar appears at top, replaces castle HP bar temporarily (or stacked)
- **Ironholt stunned:** Stun timer above Ironholt sprite, ability buttons locked
- **All waves complete, awaiting result:** HUD dims, result trigger fires

### SCR-008 Progression Hub
- **Warden tab (Hero Tree):** Shows current hero XP bar, 12-node tree, skill point count
- **Army tab:** Shows Army XP bar, 16-node tree (4 branches), army level
- **Mid-mission (from Pause):** Army purchases enabled; Hero tree read-only

### SCR-009W Mission Results — Win
- **First completion:** Artifact card reveal animation, Army XP bar fill animation
- **Replay completion:** Simpler — score and updated challenges only

### SCR-009L Mission Results — Lose
- **Standard:** Wave reached, encouragement text, Retry / Return buttons

---

## 4. Modal & Overlay Inventory

| Modal | Trigger | Dismissal |
|-------|---------|-----------|
| Guild Selection Panel | Tap empty Guild slot | Tap elsewhere, select guild type |
| Guild Management Panel | Tap occupied Guild slot | Tap elsewhere, action taken |
| Node Detail Popover | Tap skill tree node | Tap elsewhere |
| Synergy Tooltip | Tap synergy link icon | Tap elsewhere |
| Abandon Confirmation | Pause Menu → Abandon | Confirm or Cancel |
| Reset Progress Confirmation | Settings → Reset All | Two-step confirm or Cancel |
| Level Locked Tooltip | Tap locked level node | Tap elsewhere / auto-dismiss 2s |
| Boss Intro Card | Boss wave begins | Auto-dismiss or tap to skip |
| Phase Transition Card | Boss hits phase threshold | Auto-dismiss 1.5s |
| Resume Interrupted Run Dialog | App launch with active-run.json | Resume or Abandon |

---

## 5. Navigation Principles

**Back behavior:** All non-game screens use SwiftUI navigation stack with standard back gesture. Game Scene has no system back gesture — Pause Menu is the only exit path.

**Interruption handling:** If a call or system interrupt occurs mid-game, the scene auto-pauses and Pause Menu is shown on return.

**Orientation:** Landscape only. The app sets `UIInterfaceOrientation.landscapeRight` as the only supported orientation. No rotation animations in-game.

**Persistence touchpoints:** Three save events:
1. Every wave completion (active-run.json)
2. App background (sceneDidDeactivate)
3. Any progression/settings change (profile.json, campaign.json)

---

## 6. Deep Links / Launch Scenarios

| Scenario | Behavior |
|----------|----------|
| Cold launch, no save | Splash → Main Menu, Level 1 unlocked |
| Cold launch, save exists, no active run | Splash → Main Menu |
| Cold launch, active-run.json exists | Splash → Main Menu → "Resume?" dialog |
| App foregrounded mid-mission | Scene unpauses automatically |
| App foregrounded, was in menu | Returns to last menu screen |
