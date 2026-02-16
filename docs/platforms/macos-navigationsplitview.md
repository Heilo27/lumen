# macOS HIG Reference: NavigationSplitView Content Apps

Distilled from Apple Human Interface Guidelines, Feb 2026.
For evaluating and building macOS NavigationSplitView-based document/content apps.

---

## 1. Sidebars

**Material & appearance:**
- Sidebar floats above content in the Liquid Glass layer (as of macOS 26 / iOS 26)
- Uses the `regular` Liquid Glass variant (more opaque) to preserve legibility over complex backgrounds
- Content should extend beneath the sidebar using `backgroundExtensionEffect()` to reinforce the floating appearance
- Sidebar icons use the user's chosen accent color by default; do NOT force a fixed color unless the icon's color conveys specific meaning

**Sizing:**
- Row height, text, and glyph size depend on overall sidebar size: small, medium, or large
- Size is settable programmatically but users can override it in System Settings > General > Sidebar icon size
- Use `.sidebar` list style for correct appearance

**Content density:**
- Max 2 levels of hierarchy in the sidebar
- If hierarchy runs deeper than 2 levels, use a 3-column split view (sidebar + content list + detail)
- Use disclosure controls to manage deep content hierarchies within the sidebar
- Group hierarchy with succinct, descriptive labels for each group; omit unnecessary words

**Selection behavior:**
- Persistently highlight the current selection in each pane that leads to the detail view
- The selected appearance clarifies the relationship between panes and keeps users oriented

**Icons:**
- Use SF Symbols for sidebar items; prefer familiar symbols
- If a custom icon is needed, create a custom SF Symbol rather than using bitmap images
- Most icons should display the user's accent color; only use a fixed color when color conveys meaning

**Badges:**
- Not explicitly specified in HIG; use `.badge()` sparingly for counts or status

**Collapsibility:**
- Let people hide/show the sidebar; do NOT hide it by default (keep it discoverable)
- Support the standard View menu commands (Show Sidebar / Hide Sidebar) and keyboard shortcut
- Consider auto-hiding the sidebar when the window gets too narrow (Mail pattern)
- Avoid critical info/actions at the bottom of sidebar -- users often hide the bottom edge of windows

**Developer APIs:** `NavigationSplitView`, `ListStyle.sidebar`, `NSSplitViewController`

---

## 2. Inspectors

**When to use:**
- Displays details of the currently selected item; updates automatically when selection changes
- Trailing column in a split view, or a floating panel
- Use `.inspector(isPresented:content:)` in SwiftUI (macOS 14+ / iOS 17+)
- Adapts to context: trailing column in regular horizontal size class, sheet in compact

**Sizing:**
- Set with `.inspectorColumnWidth(_:)` for fixed, or `.inspectorColumnWidth(min:ideal:max:)` for flexible
- Example: 225 pt fixed width is a reasonable starting point for a property inspector
- Use `.interactiveDismissDisabled()` to prevent users from collapsing the inspector via divider drag (if inspector should always be visible)
- Note: fixed width does NOT prevent collapse on macOS; you need `interactiveDismissDisabled` for that

**Content:**
- Show properties/attributes of the selected item
- Update contents reactively when selection changes
- Prefer simple adjustment controls (sliders, steppers) over text input where possible

**Relationship to selection:**
- Inspector content always reflects the current selection
- Distinct from an Info window (which maintains fixed contents regardless of selection)

**Toolbar integration:**
- Place inspector toggle button on the trailing edge of the toolbar
- Include `InspectorCommands` for standard keyboard shortcuts
- `NSToolbarItem.Identifier.toggleInspector` for AppKit toolbar integration

**Hiding behavior:**
- As window narrows, hide tertiary columns (inspectors) first before switching to compact layout
- Provide multiple ways to reveal: toolbar button, menu command, keyboard shortcut

---

## 3. Toolbars

**What belongs there:**
- Three types of content: view title, navigation controls (back/forward/search), and actions (buttons/menus)
- Make every toolbar item also available as a menu bar command
- Toolbar is NOT the only place to expose a command

