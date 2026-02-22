---
project: WKS
type: vision-board
date: 2026-02-21
status: draft
depends-on: wks-inspiration-study
---

# WKS Vision Board

## Mood/Tone Statement

WKS should feel like the moment right before game night starts: the table is set, the pieces are out, someone just said "okay, who's keeping score?" It is warm and social without being loud, crafted and premium without being precious, and unmistakably about gathering around a table with people you like. The emotional register is golden-hour candlelight, not fluorescent overhead.

## Visual Direction

The overall direction draws from two primary poles. First, the **warmth of physical board games** -- Catan's golden pastoral light, Everdell's autumn coziness, the cream-toned card stock that every physical game uses instead of bright white. Second, the **craft restraint of premium iOS utilities** -- Things 3's generous white space, Carrot Weather's personality through voice rather than decoration, Fantastical's meaningful use of color. WKS sits at the intersection: a tool that feels like it belongs on the table alongside the actual game, not on a home screen alongside calendar and email.

The key design principle is **one personality move, executed fully**. WKS's personality lives in its warm color temperature, its bold rounded score numbers, and its warm off-white surfaces. Everything else recedes. The procedural grid textures, glass card effects, dual-accent color overlays, and gradient strokes are visual machinery that works against the premium feel the app should have. Premium comes from what you remove, not what you add.

## Color Direction

The inspiration study overwhelmingly points toward warm amber-to-peach primaries with warm off-white surfaces and warm dark backgrounds. All three proposed directions share these fundamentals and differ in how warm, how saturated, and what emotional character the primary accent carries.

### Direction A: Golden Game Night

The Catan direction. A rich, burnished gold that says "the lamp is on, the game is out, pull up a chair." This is the most grounded and classic option -- it reads as timeless, established, and warm without being trendy. The gold accent works beautifully for celebrations (a golden glow when someone wins) and hero score numbers. The secondary burnt orange provides contrast for interactive elements without competing.

- **Primary accent:** #D4A843 (burnished gold)
- **Surface light:** #FAF6F0 (warm cream) / **Surface dark:** #1C1A16 (warm charcoal)
- **Card surface light:** #FFFBF5 / **Card surface dark:** #252017
- **Text primary:** #2C2418 (light) / #F5F0E8 (dark)
- **Text secondary:** #7A6E5E (light) / #A89880 (dark)
- **Accent on dark:** #E8C064
- **Accent secondary:** #C85A2A (warm burnt orange)
- **Emotional character:** Classic, warm, established. The tavern fireplace. Ticket to Ride meets Things 3.

### Direction B: Warm Amber

The Carrot Weather direction. A rich, energetic amber that has more forward momentum than gold -- it says "let's go, it's game time." This is the most balanced option: warmer than gold, less playful than peach, and reads as both premium and energetic. The secondary warm burgundy adds depth and sophistication. This direction is closest to the current berryApricot accent family but evolved: desaturated, earthier, and paired with warm surfaces instead of pure white.

- **Primary accent:** #E8913A (rich amber)
- **Surface light:** #FBF7F2 (warm linen) / **Surface dark:** #1A1815 (warm dark)
- **Card surface light:** #FFF9F3 / **Card surface dark:** #231E18
- **Text primary:** #302820 (light) / #F2EDE6 (dark)
- **Text secondary:** #7D7062 (light) / #A69888 (dark)
- **Accent on dark:** #F0A050
- **Accent secondary:** #A63D40 (warm burgundy)
- **Emotional character:** Energetic, confident, welcoming. Game night has momentum. Everdell meets Carrot Weather.

### Direction C: Peach Social

The Psych! direction. A warm peach-salmon that emphasizes the social, communal aspect of game night. This is the most playful and approachable option -- it reads as friendly, inclusive, and fun without tipping into juvenile. The cool blue counterpoint (inspired by Catan's coastal blue and Cascadia's river tones) provides visual relief and prevents the warmth from becoming cloying. This direction would position WKS as distinctly social rather than competitive.

- **Primary accent:** #F4845F (warm peach)
- **Surface light:** #FFF8F3 (warm blush) / **Surface dark:** #1E1A17 (warm deep)
- **Card surface light:** #FFFAF6 / **Card surface dark:** #241F1A
- **Text primary:** #2C2420 (light) / #F5EFE8 (dark)
- **Text secondary:** #8A7B70 (light) / #A8988A (dark)
- **Accent on dark:** #F89878
- **Accent secondary:** #4A7CA8 (cool blue counterpoint)
- **Emotional character:** Social, playful, approachable. Friends around a table. Psych! meets Wingspan.

### Shared Principles

All three directions share:

1. **Warm off-white surfaces, not pure white.** #FFFFFF is replaced with cream-family tones (#FAF6F0 to #FFF8F3). This single change makes the app feel like a board game companion rather than an iOS utility.
2. **Warm dark backgrounds, not cold gray.** System dark (#1C1C1E) is replaced with warm charcoal (#1C1A16 to #1E1A17). Dark mode should feel like a dimly lit game room, not a code editor.
3. **Single-accent philosophy.** One primary color does the personality work. Player colors provide variety. A secondary accent is used sparingly for contrast, not as a competing visual element.
4. **Color as identity, not decoration.** The accent marks interactive elements and celebrations. Player dots mark ownership. Everything else is neutral surface and type.

## Typography Direction

**.rounded is confirmed.** The inspiration study validates rounded typography across multiple categories: Sushi Go, Psych!, Things 3, and board game cafe branding all use rounded or soft letterforms. WKS's commitment to `.system(.rounded)` is the right call.

Within .rounded, the research recommends:

- **Score numbers (hero content):** Bold to Heavy weight, 48-64pt. Scores are the interface. They should be the largest, most visually confident element on any screen. The party apps (Heads Up!, Psych!) and the scoreboard apps (GameChanger, Virtual Scoreboard) unanimously treat the primary number as dominant.
- **Player names:** Semibold weight, headline size. Strong enough to scan across a list of 4-6 players. Codenames and Root show that identity text needs weight to create instant recognition.
- **Section headers:** Semibold weight with slightly increased letter spacing for an elevated feel. Wingspan's wide-set titles demonstrate this as a subtle premium signal.
- **Body text:** Regular weight. Supporting content recedes. Things 3's calm secondary text is the model.
- **Metadata/captions:** Regular weight at smaller size. Minimum viable visibility.

The dramatic scale contrast between score numbers and everything else is critical. When you look at a WKS scoreboard, the numbers should be unmissable. Everything supporting them should be whisper-quiet.

## Component Philosophy

WKS surfaces should feel like **warm card stock on a game table**, not glass panels floating in space.

**Card treatment:** Shift from pure white (#FFFFFF) with heavy shadows (radius 12, offset 8) to warm off-white surfaces with lighter, closer shadows (radius 8, offset 4). A card on a table casts a gentle shadow, not a dramatic one. The subtle stroke should remain but shift from transparent black to a warm-tinted edge.

**Glass removal:** The `.wksGlassCard()` modifier uses `.ultraThinMaterial` (frosted glass), which reads as digital/tech rather than tabletop. Replace with a warm translucent surface or a standard warm card. Glass belongs in camera apps and control centers, not at game night.

**Background simplification:** The current WKSBackground layers a linear gradient, grid texture, noise texture, two radial accent gradients, and a dark vignette. This is a lot of visual machinery. The research suggests simplifying to a warm solid background with optional subtle texture. Things 3 proves that a simple, warm surface is premium. The grid can stay as a very faint texture if it helps with the "score pad" metaphor, but the accent color radial gradients and heavy vignette should go.

**Button simplification:** The current primary button uses accent fill, accent-warm border, a multi-stop gradient overlay, and a colored shadow. Research from Things 3 and the polished utilities shows that a flat, confident button color with rounded corners creates a stronger, cleaner impression. Strip the gradient overlay and the accent-warm border. Let the accent color do the work.

**Celebration moments:** Reserve visual richness for moments that matter -- winning a game, setting a new high score, completing an epic session. A golden glow (in the golden/amber directions) for celebrations has more impact when the rest of the interface is restrained.

## What WKS Is

- **A board game companion that feels like it belongs at the table.** Warm, inviting, ready for game night. Opening WKS should feel like pulling the score pad out of the game box.
- **A well-crafted tool with quiet personality.** Premium through restraint, not decoration. The personality lives in warm color, bold score numbers, and a voice in empty states and celebrations -- not in effects layers and gradient overlays.
- **The score pad that makes everyone want to keep score.** The person who opens this app should feel good about being the scorekeeper. The app respects the role and makes it feel important.

## What WKS Is NOT

- **Not a sports analytics dashboard.** GameChanger's navy-and-green, iScore's cockpit density, and oceanCitrus's blue-pink all belong in the athletic context. WKS serves casual social play, not competitive statistics.
- **Not a nightclub.** mintMango's magenta-cyan palette, heavy glass effects, and gradient overlays read as nightlife or beauty brand, not game night. WKS is warm tungsten lighting, not neon.
- **Not an information cockpit.** iScore's grid-heavy, small-type, maximum-density approach is the anti-reference. WKS should feel spacious and scannable, not dense and intimidating.
- **Not a generic iOS utility.** Pure white surfaces, system gray backgrounds, and default blue accents make an app feel like it shipped from a template. WKS should have enough personality that you know what app you're in from across the table.
- **Not a children's game.** Sushi Go's kawaii aesthetic and Exploding Kittens' crude-on-purpose illustration are too juvenile. WKS serves adults playing Catan and Scrabble. Playful, yes. Childish, no.

## Recommended Vision Board Inputs for Phase 3

The following carry forward into logo/icon exploration:

**Color foundation:** Whichever direction Joel selects becomes the seed color for brand-kit generation. The primary accent anchors the app icon, the warm surfaces define the in-app feel, and the celebration treatment (golden/amber/peach glow) provides the signature moment.

**Typography character:** .rounded at bold-to-heavy for the wordmark/icon type treatment. The letterforms should feel confident and warm, matching the scores-as-hero-content principle.

**Material metaphor:** Card stock, not glass. This applies to the icon too -- it should feel like something you could pick up off a table, not a screenshot of a screen.

**Personality through restraint:** The icon should be one clear idea executed well. Not a complex illustration, not a generic scoreboard, not a busy composition. Codenames proves that typographic confidence alone creates recognition. WKS's icon might be as simple as bold, warm type on a warm surface.

**Anti-patterns for icon:** No sports motifs (scoreboards, whistles, jersey numbers). No dice/meeples (too generic "board game"). No neon gradients. No 3D rendering. The icon should feel like it grew from the same warm, crafted soil as the in-app experience.
