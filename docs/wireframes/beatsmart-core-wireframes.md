# BeatSmart — Core Wireframes

> 5 critical-path screens that unblock the most design and development work.
> Generated: 2026-02-15 by Lumen (Design Specialist)

---

## 1. Host Lobby

**Purpose:** Host waits for players to join, displays QR/room code, shows connected players, starts the game.
**Navigation:** Pushed from Main Menu after tapping "Start Game Show"
**Data:** Room code (generated), connected player list (WebSocket), host device role

```
┌──────────────────────────────────────────────────────────────┐
│  ← Back                     BEATSMART                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                    ┌──────────────────┐                      │
│                    │                  │                      │
│                    │    ┌────────┐    │                      │
│                    │    │ QR CODE│    │                      │
│                    │    │ 200x200│    │                      │
│                    │    └────────┘    │                      │
│                    │                  │                      │
│                    │   ROOM: BEAT-42  │                      │
│                    │                  │                      │
│                    └──────────────────┘                      │
│                                                              │
│              Scan to join  ·  or enter code                  │
│                                                              │
│  ─────────────────────────────────────────────────────────   │
│                                                              │
│  Players (3 of 16)                                           │
│                                                              │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐            │
│  │ Avatar │  │ Avatar │  │ Avatar │  │  ···   │            │
│  │  48x48 │  │  48x48 │  │  48x48 │  │ empty  │            │
│  │ Joel   │  │ Sarah  │  │ Mike   │  │  slot  │            │
│  │  HOST  │  │        │  │        │  │        │            │
│  └────────┘  └────────┘  └────────┘  └────────┘            │
│                                                              │
│                                                              │
│                                                              │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │           [ START GAME SHOW ]                        │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│        Minimum 2 players  ·  3 connected                     │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Annotations

**Navigation:** Pushed from Main Menu. Back returns to Main Menu (with confirmation if players connected).
**Scroll:** Player grid scrolls horizontally if >4 players; wraps to rows on iPad landscape.

| Region | Component | Token | Notes |
|--------|-----------|-------|-------|
| QR card | Glass container with QR + room code | BSSpacing.large padding, .ultraThinMaterial | QR generated from universal link with room code |
| Subtitle | BSFont.body | BSPalette.secondaryText | Instructions for guests |
| Player grid | LazyVGrid, adaptive columns | BSSpacing.medium gap | 48x48 avatar circles + name label |
| Host badge | Pill badge under host avatar | BSPalette.accent | "HOST" label distinguishes from players |
| Empty slot | Dashed circle placeholder | BSPalette.tertiaryFill | Shows available capacity |
| Start button | BSPrimaryButton (full width) | 52pt height, BSPalette.accent | Disabled until min 2 players |
| Player count | BSFont.caption | BSPalette.secondaryText | "3 of 16" with minimum callout |

**States:**
- **0 players:** QR prominent, start button disabled, "Waiting for players..." message
- **1 player:** Start button still disabled, "Need at least 2 players"
- **2-16 players:** Start button enabled, player count updates live
- **Network error:** Banner below QR: "Network issue — check WiFi" with retry

**Accessibility:**
- QR card: `.accessibilityLabel("Room code BEAT-42. Share this code or scan QR to join.")`
- Player chips: `.accessibilityLabel("Player Joel, host")` with role context
- Start button: `.accessibilityHint("Starts the game show with 3 players")`

---

## 2. Genre Vote (Host Display)

**Purpose:** Display 3 genre options on the shared screen while players vote on their phones. Show vote progress and reveal winner.
**Navigation:** Fullscreen transition from lobby/previous stage leaderboard.
**Data:** 3 genre options (from CategoryCatalog), vote counts (real-time WebSocket), timer

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│                      STAGE 1                                 │
│                   PICK YOUR GENRE                            │
│                                                              │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐   │
│  │                │ │                │ │                │   │
│  │   ♫  90s POP   │ │  ♫  HIP-HOP   │ │  ♫  COUNTRY    │   │
│  │                │ │                │ │                │   │
│  │  ┌──────────┐  │ │  ┌──────────┐  │ │  ┌──────────┐  │   │
│  │  │▓▓▓▓▓░░░░░│  │ │  │▓▓▓▓▓▓▓░░░│  │ │  │▓▓░░░░░░░░│  │   │
│  │  └──────────┘  │ │  └──────────┘  │ │  └──────────┘  │   │
│  │   3 votes      │ │   5 votes      │ │   1 vote       │   │
│  │                │ │                │ │                │   │
│  └────────────────┘ └────────────────┘ └────────────────┘   │
│                                                              │
│                                                              │
│                   Vote on your phone!                        │
│                                                              │
│              ┌──────────────────────────┐                    │
│              │  ████████████░░░░░░  15s │                    │
│              └──────────────────────────┘                    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │  Joel ✓  Sarah ✓  Mike ✓  Amy ···  Dan ···          │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
└──────────────────────────────────────────────────────────────┘

REVEAL STATE (after timer):

┌──────────────────────────────────────────────────────────────┐
│                                                              │
│                      STAGE 1                                 │
│                                                              │
│                                                              │
│              ┌────────────────────────┐                      │
│              │                        │                      │
│              │     ♫   HIP-HOP       │                      │
│              │                        │                      │
│              │     ★ WINNER ★         │                      │
│              │     5 votes            │                      │
│              │                        │                      │
│              └────────────────────────┘                      │
│                                                              │
│                   3 rounds coming up                         │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Annotations

**Navigation:** Auto-transitions from lobby start or previous leaderboard. Auto-advances to stage intro after reveal.
**Scroll:** None — all content above fold on all devices.

| Region | Component | Token | Notes |
|--------|-----------|-------|-------|
| Stage header | BSFont.largeTitle(.bold) | BSPalette.primaryText | Stage number + "Pick Your Genre" |
| Genre cards | Glass cards, equal width | BSSpacing.large padding | SF Symbol music.note + genre name |
| Vote bars | Animated progress bars inside cards | BSPalette.accent fill | Real-time width animation as votes arrive |
| Vote count | BSFont.caption | BSPalette.secondaryText | Below progress bar per card |
| Timer bar | Full-width countdown bar | BSPalette.warning at <5s | 20-second countdown |
| Voter status | Horizontal pill list | Green check = voted, gray dots = pending | Shows who has voted |
| Reveal card | Enlarged winning genre card | Scale animation + confetti | Winner highlight with star badge |

**States:**
- **Voting:** All 3 cards visible, progress bars animating, timer counting
- **Force Genre override:** Overriding player's avatar appears, "FORCED!" badge, other cards dim
- **Tie:** Random selection with brief "coin flip" animation
- **Reveal:** Winning card scales up, losers fade, genre name announced

**Accessibility:**
- Genre cards: `.accessibilityLabel("90s Pop, 3 votes")` updating live
- Timer: `.accessibilityLabel("15 seconds remaining to vote")`
- Announcer reads: "Vote on your phones! Choose from 90s Pop, Hip-Hop, or Country!"

---

## 3. Name That Tune — Host (Networked Two-Screen)

**Purpose:** Play a 15-second music clip on the shared screen with waveform visualization. Players answer on their phones. Reveal correct answer with album art.
**Navigation:** Fullscreen transition within stage round sequence.
**Data:** Audio sample (MusicKit), song metadata, round/stage number, timer, answer results

```
PLAYING STATE:

┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  STAGE 1  ·  ROUND 2 of 3  ·  HIP-HOP                      │
│                                                              │
│                                                              │
│                                                              │
│                   NAME THAT TUNE                             │
│                                                              │
│                                                              │
│         ┌──────────────────────────────────┐                 │
│         │                                  │                 │
│         │  ∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿  │                 │
│         │  ∿∿∿∿ AUDIO WAVEFORM ∿∿∿∿∿∿∿∿  │                 │
│         │  ∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿  │                 │
│         │                                  │                 │
│         └──────────────────────────────────┘                 │
│                                                              │
│                        ♫ LISTEN                              │
│                                                              │
│              ┌──────────────────────────┐                    │
│              │  ████████████░░░░░░  08s │                    │
│              └──────────────────────────┘                    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │  Joel ···  Sarah ✓  Mike ···  Amy ✓  Dan ···        │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
└──────────────────────────────────────────────────────────────┘

REVEAL STATE:

┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  STAGE 1  ·  ROUND 2 of 3  ·  HIP-HOP                      │
│                                                              │
│                                                              │
│         ┌──────────────────────────────────┐                 │
│         │                                  │                 │
│         │        ┌────────────┐            │                 │
│         │        │            │            │                 │
│         │        │ ALBUM ART  │            │                 │
│         │        │  200x200   │            │                 │
│         │        │            │            │                 │
│         │        └────────────┘            │                 │
│         │                                  │                 │
│         │     "Lose Yourself"              │                 │
│         │      Eminem                      │                 │
│         │      The Eminem Show (2002)      │                 │
│         │                                  │                 │
│         └──────────────────────────────────┘                 │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  ✓ Sarah +1000  ·  ✓ Amy +800  ·  ✗ Joel  ·  — Dan  │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Annotations