**Item groupings (3 zones):**
- **Leading edge:** Back button, sidebar toggle, view title, document menu (Duplicate/Rename/Move/Export). NOT customizable.
- **Center area:** Common controls. Customizable by users. Auto-collapses to overflow menu when window shrinks.
- **Trailing edge:** Important persistent items, inspector toggle, search field, More menu, primary action (Done). Visible at all window sizes.

**Primary actions:**
- Use `.prominent` style for key actions (Done, Submit)
- Only ONE primary action; place on trailing side
- System tints it with the accent color

**Spacing & conventions:**
- Max ~3 groups of controls to avoid clutter
- Separate text-labeled buttons from symbol buttons to prevent visual merging
- Insert fixed space (`UIBarButtonItem.SystemItem.fixedSpace`) between text buttons
- Prefer borderless SF Symbols -- no outlined circle symbols needed; the section provides the container
- Use standard system-provided symbols without borders; system handles hover/selection states automatically

**Titles:**
- Concise: word or short phrase, under 15 characters
- Do NOT title with your app name
- Inline title display is standard on macOS (title appears in toolbar)

**Toolbar backgrounds:**
- Reduce custom backgrounds and tinted controls; let the content layer inform toolbar appearance
- Use `ScrollEdgeEffectStyle` to distinguish toolbar from content area
- Let people customize toolbar items (add/remove/rearrange center items)

**Developer APIs:** `NSToolbar`, SwiftUI `.toolbar(content:)`, `ToolbarItemPlacement`

---

## 4. Navigation / Split Views

**Structure:**
- `NavigationSplitView` supports 2 or 3 columns: sidebar, content (optional), detail
- Two-column: sidebar + detail (e.g., Notes)
- Three-column: sidebar + content list + detail (e.g., Mail)

**Column behavior:**
- Persistently highlight selection in each pane to show path through hierarchy
- Use thin divider style (1 pt width) between panes for maximum content space
- Set reasonable min/max pane sizes; keep divider visible
- Let people hide panes to reduce distraction; provide multiple restore paths (toolbar button, menu command, keyboard shortcut)

**Window resizing:**
- Hide tertiary columns (inspector) first as window narrows
- Defer switching to compact layout as long as possible
- Test at common system-provided sizes (halves, thirds, quadrants)
- Smooth transitions as users adjust between min and max window sizes

**Drag and drop:** Consider supporting drag-and-drop between panes for moving content

**Developer APIs:** `NavigationSplitView`, `NSSplitViewController`, `NSSplitView.DividerStyle`

---

## 5. Typography (macOS)

**System font:** SF Pro (sans serif). NY (New York) available for Mac Catalyst apps.

**macOS does NOT support Dynamic Type.** Font sizes are fixed; use dynamic system font variants to match system control text.

**macOS built-in text styles:**
- Large Title: 26 pt, Regular
- Title 1: 22 pt, Regular
- Title 2: 17 pt, Regular
- Title 3: 15 pt, Regular
- Headline: 13 pt, Bold
- Subheadline: 11 pt, Regular
- Body: 13 pt, Regular
- Callout: 12 pt, Regular
- Footnote: 10 pt, Regular
- Caption 1: 10 pt, Regular
- Caption 2: 10 pt, Medium

(Note: exact values may shift between OS releases; use text style APIs, not hardcoded sizes.)

**Hierarchy guidance:**
- Adjust weight, size, and color to convey hierarchy
- Minimize typeface count; stick to SF Pro family
- Prefer Regular, Medium, Semibold, Bold weights; avoid Ultralight, Thin, Light
- Use symbolic traits (bold, loose/tight leading) to create sub-hierarchy within a style

**Tracking:** macOS tracking values differ from iOS; system font dynamically adjusts tracking at every point size

**Developer APIs:** SwiftUI `.font(.title)`, `.font(.body)`, etc. AppKit dynamic system font variants.

---

## 6. Spacing and Layout

**macOS density vs iOS:**
- macOS is higher density than iOS; smaller touch targets (mouse/trackpad precision)
- Controls, rows, and padding are tighter by default
- No system-level Dynamic Type; fixed spacing

**Content width:**
- Extend content to fill the window; backgrounds to edges
- Use `backgroundExtensionEffect()` behind Liquid Glass controls (sidebar, toolbar)
- Use `ScrollEdgeEffectStyle` to transition between content and control areas

