---
project: wks
screen: game-stats
purpose: Dashboard showing aggregate statistics across all games played
theme: berryApricot
navigation: pushed
---

## Layout

- Navigation title: "Game Stats"
- Scrollable vertical content
- Hero card: Total games played (large display number), total time played, win rate percentage
- Stats grid: 2x2 grid of stat cards — Games Won, Games Lost, Longest Streak, Average Score
- Recent Activity: horizontal scroll of last 5 games as compact cards (game name, date, result)
- Favorite Games: vertical list of top 3 most-played game templates with play count

## Design Tokens

- Background: WKSBackground (textured, themed)
- Cards: `.wksCard()` modifier for all card surfaces
- Hero number: WKSFont.display(48, weight: .bold) for the primary stat
- Stat labels: WKSFont.caption(.semibold), secondary foreground
- Stat values: WKSFont.title(.bold), primary foreground
- Section headers: WKSFont.headline(.semibold)
- Spacing: WKSSpacing.large between sections, WKSSpacing.medium within cards
- Corner radius: WKSRadius.large for cards
- Colors: palette.accent for highlights, palette.accentWarm for secondary highlights

## Constraints

- Must support Dynamic Type (use @ScaledMetric for custom sizes)
- Dark mode required (use theme environment, no hardcoded colors)
- Empty state when no games played (use WKSEmptyStateView)
- All numbers should use .monospacedDigit() for alignment
- Horizontal scroll should clip to card edges (no visible scrollbar)

## Accessibility

- VoiceOver: All stat cards labeled with full context ("42 games won out of 100 total")
- Group related content with accessibilityElement(children: .combine)
- Minimum touch targets: 44pt via .minimumTouchTarget()
- Meaningful accessibility identifiers for testing