**Navigation:** Auto-transitions within round sequence. Playing > Reveal > next round or mini-game.
**Scroll:** None — communal display must be readable from across the room.

| Region | Component | Token | Notes |
|--------|-----------|-------|-------|
| Header bar | Stage / Round / Genre context | BSFont.subheadline, BSPalette.secondaryText | Persistent across all round screens |
| Round title | BSFont.largeTitle(.bold) | BSPalette.primaryText | "NAME THAT TUNE" centered |
| Waveform | Animated audio visualization | BSPalette.accent | Pulses with audio playback; pure visual, no data |
| Timer bar | Full-width countdown | BSPalette.accent > BSPalette.warning | 15-second clip duration |
| Answer status | Horizontal player pills | Check = answered, dots = pending | No answers shown — just who has responded |
| Album art | AsyncImage from MusicKit | 200pt, BSRadius.large | Fades in during reveal with scale animation |
| Song info | BSFont.title(.bold) + .body | BSPalette.primaryText | Title, artist, album + year |
| Score row | Horizontal results | Green check = correct, red X = wrong, dash = timeout | Points shown next to correct answers |

**States:**
- **Loading:** "Loading next round..." with skeleton waveform
- **Playing:** Waveform animating, timer counting, "LISTEN" prompt
- **Collecting:** Timer continues, answer status updates via WebSocket
- **Reveal:** Album art + metadata fade in, score row appears, announcer reads result
- **Error:** "Couldn't load song — skipping round" with auto-advance

**Accessibility:**
- Waveform: `.accessibilityLabel("Music clip playing")`
- Timer: `.accessibilityValue("8 seconds remaining")`
- Reveal: `.accessibilityLabel("The answer was Lose Yourself by Eminem. Sarah and Amy answered correctly.")`

---

## 4. Billboard Blitz — Host Display

**Purpose:** The finale. 10 rapid-fire questions climbing a Billboard chart from #10 to #1. Risk/reward scoring with live leaderboard.
**Navigation:** Fullscreen transition from final stage leaderboard.
**Data:** Questions (mixed genres), live scores (WebSocket), degrading point values, player answers

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│                     BILLBOARD BLITZ                          │
│                                                              │
│  ┌─────────────────────────────────┐  ┌──────────────────┐  │
│  │                                 │  │   LEADERBOARD    │  │
│  │  CHART POSITION: #7             │  │                  │  │
│  │                                 │  │  1. Sarah  4200  │  │
│  │  ┌─────────────────────────┐    │  │  2. Joel   3800  │  │
│  │  │ #10  ████████████████   │    │  │  3. Amy    3500  │  │
│  │  │ #9   ████████████████   │    │  │  4. Mike   2900  │  │
│  │  │ #8   ████████████████   │    │  │  5. Dan    2100  │  │
│  │  │ #7   ▶ CURRENT ◀       │    │  │                  │  │
│  │  │ #6   ░░░░░░░░░░░░░░░░  │    │  │  ↑ Sarah +800   │  │
│  │  │ #5   ░░░░░░░░░░░░░░░░  │    │  │  ↓ Mike  -600   │  │
│  │  │ #4   ░░░░░░░░░░░░░░░░  │    │  │                  │  │
│  │  │ #3   ░░░░░░░░░░░░░░░░  │    │  └──────────────────┘  │
│  │  │ #2   ░░░░░░░░░░░░░░░░  │    │                        │
│  │  │ #1   ░░░░░░░░░░░░░░░░  │    │                        │
│  │  └─────────────────────────┘    │                        │
│  │                                 │                        │
│  │  POINTS: ⬇ 740 (degrading)     │                        │
│  │                                 │                        │
│  │  ┌──────────────────────────┐   │                        │
│  │  │  ████████░░░░░░░░  06s  │   │                        │
│  │  └──────────────────────────┘   │                        │
│  │                                 │                        │
│  └─────────────────────────────────┘                        │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │  Sarah ✓+800  ·  Mike ✗-600  ·  Joel ···  ·  ...   │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
└──────────────────────────────────────────────────────────────┘

