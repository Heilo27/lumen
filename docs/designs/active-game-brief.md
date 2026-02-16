---
project: wks
screen: active-game
purpose: Score a live game session with ranked scoreboard, score entry, and round management
theme: berryApricot
navigation: pushed
---

## Layout

- Navigation title: template name (large, inline)
- Tab bar hidden for immersive experience
- Scrollable scoreboard panel with WKSBackground
- Round header: bold title showing current round ("Round 3")
- Scoreboard list: ranked player rows sorted by score
  - Each row: rank number (leader in accent), color dot, player name, score (leader in accent, larger font)
  - Rows are tappable buttons opening score entry
  - Optional win condition progress bar beneath each row (thin capsule fill)
  - Rows use surfaceMuted background with medium radius
- Bottom action dock: persistent safeAreaInset with 4 buttons
  - Undo, Redo, End Round, End Game
  - Glass material background (ultraThinMaterial), stroke, shadow
  - Each button: icon above label, accent tint (End Game uses red)
- Score entry: sheet on iPhone (.large detent), inline panel on iPad (380pt right panel)
  - iPad: shows ScoreEntryView or placeholder ("Tap a player to add a score")
- End game confirmation alert before completing

## Design Tokens

- Background: WKSBackground (textured, themed)
- Player rows: surfaceMuted fill, WKSRadius.medium corners
- Rank number: WKSFont.title3(.bold), monospacedDigit, palette.accent for leader
- Player name: WKSFont.headline()
- Score: leader uses .system(.title, .rounded, .bold), others WKSFont.title2(.bold), monospacedDigit
- Color dot: 12pt @ScaledMetric, filled with player.color
- Rank width: 28pt @ScaledMetric
- Round header: WKSFont.title(.bold)
- Dock buttons: icon .system(.body, .rounded, .semibold), label WKSFont.caption2()
- Dock: ultraThinMaterial fill, palette.stroke border, WKSRadius.large
- Spacing: WKSSpacing.large between sections, .small between rows, .medium padding within rows
- Progress bar: 4pt height, capsule, surfaceMuted track, playerColor.color fill

## Constraints

- Must use existing ActiveGameViewModel — view-only redesign
- Must accept @Bindable var viewModel: ActiveGameViewModel
- Tab bar hidden: .toolbar(.hidden, for: .tabBar)
- iPad adaptive layout: HStack with scoreboard + score entry panel at .regular horizontal size class
- iPhone: score entry via sheet (.large detent)
- Disabled state when game completed (all interactions disabled)
- Numbers use .monospacedDigit()
- Dark mode required (theme environment, no hardcoded colors)
- Must support Dynamic Type (@ScaledMetric for dot size and rank width)
- Navigation title display mode: .large
- Keyboard shortcuts: Cmd+Z undo, Cmd+Shift+Z redo
- End game requires confirmation alert before proceeding

## Accessibility

- VoiceOver: each player row combines rank, name, and score ("Alice, rank 1, 142 points")
- Tap hint on player rows: "Tap to add a score"
- Dock buttons: 44pt via .minimumTouchTarget()
- Score entry placeholder on iPad: "Tap a player to add a score"
- Win condition progress: labeled with percentage ("65 percent of target")
- Identifiers: AccessibilityID.Scoring.* (gameHeader, scoreboard, playerRow, undoButton, redoButton, endRoundButton, endGameButton)
