---
project: wks
date: 2026-02-21
verdict: IDENTITY
brand: IDENTITY
---

# Design Health Report: WKS

## Phase 1: Brand Identity

| Artifact | Status | Path |
|----------|--------|------|
| Inspiration Study | ❌ Missing | docs/research/wks-inspiration-study.md |
| Vision Board | ❌ Missing | docs/designs/wks-vision-board.md |
| Brand Kit | ❌ Missing | docs/projects/wks-brand-kit.md |

**Brand Verdict: IDENTITY**

WKS has no visual identity. There is no inspiration study grounding design choices in real-world references — no equivalent of HTW's Duolingo inspiration. There is no vision board showing what WKS should look and feel like. There is no brand kit translating a vision into actionable design system decisions.

The project has design system infrastructure (WKSFont, WKSSpacing, WKSRadius, WKSPalette) but no brand foundation telling us whether those tokens express the right thing. Three theme palettes exist (mintMango, berryApricot, oceanCitrus) but their application doesn't feel right — and without a vision, we can't evaluate whether the palettes themselves are right.

**Phase 2 (Token Adoption) was not run.** Token adoption is meaningless without brand identity — migrating to tokens that don't serve a clear vision just makes bad decisions harder to undo.

## Token Adoption Snapshot (informational only)

Captured for scoping purposes, not as a health verdict. These numbers will be re-evaluated after the brand identity process determines whether current tokens are correct.

| Category | Token Count | Bypass Count | Adoption | Status |
|----------|-----------|-------------|----------|--------|
| Typography | 47 | 249 | 16% | Critical drift |
| Color | 92 | 16 | 85% | Moderate |
| Spacing | 193 | 3 | 98% | Healthy |
| Components | 20 | 23 | 47% | Significant drift |
| Radius | 25 | 18 | 58% | Moderate drift |

## Remediation

**Required: Brand Identity Process.**

WKS needs a visual identity before design system work is meaningful. The brand identity process covers:

1. **Inspiration study** — Study board game companion apps, social/party games, sports scoring apps, polished utility apps, and physical board game box art. Identify what WKS should aspire to.
2. **Vision board** — Synthesize inspirations into a cohesive visual direction: mood, color, typography, component philosophy, and anti-references.
3. **Logo & icon** — Design the brand anchor. WKS currently has no logo or app icon.
4. **Palette validation** — Evaluate whether mintMango/berryApricot/oceanCitrus serve the vision, or need rethinking.
5. **Brand kit** — Codify everything: colors, type, tone, component styling principles, Swift token mapping.

See `epics/ready/wks-brand-identity.md` for the full epic.

**After brand identity is established:** Re-run this health check. Phase 2 will evaluate token adoption against a validated design system. Then run the compliance sweep (`epics/ready/wks-design-system-compliance.md`).
