---
project: wks
screen: game-complete
purpose: Celebrate game completion with winner podium, final standings, stats, and next actions
theme: berryApricot
navigation: pushed
---

## Layout

- Navigation title: "Game Over" (inline, not large)
- Back button hidden (terminal screen — exits via action buttons)
- Toolbar: share button (top trailing)
- Scrollable vertical content with WKSBackground
- Visual hierarchy: Hero (60%) → Standings → Stats → Actions
- Winner section (hero):
  - Trophy icon: 96pt @ScaledMetric, gold gradient with shadow
  - Winner name: largeTitle rounded bold, centered, 2-line limit with scale factor
  - "Winner" label: WKSFont.title3(), secondary
  - Winning score: largeTitle rounded bold, gradient in player's color with shadow
- Standings section:
  - "Standings" header: WKSFont.headline(.semibold), secondary
  - Ranked player rows:
    - Top 3: gold/silver/bronze medal icons with gradient fills
    - 4th+: numeric rank in tertiary
    - Color dot + name + score
    - Winner row: tinted background (player color at 8% opacity), tinted stroke
    - Other rows: surfaceMuted background, palette.stroke border
- Stats section:
  - "Game Stats" header: WKSFont.headline(.semibold), secondary
  - Compact card with stat rows: game name, rounds, duration
  - Each row: icon (tertiary) + label (secondary) + value (primary, right-aligned)
- Actions section:
  - "New Game" button: WKSPrimaryButtonStyle, with play.fill icon
  - "Done" button: WKSSecondaryButtonStyle
- Celebration confetti overlay on appear (2.5s duration)

## Design Tokens

- Background: WKSBackground (textured, themed)
- Trophy: 96pt @ScaledMetric, LinearGradient yellow→gold, yellow shadow
- Winner name: .system(.largeTitle, .rounded, .bold)
- Winner score: .system(.largeTitle, .rounded, .bold), LinearGradient in player.color
- "Winner" label: WKSFont.title3()
- Section headers: WKSFont.headline(.semibold), .secondary
- Player names: WKSFont.headline(.bold) for winner, WKSFont.headline() for others
- Scores: .system(.title2, .rounded, .bold) for winner, .system(.title3, .rounded, .bold) for others
- Medal badges: .title for gold, .title2 for silver/bronze, gradient fills
- Color dot: 14pt @ScaledMetric with 2pt stroke at 30% opacity
- Stat labels: WKSFont.subheadline()
- Stat values: WKSFont.subheadline(.medium), monospacedDigit
- Stat icons: WKSFont.caption(), .tertiary
- Standings rows: WKSRadius.medium, WKSSpacing.medium horizontal padding, .small vertical
- Stats card: WKSRadius.medium, surfaceMuted fill, palette.stroke border
- Button spacing: WKSSpacing.medium between buttons
- Section spacing: WKSSpacing.xLarge between major sections
- Colors: palette.accent for highlights, player.color for winner emphasis

## Constraints

- Must accept: results: FinalResults, templateName: String, onNewGame: () -> Void, onDone: () -> Void
- Back button hidden (.navigationBarBackButtonHidden)
- Navigation title inline (.navigationBarTitleDisplayMode(.inline))
- Share button generates text summary + rendered image via ImageRenderer
- Celebration confetti uses .celebrationOverlay() modifier with top-3 player colors
- Dark mode required (theme environment, no hardcoded colors)
- Must support Dynamic Type (@ScaledMetric for trophy and color dot)
- Numbers use .monospacedDigit()
- Winner name: .minimumScaleFactor(0.7), .lineLimit(2) for long names
- Respects Reduce Motion for confetti (radial glow fallback)
- Medal gradients use hardcoded gold/silver/bronze colors (not palette — these are universal)

## Accessibility

- VoiceOver: winner section as combined element ("Alice wins with 284 points")
- Standings: each row announces placement ("1st place, Alice, 284 points")
- Medal badges: labeled "1st place", "2nd place", "3rd place"
- Stats: each row combines label and value ("Rounds: 8")
- Trophy icon: accessibilityHidden (decorative)
- Color dots: accessibilityHidden (color conveyed through name context)
- Touch targets: 44pt via .minimumTouchTarget() on all buttons
- Share button: custom label "Share game results"
- Identifiers: AccessibilityID.Scoring.* (winnerSection, standingsSection, statsSection, shareButton, newGameButton, doneButton)
