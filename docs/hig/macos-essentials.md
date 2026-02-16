# macOS Human Interface Guidelines — Essentials

A distilled, actionable reference for SwiftUI developers building native macOS apps.

**Last Updated:** February 2026
**Scope:** macOS-specific patterns, controls, and design principles

---

## Table of Contents

1. [Core Principles](#core-principles)
2. [App Anatomy](#app-anatomy)
3. [Window Management](#window-management)
4. [Navigation Patterns](#navigation-patterns)
5. [The Menu Bar](#the-menu-bar)
6. [Toolbars](#toolbars)
7. [Sidebars & Split Views](#sidebars--split-views)
8. [Panels & Inspectors](#panels--inspectors)
9. [Typography & Spacing](#typography--spacing)
10. [Keyboard & Focus](#keyboard--focus)
11. [Mac vs iOS Design](#mac-vs-ios-design)

---

## Core Principles

### What Makes macOS Different

- **Precision over speed**: Pointer-based interaction allows pixel-perfect manipulation
- **Density over simplicity**: More information, controls, and actions visible at once
- **Multi-window workflows**: People run multiple apps simultaneously, frequently switching context
- **Keyboard-first option**: Many users prefer keyboard shortcuts to mouse/trackpad
- **Menu bar ubiquity**: Every action should be accessible via menu bar, even if available elsewhere

### Design Expectations

- **Consistent menu bar**: People rely on it to learn what an app does
- **Resizable windows**: All window sizes must work gracefully (don't assume fullscreen)
- **Bottom edge hidden**: Users often position windows with bottom edge offscreen
- **Camera housing accommodation**: Content must avoid the notch area on newer Macs
- **Keyboard navigation**: Support Full Keyboard Access for all controls

---

## App Anatomy

### Window Structure

```
┌─────────────────────────────────────────┐
│ Title Bar (with traffic lights)         │  ← Frame
│ Toolbar (optional)                       │  ← Frame
├─────────────────────────────────────────┤
│                                          │
│                                          │
│          Body Content Area               │
│                                          │
│                                          │
└─────────────────────────────────────────┘
```

**Window Frame:**
- Title bar (with close/minimize/zoom buttons)
- Toolbar (when present)
- Bottom bar (rare, avoid if possible)

**Window States:**
- **Main**: Frontmost window, only one per app
- **Key**: Active window accepting input (usually same as main)
- **Inactive**: Windows not in foreground (subdued appearance, no materials)

### Window Controls

**Traffic Lights** (leading edge of title bar):
- Red: Close
- Yellow: Minimize
- Green: Zoom (or enter fullscreen)

**System Behavior:**
- Main/key windows: colored buttons
- Inactive windows: gray buttons
- Materials don't apply to inactive windows (appear flatter)

---

## Window Management

### Best Practices

✅ **DO:**
- Make windows resizable by default
- Support both light and dark appearances
- Adapt layout to window size changes
- Use system-defined window appearances
- Account for camera housing safe area

❌ **DON'T:**
- Create custom window frames or controls
- Put critical content at bottom edge (often hidden)
- Assume minimum/maximum window sizes
- Display content within camera housing area
- Force fullscreen as default behavior

### Window Types

**Primary Window:**
- Main navigation and content
- Represents the core app experience
- Supports app-wide actions

**Auxiliary Window:**
- Specific task or focused content area
- No navigation to other app areas
- Includes close button
- Use sparingly (avoid clutter)

### Developer Guidance

**SwiftUI:**
```swift
Window("Document", id: "main") {
    ContentView()
}
.defaultSize(width: 800, height: 600)
.commands {
    // Menu bar commands
}
```

**Safe Areas:**
```swift
.safeAreaInset(edge: .top) {
    // Custom toolbar content
}
```

**Preference Key:**
Set `NSPrefersDisplaySafeAreaCompatibilityMode` to avoid camera housing issues.

---

## Navigation Patterns

### Hierarchy: NavigationSplitView

macOS apps typically use multi-column navigation:

```
┌──────────┬─────────────┬──────────────────┐
│ Sidebar  │ List/Grid   │ Detail           │
│          │             │                  │
│ • Mail   │ ▸ Inbox     │ Email content    │
│ • Notes  │   Sent      │                  │
│ • Files  │   Drafts    │                  │
└──────────┴─────────────┴──────────────────┘
```

**Typical Patterns:**
- **Two-column**: Sidebar + Detail (e.g., Notes)
- **Three-column**: Sidebar + List + Detail (e.g., Mail)

**SwiftUI:**
```swift
NavigationSplitView {
    // Sidebar
} content: {
    // List (optional middle column)
} detail: {
    // Detail view
}
```

### When to Use

- **NavigationSplitView**: Document-based apps, content browsers, multi-level hierarchies
- **TabView**: Utility apps, preference panes, distinct modes
- **Single window**: Simple utilities, focused tools

---

## The Menu Bar

### Anatomy & Order

Standard menu order:

1. **AppName** (short name, bold)
2. **File**
3. **Edit**
4. **Format** (if text editing)
5. **View**
6. **Custom menus** (app-specific)
7. **Window**
8. **Help**

Plus system-provided:
- **Apple menu** (leading edge, unmodifiable)
- **Menu bar extras** (trailing edge, system-managed)

### Essential Menus

#### AppName Menu
```
About [AppName]
Settings…               ⌘,
─────────────────────
Services               ▸
─────────────────────
Hide [AppName]          ⌘H
Hide Others             ⌥⌘H
Show All
─────────────────────
Quit [AppName]          ⌘Q
```

#### File Menu (if applicable)
```
New                     ⌘N
Open…                   ⌘O
Open Recent            ▸
─────────────────────
Close                   ⌘W
Save                    ⌘S
Duplicate               ⇧⌘S
Rename…
Move To…
Export…
─────────────────────
Page Setup…             ⇧⌘P
Print…                  ⌘P
```

#### Edit Menu
```
Undo                    ⌘Z
Redo                    ⇧⌘Z
─────────────────────
Cut                     ⌘X
Copy                    ⌘C
Paste                   ⌘V
Paste and Match Style   ⌥⇧⌘V
Delete
Select All              ⌘A
─────────────────────
Find                   ▸
Spelling and Grammar   ▸
```

#### View Menu
```
Show/Hide Toolbar
Show/Hide Sidebar       ⌘⌃S (example)
Enter/Exit Full Screen  ^⌘F
```

#### Window Menu
```
Minimize                ⌘M
Zoom
─────────────────────
Bring All to Front
─────────────────────
[Window list, dynamic]
```

### Best Practices

✅ **DO:**
- Keep all menus visible (disable items if needed, don't hide)
- Use one-word menu titles when possible
- Support standard keyboard shortcuts
- Make every toolbar/UI action available in menu bar
- Use title-style capitalization for menu items

❌ **DON'T:**
- Repurpose standard shortcuts (⌘Q, ⌘W, ⌘S, etc.)
- Use more than one modifier key for dynamic menu items
- Include panels in Window menu's document list
- Change menu item order from system standard

### Dynamic Menu Items

Menu items that change when holding modifier keys:

```
Normal:   Minimize             ⌘M
+ Option: Minimize All         ⌥⌘M
```

**Rules:**
- Use only for advanced shortcuts to tasks achievable other ways
- Single modifier key only (Option most common)
- Primarily for menu bar menus, not contextual menus

---

## Toolbars

### Anatomy

```
┌─────────────────────────────────────────────────────┐
│ ← | Title     [Controls]    [More] 🔍 [Primary]    │
│   Traffic                   Center  Search Action  │
│   Lights                    Items                   │
└─────────────────────────────────────────────────────┘
```

**Three Sections:**

1. **Leading**: Back/Forward, Sidebar toggle, Title, Document menu
2. **Center**: Common actions, customizable controls
3. **Trailing**: Search, More menu, Primary action (e.g., Done)

### Item Placement

**Leading Edge (non-customizable):**
- Navigation controls (back/forward)
- Show/hide sidebar button
- Window/document title
- Document menu (Duplicate, Rename, Move, Export)

**Center (customizable):**
- Frequently used actions
- Collapses to overflow menu when window narrows
- Logical groupings with spacing

**Trailing Edge:**
- Search field
- More menu (⋯)
- Primary action button (tinted)
- Inspector toggle

### Best Practices

✅ **DO:**
- Use standard symbols without borders (SF Symbols)
- Group items logically (max 3 groups)
- Make all items available in menu bar too
- Use `.prominent` style for primary action
- Add fixed space between text-labeled buttons
- Let people customize center section

❌ **DON'T:**
- Overcrowd the toolbar
- Use custom backgrounds/tints (use system materials)
- Place critical actions only in toolbar
- Mix symbols and text labels without separation
- Use outlined/bordered symbol variants

### SwiftUI Example

```swift
.toolbar {
    ToolbarItemGroup(placement: .navigation) {
        Button(action: toggleSidebar) {
            Label("Sidebar", systemImage: "sidebar.left")
        }
    }

    ToolbarItemGroup(placement: .principal) {
        // Center items
        Button(action: {}) {
            Label("Action", systemImage: "star")
        }
    }

    ToolbarItem(placement: .primaryAction) {
        Button("Done") {
            // Primary action
        }
        .buttonStyle(.borderedProminent)
    }
}
```

### Window Title Display

**Patterns:**
- Inline with toolbar items (common in modern macOS)
- Centered in title bar (traditional)
- Hidden if redundant (e.g., single-window apps)

**Rules:**
- Don't use app name as window title (not useful)
- Keep titles under 15 characters
- Provide useful context about content/location

---

## Sidebars & Split Views

### Sidebar Design

**Purpose:** Navigate between top-level sections or collections.

**Appearance:**
- Floats above content (Liquid Glass material)
- Content extends underneath (via background extension or scrolling)
- Row height adapts to sidebar size (Small/Medium/Large in settings)
- Icons use system accent color (unless specific meaning requires fixed color)

### Best Practices

✅ **DO:**
- Let people customize sidebar contents
- Use SF Symbols for sidebar items
- Allow hiding/showing (View menu + keyboard shortcut)
- Extend content beneath sidebar
- Support up to 2 levels of hierarchy
- Use disclosure triangles for grouped items

❌ **DON'T:**
- Show more than 2 hierarchy levels in sidebar
- Use fixed colors for all icons (respect user accent color)
- Hide sidebar by default
- Place critical info at bottom (window may be moved)
- Make it the only navigation method

### Split View Patterns

**Two-Pane:**
```
┌──────────┬──────────────────┐
│ Sidebar  │ Detail           │
│          │                  │
│ • Notes  │ Note content     │
│ • Tags   │                  │
└──────────┴──────────────────┘
```

**Three-Pane:**
```
┌──────────┬──────────┬───────────┐
│ Sidebar  │ List     │ Detail    │
│          │          │           │
│ • Inbox  │ Email 1  │ Content   │
│ • Sent   │ Email 2  │           │
└──────────┴──────────┴───────────┘
```

### Dividers

**Default:** Thin (1pt) style
- Maximizes content space
- Sufficient for most cases

**Thick dividers:** Only when needed for visual clarity (rare)

**Interaction:**
- Draggable to resize panes
- Set reasonable min/max sizes
- Keep divider visible at all sizes

### Inspector Pattern

Use trailing pane of split view to show:
- Details of current selection
- Auto-updates when selection changes
- Contextual controls/settings

**Alternative:** Floating panel (less common)

### SwiftUI Example

```swift
NavigationSplitView {
    List(items) { item in
        NavigationLink(item.name, value: item)
    }
    .navigationTitle("Library")
} content: {
    // Optional middle column
    if let selected = selectedItem {
        List(selected.children) { child in
            NavigationLink(child.name, value: child)
        }
    }
} detail: {
    DetailView()
}
.navigationSplitViewStyle(.balanced)
```

---

## Panels & Inspectors

### Panel Types

**Standard Panel:**
- Light/dark appearance matching system
- Less prominent than main window
- Floats above app windows
- Title bar for positioning

**HUD Panel:**
- Dark, translucent appearance
- For media/immersive apps only
- Minimal controls (system controls don't match HUD style)
- Use sparingly

### When to Use Panels

✅ **Good Uses:**
- Inspector (shows selection details)
- Font/Color pickers
- Supplementary tools for editing
- Context-specific settings

❌ **Avoid:**
- Primary navigation
- Essential app functionality
- Replacing main window content
- Storing document content

### Best Practices

✅ **DO:**
- Write brief, noun-based titles ("Fonts", "Inspector")
- Use simple adjustment controls (sliders, steppers)
- Show/hide with app activation state
- Add show/hide command to View menu
- Auto-update inspector when selection changes

❌ **DON'T:**
- Include in Window menu's document list
- Make minimize button available
- Require text entry (prefer direct manipulation)
- Use HUD style unless media-focused app
- Keep visible when app is inactive

### Inspector vs Info Window

**Inspector:**
- Updates automatically with selection changes
- Use panel or split view pane

**Info Window:**
- Maintains same content regardless of selection
- Use regular window, not panel

---

## Typography & Spacing

### System Font: SF Pro

**Weights Available:**
- Ultralight, Thin, Light (avoid for small text)
- Regular, Medium, Semibold, Bold (prefer these)
- Heavy, Black

**Special Variants:**
- SF Pro Rounded (soft UI)
- SF Compact (watchOS, complications)
- SF Mono (code, monospaced content)

**Serif Option:** New York (NY)

### Text Styles

macOS defines semantic text styles (no Dynamic Type on Mac):

| Style             | Size | Weight    | Use Case                    |
|-------------------|------|-----------|----------------------------|
| Large Title       | 26pt | Regular   | Section headers            |
| Title 1           | 22pt | Regular   | Primary headings           |
| Title 2           | 17pt | Regular   | Secondary headings         |
| Title 3           | 15pt | Regular   | Tertiary headings          |
| Headline          | 13pt | Bold      | List headers, emphasis     |
| Body              | 13pt | Regular   | Default content text       |
| Callout           | 12pt | Regular   | Secondary content          |
| Subheadline       | 11pt | Regular   | Supplementary info         |
| Footnote          | 10pt | Regular   | Least prominent text       |
| Caption 1         | 10pt | Regular   | Image captions             |
| Caption 2         | 10pt | Medium    | Image captions (emphasis)  |

### SwiftUI Usage

```swift
Text("Title")
    .font(.title)

Text("Body")
    .font(.body)

Text("Caption")
    .font(.caption)
```

### Spacing Guidelines

**General Principles:**
- macOS favors density over whitespace (vs iOS)
- Reduce vertical padding compared to iOS
- Allow more horizontal information
- Maintain clear visual hierarchy

**Common Values:**

| Element            | Spacing   | Notes                          |
|-------------------|-----------|--------------------------------|
| Window padding    | 20pt      | Standard edge insets           |
| Section spacing   | 16-20pt   | Between major groups           |
| Item spacing      | 8-12pt    | Between related items          |
| Label-control gap | 8pt       | Horizontal label to field      |
| Toolbar height    | 52pt      | Standard toolbar               |
| Sidebar min width | 180pt     | Typical minimum                |
| Button min width  | 64pt      | For text buttons               |
| List row height   | 20-24pt   | Compact list rows              |

**Layout Constraints:**
- Use Auto Layout / SwiftUI layout system
- Safe area insets for camera housing
- Bottom edge: Don't rely on visibility

---

## Keyboard & Focus

### Full Keyboard Access

macOS supports complete keyboard navigation:

**Tab Key Navigation:**
- Moves between focus groups
- Sidebar → Main content → Inspector
- Respects reading order (LTR/RTL)

**Arrow Key Navigation:**
- Within focus groups (lists, grids)
- Directional movement like tvOS
- Limited to current group

**Focus Indicators:**
- **Halo effect**: Outline around focused item (text fields, custom views)
- **Highlight**: Background color for list/table rows (uses accent color)

### Standard Keyboard Shortcuts

**Modifier Key Order:** Control, Option, Shift, Command

| Category      | Action              | Shortcut      |
|---------------|---------------------|---------------|
| **App**       | Quit                | ⌘Q            |
|               | Hide                | ⌘H            |
|               | Settings            | ⌘,            |
| **File**      | New                 | ⌘N            |
|               | Open                | ⌘O            |
|               | Close               | ⌘W            |
|               | Save                | ⌘S            |
|               | Print               | ⌘P            |
| **Edit**      | Undo                | ⌘Z            |
|               | Redo                | ⇧⌘Z           |
|               | Cut                 | ⌘X            |
|               | Copy                | ⌘C            |
|               | Paste               | ⌘V            |
|               | Select All          | ⌘A            |
|               | Find                | ⌘F            |
| **View**      | Full Screen         | ^⌘F           |
| **Window**    | Minimize            | ⌘M            |
|               | Close Window        | ⌘W            |
| **Navigation**| Sidebar toggle      | (varies)      |
|               | Tab switching       | ⌘1-9          |

### Custom Shortcuts

**Rules:**
- Don't repurpose standard shortcuts
- Define only for frequent app-specific actions
- Use modifier order: Control, Option, Shift, Command
- List upper character directly (don't add Shift)
  - Correct: ⌘? (Help)
  - Incorrect: ⇧⌘/ (confusing)

**SwiftUI:**
```swift
Button("Action") {
    performAction()
}
.keyboardShortcut("k", modifiers: [.command, .shift])
```

**CommandMenu:**
```swift
.commands {
    CommandGroup(after: .newItem) {
        Button("Custom Action") {
            customAction()
        }
        .keyboardShortcut("n", modifiers: [.command, .shift])
    }
}
```

---

## Mac vs iOS Design

### Key Differences

| Aspect              | iOS                          | macOS                              |
|---------------------|------------------------------|------------------------------------|
| **Input**           | Touch (finger-sized targets) | Pointer (pixel-precise)            |
| **Density**         | Spacious, breathable         | Dense, information-rich            |
| **Navigation**      | Stack-based, back button     | Multi-column, persistent context   |
| **Context**         | Single fullscreen app        | Multiple windows, apps side-by-side|
| **Toolbar**         | Bottom (iOS) or top (iPad)   | Top, integrated with title bar     |
| **Menu**            | Hidden/contextual            | Always-visible menu bar            |
| **Typography**      | Dynamic Type                 | Fixed sizes (accessibility options)|
| **Spacing**         | Generous padding             | Tighter, compact                   |
| **Tab Bar**         | Bottom edge, simple          | Top edge, convertible to sidebar   |

### Design Translation Mistakes

❌ **Common Errors When Porting iOS → macOS:**

1. **Oversized touch targets** — 44pt buttons waste space on Mac
2. **Missing menu bar** — Every action needs menu bar equivalent
3. **No keyboard shortcuts** — Mac users expect keyboard-first option
4. **Full-bleed buttons** — iOS full-width buttons feel alien on Mac
5. **Hidden controls** — Don't rely on gestures; provide visible controls
6. **Single window assumption** — Support multiple document windows
7. **Bottom-aligned critical content** — Often hidden on Mac

✅ **Correct Adaptations:**

1. **Reduce padding** — Tighter spacing, more info density
2. **Add menu bar** — Complete command hierarchy
3. **Toolbar refinement** — System-provided appearance, center controls
4. **Keyboard shortcuts** — For all primary actions
5. **Multi-window support** — Document-based architecture
6. **Sidebars/split views** — Instead of navigation stacks
7. **Resizable windows** — Graceful layout at all sizes
8. **Focus management** — Full keyboard access support

### Mac Catalyst Considerations

When bringing iPad app to Mac:

**Automatic Changes:**
- Tab bar → Sidebar option
- Navigation bar → Toolbar
- Gestures → Menu bar commands
- Touch targets → Smaller controls

**Manual Refinements Needed:**
- Custom toolbar items
- Menu bar organization
- Keyboard shortcuts
- Window sizing constraints
- macOS-specific control styles

---

## Quick Reference: Do's and Don'ts

### Visual Design

✅ **DO:**
- Use system fonts (SF Pro, NY)
- Respect user accent color
- Support light and dark modes
- Extend content beneath sidebars/toolbars (Liquid Glass)
- Use SF Symbols for icons

❌ **DON'T:**
- Create custom window chrome
- Override system materials
- Use iOS spacing/sizing
- Force fullscreen
- Ignore camera housing safe area

### Layout & Spacing

✅ **DO:**
- Make windows resizable
- Support multi-column layouts
- Use Auto Layout / SwiftUI layout
- Test at various window sizes
- Assume bottom edge is hidden

❌ **DON'T:**
- Rely on fixed window sizes
- Place critical content at bottom
- Use iOS padding values
- Assume minimum screen size
- Block window resizing

### Interaction

✅ **DO:**
- Provide menu bar for all actions
- Support keyboard shortcuts
- Enable Full Keyboard Access
- Allow toolbar customization
- Persist selections in split view panes

❌ **DON'T:**
- Make toolbar the only access point
- Repurpose standard shortcuts
- Require mouse for all operations
- Hide essential functionality in panels
- Auto-open multiple windows on launch

### Navigation

✅ **DO:**
- Use NavigationSplitView for hierarchy
- Show sidebar by default (if present)
- Highlight current selection persistently
- Provide View menu show/hide commands
- Support drag-and-drop between panes

❌ **DON'T:**
- Use navigation stacks (iOS pattern)
- Hide navigation by default
- Exceed 2 levels in sidebar
- Rely only on gestures
- Remove standard window controls

---

## Resources

### Apple Documentation
- [macOS HIG](https://developer.apple.com/design/human-interface-guidelines/)
- [SF Symbols App](https://developer.apple.com/sf-symbols/)
- [Apple Design Resources](https://developer.apple.com/design/resources/)

### SwiftUI Components
- `NavigationSplitView` — Multi-column navigation
- `Window` — Scene declaration
- `Commands` — Menu bar customization
- `.toolbar()` — Toolbar items
- `MenuBarExtra` — Menu bar extras
- `NSToolbar` — Advanced toolbar (AppKit)

### AppKit Bridge
- `NSWindow` — Window management
- `NSSplitView` — Horizontal/vertical split views
- `NSPanel` — Floating panels
- `NSToolbar` — Toolbar customization

### Key WWDC Sessions
- "Make your windows feel tailor-made for macOS" (2024)
- "Elevate the design of your iPad app" (2025)
- "Get to know the new design system" (2025)

---

## Version Notes

**macOS 26 (Tahoe):**
- Liquid Glass design system
- Enhanced toolbar appearance
- Improved sidebar styles
- Updated spacing guidelines

**Compatibility:**
- Most guidance applies to macOS 13+
- Liquid Glass: macOS 15+
- NavigationSplitView: macOS 13+
- SF Symbols 7: Latest

---

*This reference distills the official macOS Human Interface Guidelines for practical application in SwiftUI development. Always consult the official HIG for comprehensive guidance.*

*Source: Apple Human Interface Guidelines (2026-02)*