**Padding norms:**
- Respect system-defined safe areas, margins, and layout guides
- Avoid content in the camera housing area at top of window (`NSPrefersDisplaySafeAreaCompatibilityMode`)
- Do NOT place critical info/actions at the bottom of windows (users often hide the bottom edge)

**Alignment:**
- Align components to each other for scan-ability; use alignment + indentation to communicate hierarchy
- Group related items; use negative space, background shapes, separator lines

**Adaptability:**
- Test at the full range of window sizes
- Provide smooth transitions during resize
- Account for window controls at leading edge of toolbar (they can overlap your buttons)

---

## 7. Lists and Tables

**Row height:**
- macOS uses `.sidebar` size settings (small/medium/large) for sidebar rows
- For content lists, row height is determined by content + list style
- Keep item text succinct to minimize truncation
- Consider mid-string ellipsis for narrow columns (`lineLimit` + truncation mode)

**Selection styles:**
- Navigation lists: persistently highlight selected row
- Option lists: brief highlight + checkmark or indicator

**Hover states:**
- System provides hover states automatically for standard components
- Liquid Glass controls receive system-defined hover appearance

**Multi-column tables:**
- Use descriptive column headings (nouns, title-style capitalization, no ending punctuation)
- Let people click column headings to sort; click again to reverse
- Let people resize columns
- Consider alternating row colors for wide multi-column tables
- Use outline view (disclosure triangles) for hierarchical data instead of flat table

**List styles:** Plain, sidebar, grouped, inset grouped, bordered (macOS-specific, with alternating row backgrounds)

**Developer APIs:** `List`, `Table`, `ListStyle`, `NSTableView`, `NSOutlineView`

---

## 8. Sheets vs Inline

**When to use sheets on macOS:**
- For scoped, simple tasks closely related to current context
- Requesting specific input (save location, file attachment, format selection)
- Brief, focused -- user should complete and dismiss quickly
- Always modal on macOS (user cannot interact with parent window while sheet is open)
- Users CAN interact with OTHER app windows without dismissing the sheet

**Sheet sizing:**
- Present in a reasonable default size; content-appropriate
- Support resizing when users might want to expand for clarity
- Rounded corners, floats on top of parent window; parent is dimmed

**Button placement on macOS:**
- Done/OK/Cancel at the BOTTOM of the sheet, trailing corner
- (Opposite of iOS, where Done is top-right and Cancel is top-left)

**When NOT to use sheets:**
- Complex or prolonged user flows: open a new window instead
- Repeatedly providing input and observing results: use a panel
- If user needs supplementary info alongside main task: use split view pane or panel

**Inline alternatives:**
- Panel: for inspector-style floating controls that stay open while working
- Split view pane: for persistent supplementary content
- Popover: for small, transient information or options; dismisses on outside click
- Detachable popovers (macOS): become panels when dragged

---

## 9. Search

**macOS placement:**
- Default: trailing side of the toolbar for global search
- In sidebar: at top of sidebar for filtering sidebar content/navigation
- As dedicated sidebar item: for rich search with suggestions, categories, content
- When applied to `NavigationSplitView` with `.searchable(text:)`: appears on trailing edge of toolbar

**`.searchable` placement options:**
- `.automatic`: system decides based on context
- `.sidebar`: places in sidebar (macOS specific; top of sidebar column)
- `.toolbar`: trailing edge of toolbar (default macOS behavior)
- Structural: apply to a specific column view to scope the search to that column

**Placeholder text:**
- Describe what users can search for (e.g., "Departments and products")
- Do NOT just say "Search"

**Behavior:**
- Start search immediately as user types (continuous filtering)
- Consider showing suggested search terms before/during typing
- Clearing the field exits search
- Simplify results; show most relevant first

**Scope controls & tokens:**
- Scope control: segmented control for categories
- Tokens: visual search term filters users can select/edit
- Default to broader scope; let users narrow

**Window resizing:**
- Search field resizes with toolbar
- In compact views, ensure search remains accessible in contextually useful position

**Developer APIs:** `.searchable(text:placement:prompt:)`, `SearchFieldPlacement`, scope/token variants

---

## 10. Color and Materials

