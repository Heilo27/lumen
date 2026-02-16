---
project: wks
screen: game-setup-redesign
purpose: Configure players and start a game session with visual clarity and personality
theme: berryApricot
navigation: pushed
---

## Layout

- Navigation title: template.name (large, inline inherited from NewGameFlowView)
- Scrollable vertical content with bottom-pinned start button
- Compact game info banner: horizontal HStack with icon pills showing player range and scoring direction — glass card style, single line, below navigation title
- Players section header: "Players" with trailing count badge (e.g., "2 of 2–4")
- Player cards: each player is a distinct row within a single `.wksCard()` container
  - Left: large color circle (28pt) filled with player color
  - Center: editable name TextField, full width
  - Right: reorder chevrons (up/down) and delete button, compact
  - Rows separated by Divider within the card
- Add Player button: WKSSecondaryButtonStyle, full width, directly below the player card
- Max players message: caption text replacing the add button when at limit
- Bottom section: "Start Game" button (WKSPrimaryButtonStyle), full width
  - Below it: hint text when not ready, error text if failed
  - Breathing room from content above (WKSSpacing.xLarge top padding)

## Design Tokens

- Background: WKSBackground (textured, themed)
- Game info banner: `.wksGlassCard()` modifier
- Player card container: `.wksCard()` modifier
- Section header: WKSFont.title(.semibold) for "Players"
- Count badge: WKSFont.caption(.semibold), palette.accent color
- Player name field: WKSFont.body()
- Info pill text: WKSFont.caption(.semibold) for values, WKSFont.caption2() for labels
- Colors: palette.accent for interactive elements, palette.accentWarm for scoring direction icon
- Spacing: WKSSpacing.large between sections, WKSSpacing.medium within cards, WKSSpacing.small between player rows
- Card corners: WKSRadius.large
- Player color circle: 28pt diameter, filled with PlayerColor.color
- Reorder/delete buttons: WKSFont.caption(.semibold), palette.accent tint

## Constraints

- Must use existing GameSetupViewModel — this is a view-only redesign
- Must accept same init parameters: (template: GameTemplate, onStartGame: ((UUID) -> Void)?)
- Must import DesignSystem, ScoringEngine, SharedModels, SwiftData, SwiftUI
- Must use @Environment(\.wksTheme) for all palette access
- Must use @Environment(\.modelContext) for ViewModel creation
- Must use @Environment(AppNavigationState.self) for navigation
- All numbers use .monospacedDigit()
- Dark mode required (theme environment, no hardcoded colors)
- Must reuse existing PlayerEditorView for the player editing (don't recreate the edit logic)
- Must reuse existing Strings.GameSetup.* for all user-facing text
- Must support Dynamic Type (@ScaledMetric for the player color circle)
- Navigation title display mode: .large

## Accessibility

- VoiceOver: game info banner as combined element with full context ("2 to 4 players, highest score wins")
- Group player card container: standard combine behavior inherited from PlayerEditorView
- Touch targets: 44pt via .minimumTouchTarget() on all buttons
- Identifiers: reuse existing AccessibilityID.GameSetup.* identifiers
- Start Game button: contextual label ("Start game with 3 players" vs "Add more players to start")