QUESTION DETAIL (overlaid on chart area during question):

┌─────────────────────────────────┐
│                                 │
│  #7  ·  NAME THAT TUNE         │
│                                 │
│  ∿∿∿∿∿∿ WAVEFORM ∿∿∿∿∿∿∿∿∿   │
│                                 │
│  or                             │
│                                 │
│  #7  ·  MUSIC TRIVIA           │
│  "Which artist holds the        │
│   record for most weeks at      │
│   #1 on the Hot 100?"          │
│                                 │
└─────────────────────────────────┘
```

### Annotations

**Navigation:** Auto-driven by BlitzEngine. Questions advance automatically. No manual navigation.
**Scroll:** None — everything visible on shared display. Leaderboard sidebar scrolls if >8 players.

| Region | Component | Token | Notes |
|--------|-----------|-------|-------|
| Title | BSFont.largeTitle(.bold) | BSPalette.primaryText | "BILLBOARD BLITZ" with glow effect |
| Chart ladder | Vertical stack #10 to #1 | Filled = completed, current = highlighted, empty = upcoming | Current position pulses |
| Question area | Overlaid on chart left side | Same as round screens but compact | Waveform or trivia question |
| Point ticker | BSFont.title(.bold) | BSPalette.warning, animated countdown | Shows current degrading value — creates urgency |
| Timer bar | Compact countdown | BSPalette.danger at <3s | Per-question timer |
| Leaderboard sidebar | Ranked list, right side | BSFont.body, BSPalette.primaryText | Animates rank changes in real-time |
| Delta indicators | +/- point changes | Green up arrow, red down arrow | Flash on score changes |
| Answer status | Bottom bar, same as rounds | Check/X with point delta | Shows who buzzed and result |

**States:**
- **Intro:** Chart revealed with animation #10 to #1, "Here we go!" announcer
- **Question active:** Point value counting down, timer running, buzzes accepted
- **Question resolved:** Correct answer shown, score deltas animate, leaderboard reshuffles
- **Advancement:** Current position marker moves up the chart
- **Final (#1 resolved):** Chart fully lit, "WINNER" burst on top, final leaderboard locks

**Accessibility:**
- Chart: `.accessibilityLabel("Billboard chart, currently at position 7 of 10")`
- Point ticker: `.accessibilityValue("740 points available, decreasing")`
- Leaderboard: `.accessibilityLabel("Leaderboard: Sarah first with 4200 points...")`

---

## 5. Leaderboard Reveal — Host Display

**Purpose:** Dramatic reveal of player rankings between stages. Used 3 times per game (after each stage). Builds anticipation for next stage or Billboard Blitz.
**Navigation:** Fullscreen transition from stage mini-game results. Auto-advances to next genre vote or Blitz intro.
**Data:** All player scores, rankings, rank changes from previous reveal

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│                   AFTER STAGE 2                              │
│                                                              │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │                                                      │    │
│  │  #1  ┌────────┐                                      │    │
│  │      │ Avatar │  Sarah          4,200 pts    ↑ +2   │    │
│  │      │  48x48 │                                      │    │
│  │      └────────┘                                      │    │
│  │  ─────────────────────────────────────────────────   │    │
│  │  #2  ┌────────┐                                      │    │
│  │      │ Avatar │  Joel           3,800 pts    ↓ -1   │    │
│  │      │  48x48 │  HOST                                │    │
│  │      └────────┘                                      │    │
│  │  ─────────────────────────────────────────────────   │    │
│  │  #3  ┌────────┐                                      │    │
│  │      │ Avatar │  Amy            3,500 pts    ── 0   │    │
│  │      │  48x48 │                                      │    │
│  │      └────────┘                                      │    │
│  │  ─────────────────────────────────────────────────   │    │
│  │  #4  ┌────────┐                                      │    │
│  │      │ Avatar │  Mike           2,900 pts    ↓ -1   │    │
│  │      │  48x48 │                                      │    │
│  │      └────────┘                                      │    │
│  │  ─────────────────────────────────────────────────   │    │
│  │  #5  ┌────────┐                                      │    │
│  │      │ Avatar │  Dan            2,100 pts    ── 0   │    │
│  │      │  48x48 │                                      │    │
│  │      └────────┘                                      │    │
│  │                                                      │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                              │
│            Stage 3 coming up...  ·  1 stage until Blitz!     │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Annotations

**Navigation:** Auto-transition. Timed display (8-10 seconds), then advances to next genre vote or Blitz intro.
**Scroll:** Scrolls on host if >6 players, but top 3 always visible.

| Region | Component | Token | Notes |
|--------|-----------|-------|-------|
| Header | BSFont.title(.bold) | BSPalette.secondaryText | "AFTER STAGE 2" context |
| Rank rows | Animated list with staggered slide-in | BSSpacing.medium vertical gap | Each row slides in from bottom, #1 last for drama |
| Rank number | BSFont.largeTitle(.bold) | BSPalette.accent for #1, primaryText for rest | #1 gets special treatment (gold tint, larger) |
| Avatar | Circle image | 48pt, BSRadius.circular | Player avatar from setup |
| Name + score | BSFont.headline + .body | BSPalette.primaryText | Name bold, score secondary |
| Rank change | Arrow + number | Green ↑ for up, red ↓ for down, gray — for same | Shows movement from last leaderboard |
| Footer | BSFont.caption | BSPalette.secondaryText | Teases next phase: "1 stage until Blitz!" |

**Animation Sequence:**
1. Header fades in (0.3s)
2. Rows slide in bottom-to-top, staggered 0.2s each, starting from last place
3. #1 row slides in last with confetti burst
4. Rank change arrows animate after all rows visible
5. Announcer: "In first place... Sarah!" (timed with #1 reveal)
6. Hold for 3-4 seconds, then footer appears
7. Auto-advance after 8-10 seconds total

**States:**
- **First reveal (after Stage 1):** No rank changes shown (first time)
- **Subsequent reveals:** Rank changes from previous stage shown
- **Pre-Blitz reveal:** Footer reads "Next up: BILLBOARD BLITZ!" with emphasis
- **Tied scores:** Same rank number, both highlighted, order by speed

**Accessibility:**
- Each row: `.accessibilityLabel("Rank 1: Sarah, 4200 points, up 2 positions")`
- Footer: `.accessibilityLabel("Stage 3 coming up, 1 stage until Billboard Blitz")`
- Announcer voice narrates the full top 3

---

## Design Token Dependencies

These wireframes assume the following BS* tokens need to be established before Design Forge:

| Token Category | Needed For | Priority |
|----------------|-----------|----------|
| BSPalette.accent | Buttons, active states, highlights | P0 |
| BSPalette.primaryText / secondaryText | All text | P0 |
| BSPalette.warning / danger | Timers, risk indicators | P0 |
| BSPalette.success | Correct answers, positive scores | P0 |
| BSFont (largeTitle, title, headline, body, caption) | All text hierarchy | P0 |
| BSSpacing (small, medium, large) | All layouts | P0 |
| BSRadius (small, medium, large, circular) | Cards, avatars, buttons | P0 |
| BSAnimation (staggeredSlideIn, confetti, pulse) | Leaderboard, reveals, timers | P1 |

---

## Recommended Design Forge Order

1. **Host Lobby** — Establishes the visual language. First thing every player sees. Sets the tone.
2. **Leaderboard Reveal** — High reuse (3x per game). Simple data, rich animation opportunity.
3. **Genre Vote (Host)** — First communal interaction. Establishes the "game show feel."
4. **Name That Tune Host** — Core round. Upgrade existing code. Most development synergy.
5. **Billboard Blitz** — Most complex. Needs all other patterns established first. Build last.