**Sidebar materials:**
- Liquid Glass `regular` variant for sidebars (more opaque for legibility)
- Sidebars use user's accent color for icons by default
- Inactive windows lose vibrancy effect (appear subdued, visually "farther away")

**Vibrancy:**
- macOS provides vibrant versions of all system colors
- Use vibrant colors on top of materials for legibility
- `NSVisualEffectView.BlendingMode`: behind-window and within-window modes
- Choose materials by semantic meaning, not apparent color
- Let system views opt into vibrancy; test in various contexts

**Standard macOS materials:**
- Use `NSVisualEffectView.Material` for content-layer backgrounds
- Thicker materials (more opaque) = better contrast for text
- Thinner materials (more translucent) = better context retention

**Accent colors:**
- Set an app accent color; system applies it when user's preference is "multicolor"
- If user sets a specific accent color, system overrides yours (except fixed-color sidebar icons)
- Apply color sparingly to Liquid Glass; reserve for primary actions
- One prominent/tinted button max in a toolbar

**System colors:**
- Never hardcode system color values; use `Color` / `NSColor` APIs
- Dynamic system colors are defined semantically (label, secondaryLabel, separator, etc.)
- Don't redefine semantic meanings (e.g., don't use separator color as text color)

**Light/Dark mode:**
- Provide both light and dark color variants even if shipping single appearance (for Liquid Glass adaptivity)
- Test in both modes and with Increase Contrast enabled

**Content layer:**
- Avoid similar colors in content and overlapping Liquid Glass controls
- Prefer monochromatic toolbar/tab bar appearance over colorful backgrounds

---

## 11. Window Chrome & Toolbar Integration

**macOS window anatomy:**
- Frame (toolbar + title bar) above body content
- Rare: bottom bar below body content (avoid for critical info)
- Three states: main, key (active), inactive -- system provides distinct visual appearances

**Title bar integration:**
- Titles display inline with toolbar controls (standard macOS pattern)
- Window controls (close/minimize/zoom) at leading edge; colored in key window, gray in inactive
- Account for window controls when placing leading-edge toolbar items

**Window behavior:**
- Users expect to move windows so bottom edge is below screen
- Users expect to resize freely; defer compact layout as long as possible
- Support keyboard shortcuts for all toolbar actions
- All toolbar commands must also appear in menu bar

---

## 12. `.inspector()` Modifier Best Practices

```swift
// Basic inspector
MyContentView()
    .inspector(isPresented: $showInspector) {
        InspectorContent()
            .inspectorColumnWidth(min: 200, ideal: 250, max: 350)
    }
```

**Key points:**
- Presents as trailing column in regular size class; adapts to sheet in compact
- Framework restores presentation state across sessions
- Include `InspectorCommands` in your commands for standard toggle shortcut
- Place inspector toggle button on trailing edge of toolbar
- Hide inspector first when window narrows (before hiding other columns)
- Use `.interactiveDismissDisabled()` if inspector should not be user-dismissable via divider drag
- Fixed width via `.inspectorColumnWidth(225)` does NOT prevent user collapse on macOS

---

## Quick Reference: Specific Values & Conventions

| Element | macOS Convention |
|---|---|
| Sidebar icon size | Small / Medium / Large (user-configurable in System Settings) |
| Sidebar row colors | Accent color icons; system selection highlight |
| Split view divider | 1 pt thin style (default) |
| Toolbar title length | Under 15 characters |
| Toolbar primary action | Trailing edge, `.prominent` style, accent-tinted |
| Body text | 13 pt SF Pro Regular |
| Headline | 13 pt SF Pro Bold |
| Footnote | 10 pt SF Pro Regular |
| Caption | 10 pt SF Pro Regular/Medium |
| Sheet dismiss buttons | Bottom of sheet, trailing corner (Done/OK/Cancel) |
| iOS sheet dismiss buttons | Top of sheet (Done top-right, Cancel top-left) |
| Search field placement | Trailing edge of toolbar (global); top of sidebar (filtering) |
| Inspector width | ~200-350 pt range typical; 225 pt example in Apple docs |
| Multi-column table | Alternating row colors; resizable columns; sortable headings |
| Window bottom edge | Never place critical info/actions here |
| Liquid Glass | Regular variant for sidebars; clear variant only over rich media |
| Accent color | Respect user's system accent color; one tinted button max |
