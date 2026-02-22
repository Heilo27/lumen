---
name: icon-composer
description: Programmatic .icon file generation for Apple Liquid Glass app icons.
  Generates SVG foreground layers, assembles Icon Composer bundles, and verifies
  via visual inspection. Built-in concepts for WKS icon variants.
user-invocable: true
---

# Icon Composer

Generate Apple Icon Composer `.icon` bundles programmatically. Produces SVG foreground layers, assembles `icon.json` with Liquid Glass properties, and verifies the result visually.

## When to Activate

- Building or replacing an app icon for a JAMDOG project
- Joel says "generate an icon" or "make me an app icon"
- Testing icon concepts from a playground or design exploration
- Deploying a chosen icon concept to a project

## Prerequisites

- `icon-tool.ts` (this skill directory) must be available
- `render-engine.ts` (scripts/) must be available for SVG preview rendering
- `bun install` has been run at repo root
- Icon Composer (Xcode 26+) installed for visual verification

## Input

- **Concept name:** One of the built-in concepts (run `icon-tool.ts list`) or a custom config
- **Target project:** Which JAMDOG project receives the icon (e.g., WKS, HTW)
- **Overrides (optional):** `--scale`, `--translucency`, `--format png`

## Protocol

Execute these steps in order. All intermediate output goes to `/tmp/icon-composer/`.

### Step 0: Resolve Concept

Identify which icon to generate:

```bash
bun .claude/skills/icon-composer/icon-tool.ts list
```

If Joel names a built-in concept, use it directly. If describing something custom, note that custom concepts are a stretch goal — use the closest built-in as a starting point.

### Step 1: Generate SVG Preview

Export a standalone SVG and render it to PNG for visual inspection:

```bash
mkdir -p /tmp/icon-composer
bun .claude/skills/icon-composer/icon-tool.ts svg <concept> --size 512 --output /tmp/icon-composer/preview.svg
```

Wrap the SVG in a minimal HTML page and render via render-engine:

```bash
echo '<html><body style="margin:0;background:#f0f0f0;display:flex;align-items:center;justify-content:center;min-height:100vh"><img src="file:///tmp/icon-composer/preview.svg" width="512" height="512"></body></html>' > /tmp/icon-composer/preview.html
bun scripts/render-engine.ts --input /tmp/icon-composer/preview.html --output /tmp/icon-composer/preview.png --width 600 --height 600 --scale 2
```

Read the preview PNG. Verify the icon looks correct before proceeding.

### Step 2: Generate .icon Bundle

Assemble the full Icon Composer bundle:

```bash
bun .claude/skills/icon-composer/icon-tool.ts generate <concept> --output /tmp/icon-composer/AppIcon.icon
```

This creates:
- `/tmp/icon-composer/AppIcon.icon/icon.json`
- `/tmp/icon-composer/AppIcon.icon/Assets/<concept>-foreground.svg`

Verify `icon.json` is valid JSON matching the format reference.

### Step 3: Visual Verify (Icon Composer)

Open the bundle in Icon Composer and capture the result:

```bash
open -a "Icon Composer" /tmp/icon-composer/AppIcon.icon
```

Wait 2–3 seconds for the app to render, then use Peekaboo to screenshot:

```bash
peekaboo see --app "Icon Composer"
```

Read the screenshot. Verify:
- The icon renders without errors
- Liquid Glass effects are applied
- The foreground layer is positioned correctly
- Colors match expectations

### Step 4: Adjust Liquid Glass (Optional)

If the translucency, shadow, or scale need tuning:

```bash
# Regenerate with different parameters
bun .claude/skills/icon-composer/icon-tool.ts generate <concept> --output /tmp/icon-composer/AppIcon.icon --translucency 0.3 --scale 0.8
```

Re-open in Icon Composer and verify (repeat Step 3).

### Step 5: Deploy to Project

Copy the `.icon` bundle to the target project:

```bash
# Example: WKS
rm -rf ~/Development/whos-keeping-score/apps/Sources/AppIcon.icon
cp -R /tmp/icon-composer/AppIcon.icon ~/Development/whos-keeping-score/apps/Sources/AppIcon.icon
```

### Step 6: Build Verify

Confirm Xcode accepts the icon:

```bash
cd ~/Development/whos-keeping-score
xcodebuild build -scheme "Who's Keeping Score" -destination 'platform=iOS Simulator,name=iPhone 16 Pro' -skipMacroValidation 2>&1 | tail -20
```

If the build fails due to the icon, check:
- SVG compatibility (fall back to PNG via `--format png`)
- `icon.json` schema validity
- `image-name` matches the actual filename in `Assets/`

### Step 7: Present

Show Joel the results:
- SVG preview PNG (from Step 1)
- Icon Composer screenshot (from Step 3)
- Build result (pass/fail from Step 6)
- Any adjustments made and why

## Output

- `/tmp/icon-composer/preview.svg` — standalone SVG
- `/tmp/icon-composer/preview.png` — rendered preview
- `/tmp/icon-composer/AppIcon.icon/` — complete Icon Composer bundle
- Deployed to target project's `Sources/AppIcon.icon/`

## Evaluation Criteria

- [ ] SVG renders correctly at 512×512 (visual check)
- [ ] `icon.json` is valid and matches format reference schema
- [ ] Icon Composer opens the bundle without errors
- [ ] Liquid Glass effects render properly (translucency, shadow)
- [ ] Foreground layer is correctly scaled and positioned
- [ ] No baked-in drop shadows (Liquid Glass handles them)
- [ ] Target project builds successfully with the new icon
- [ ] Colors match the concept's brand palette
