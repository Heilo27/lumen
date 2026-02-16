# World-Class macOS App Design Patterns

A reference of actionable patterns distilled from Bear, Things 3, Craft, Apple Notes, Apple Music, Apple HIG, and practitioner analysis. Focus: what separates great macOS apps from "iOS in a trenchcoat."

---

## 1. NavigationSplitView: The Foundation

Every well-regarded macOS productivity app uses a two- or three-column split view. SwiftUI's `NavigationSplitView` provides this natively.

**Pattern:** Sidebar (220-260pt default width) | Content list (optional middle column) | Detail view.

```swift
NavigationSplitView(columnVisibility: $columnVisibility) {
    SidebarView()
        .navigationSplitViewColumnWidth(min: 200, ideal: 240, max: 320)
} content: {
    ContentListView()
        .navigationSplitViewColumnWidth(min: 250, ideal: 300, max: 400)
} detail: {
    DetailView()
}
.navigationSplitViewStyle(.balanced)
```

**What makes it native:** The sidebar gets a translucent material background automatically. Content extends beneath it. The system handles collapse/expand animations. Users resize columns with drag handles.

**Learned from:** Bear (three-column: tags | notes list | editor), Apple Notes (folders | notes list | note), Apple Music (sidebar | content area).

---

## 2. Sidebar Anatomy

Great sidebars share precise conventions. Deviating from these makes an app feel foreign.

### Structure
- **Sections** separated by headers (uppercased, secondary label color, `.font(.subheadline)`)
- **Rows** with SF Symbol + label, optional trailing badge count
- **Disclosure groups** for collapsible sections (2 levels max per HIG)
- **Bottom bar** for add/remove/status actions (optional)

### Sizing
macOS sidebar row sizes respect System Settings > General > Sidebar icon size:
- **Small:** ~24pt row height, 16x16pt icons
- **Medium:** ~28pt row height, 18x18pt icons (default)
- **Large:** ~32pt row height, 20x20pt icons

Use `.listStyle(.sidebar)` to get these automatically in SwiftUI.

### Icon Conventions
- SF Symbols, not custom bitmaps
- **Default:** Icons tint to user's accent color (respect this; don't override globally)
- macOS Tahoe (26): Sidebar icons default to monochrome black/white due to Liquid Glass
- Use `.symbolRenderingMode(.monochrome)` or let the system decide
- "X-ray of the object" aesthetic: streamlined, more internal detail than toolbar icons

### Badge Counts
- Trailing edge, secondary text color
- `.badge()` modifier in SwiftUI List rows
- Monospaced digits (`.monospacedDigit()`) so counts don't shift layout

**Learned from:** Things 3 (clean section headers: Inbox, Today, Upcoming, Anytime, Someday, Logbook), Bear (nested tag hierarchy with disclosure), Apple Music (Library sections with customizable items).

---

## 3. Toolbar: Inline Title + Sectioned Layout

The unified toolbar (since Big Sur) integrates the title bar. No visible material behind items. Controls float over content.

### Anatomy (Leading to Trailing)
1. **Leading edge:** Back/forward navigation, sidebar toggle, window title (inline)
2. **Center area:** Frequently used actions, segmented controls, customizable items
3. **Trailing edge:** Inspector toggle, search field, primary action (e.g., Done), overflow menu

```swift
.toolbar {
    ToolbarItem(placement: .navigation) {
        // Back button, sidebar toggle (system provides)
    }
    ToolbarItem(placement: .principal) {
        // Title or segmented control
    }
    ToolbarItemGroup(placement: .primaryAction) {
        Button { } label: { Image(systemName: "square.and.pencil") }
        Button { } label: { Image(systemName: "sidebar.right") }
    }
}
```

### Key Rules
- **No bezels** on toolbar buttons (system default since Big Sur)
- **Borderless SF Symbols** preferred; the toolbar section provides the visual container
- **Limit to ~3 groups** to avoid clutter
- Every toolbar item must also be in the **menu bar** (toolbar can be hidden/customized)
- Use `.prominent` style for the single most important action (trailing edge)
- Items auto-collapse to overflow menu when window shrinks

**Learned from:** Things 3 (minimal toolbar: just search + new task), Apple Notes (format bar, table, checklist, media, view options), Craft (breadcrumb navigation in toolbar area).

---

## 4. Typography: System Fonts + Tight Hierarchy

macOS default font size is **13pt** (body). This is smaller than iOS (17pt body). Respecting this is one of the clearest markers of a native Mac app.

### macOS Text Styles (SF Pro)
| Style | Size | Weight | Use Case |
|-------|------|--------|----------|
| Large Title | 26pt | Regular | Hero headers (rare in macOS) |
| Title 1 | 22pt | Regular | Section headers |
| Title 2 | 17pt | Regular | Subsection headers |
| Title 3 | 15pt | Regular | Card titles |
| Headline | 13pt | Bold | Emphasized labels |
| Body | 13pt | Regular | Primary content |
| Callout | 12pt | Regular | Secondary content |
| Subheadline | 11pt | Regular | Supporting text |
| Footnote | 10pt | Regular | Tertiary info, timestamps |
| Caption 1 | 10pt | Medium | Image captions |
| Caption 2 | 10pt | Regular | Metadata |

### Principles
- macOS has **no Dynamic Type**; sizes are fixed by design
- Use **SF Pro** (`.system()`) unless you have a strong brand reason for a custom font
- **Vertical rhythm matters:** Consistent spacing between headings, body, and lists (Bear invested heavily here)
- **Tracking** is dynamically adjusted by the system font at each point size; don't manually kern SF Pro
- Loose leading for long-form reading, tight leading for dense lists
- **Minimize typefaces:** One family, varied by weight and size. Two at most (e.g., SF Pro + SF Mono for code)

**Learned from:** Bear (custom "Bear Sans" typeface with meticulous vertical rhythm for the editor, but system font for chrome), Apple Notes (system font throughout, hierarchy through weight alone).

---

## 5. Information Density: Desktop, Not Mobile

This is the single most common mistake in macOS apps ported from iOS.

### The Rule
On macOS, **higher information density is more valuable than progressive disclosure.** Too many clicks slow desktop users down. Show more, nest less.

### Specific Patterns
- **Sidebar always visible** by default (don't hide it like iOS)
- **List rows:** Compact (24-32pt), not padded (44pt iOS minimum)
- **Table views:** Show multiple columns of data; don't force drill-down for metadata
- **Detail views:** Show all relevant info at once; use sections, not tabs, to organize
- **Inspector panels** (`.inspector()` modifier) for supplementary info rather than sheets/popovers
- **Menu bar** exposes all commands (Mac users expect it)

### Spacing Guidelines
- **Sidebar:** Tight vertical spacing, minimal horizontal padding (8-12pt)
- **Content lists:** 8-12pt vertical padding per row, 12-16pt horizontal
- **Detail views:** 16-20pt margins, 12-16pt between sections
- **Toolbar items:** System-managed spacing; don't add extra padding

**Anti-pattern:** iOS-style cards with 16pt rounded corners and 24pt padding floating in a sea of whitespace. On macOS this wastes screen real estate and looks like a Catalyst afterthought.

**Learned from:** Things 3 (dense task lists with generous but not wasteful spacing), Apple Music (table views showing song, artist, album, duration, plays in columns).

---

## 6. Inspector: The Right-Side Detail Panel

The `.inspector()` modifier (macOS 14+) provides a trailing sidebar for contextual detail.

```swift
.inspector(isPresented: $showInspector) {
    InspectorView(selection: selectedItem)
        .inspectorColumnWidth(min: 200, ideal: 280, max: 350)
}
```

### Key Behaviors
- **Under toolbar** placement (default): Inspector nests under the toolbar
- **Full height** placement: Inspector extends the full window height
- Toggle with `Cmd+Ctrl+I` (system-provided via `InspectorCommands`)
- Shows read/write details about the **selected** content
- Different from a sidebar: it's contextual, not navigational

**Learned from:** Craft (document properties inspector), Apple Notes (note info panel), Keynote/Pages (formatting inspector).

---

## 7. Keyboard Navigation: First-Class Citizen

Mac users navigate by keyboard far more than iOS users. This is non-negotiable for a native feel.

### Essential Shortcuts
- `Cmd+N` — New item
- `Cmd+F` — Find/Search
- `Cmd+,` — Settings/Preferences
- `Cmd+W` — Close window
- `Cmd+Shift+N` — New window/folder/group
- `Cmd+Delete` — Delete selected item
- `Cmd+1/2/3...` — Switch sidebar sections
- `Arrow keys` — Navigate lists
- `Return` — Open/edit selected item
- `Escape` — Cancel/deselect/close popover
- `Tab` — Move focus between controls
- `Cmd+Ctrl+I` — Toggle inspector (if applicable)

### SwiftUI Implementation
```swift
.keyboardShortcut("n", modifiers: .command)
.focusable()
.focused($isFocused)
.onKeyPress(.return) { /* open item */ return .handled }
```

### Focus Management
- Support **Tab** and **Shift+Tab** to move between sidebar, content list, and detail
- Show focus rings on interactive elements (system default; don't suppress)
- Lists should support arrow key navigation with selection binding
- Every command in the toolbar must also be in the **menu bar** with a shortcut

**Learned from:** Things 3 (comprehensive keyboard shortcuts for every action — add task, move, schedule, tag, complete, all without mouse), Craft (Cmd+[ and Cmd+] for navigating block hierarchy).

---

## 8. Color and Material Usage

### System Materials
- **Sidebar:** Translucent material applied automatically by `.listStyle(.sidebar)` within `NavigationSplitView`
- **Toolbar:** No visible background material (since Big Sur); items float over content
- **Liquid Glass** (macOS 26/Tahoe): Translucent, depth-responsive material for controls; use `backgroundExtensionEffect()` to extend content beneath sidebar

### Color Principles
- **Respect the accent color.** Sidebar icons, selection highlights, and primary actions use the user's system accent color. Don't override it globally.
- **Use semantic colors:** `.primary`, `.secondary`, `.tertiary` for text; `.accentColor` for interactive elements
- **Dark mode:** First-class support, not an afterthought. Test every view in both modes.
- **Minimal custom color.** Brand color for the app icon and perhaps one accent; the rest should be system colors.
- **Avoid toolbar tinting.** Use monochromatic toolbar symbols. Let the content layer inform appearance.

### Selection States
- **Sidebar:** System selection highlight (accent color at reduced opacity)
- **Content list:** Row highlight
- **Detail view:** No persistent selection indicator needed

**Learned from:** Things 3 (subtle glass sidebar tint, almost no custom color in chrome), Bear (theme system for editor, but system chrome everywhere else), Apple Music (accent color for playback controls only).

---

## 9. Animation and Transitions

Native macOS apps are animated, but **subtly.** The goal is spatial continuity, not visual spectacle.

### Patterns
- **List insertion/removal:** `.animation(.default, value: items)` — smooth row slides
- **Column show/hide:** System-managed sidebar collapse/expand animation
- **Inspector reveal:** System-managed slide from trailing edge
- **Selection transitions:** Brief highlight fade (0.15-0.25s)
- **Sheet presentation:** System drop-down sheet from toolbar
- **Drag reorder:** Things 3's "flock" animation — multiple items group and follow cursor

### Anti-Patterns
- Hero animations between views (that's iOS `NavigationTransition`)
- Bouncy springs on every interaction
- Full-screen modal transitions for simple actions
- Any animation longer than 0.3-0.5s for UI state changes

**Learned from:** Things 3 (custom animation toolkit, drag flocking, smooth task completion), Bear (subtle editor transitions when switching notes).

---

## 10. Window and Multi-Window Support

Mac users expect window flexibility that iOS never requires.

### Requirements
- **Resizable windows** with sensible minimum sizes (typically 600x400pt minimum)
- **Multiple windows** of the same content (`@Environment(\.openWindow)`)
- **Full-screen mode** support
- **Remember window position and size** between launches
- **Sidebar auto-hides** when window shrinks below threshold
- **Toolbar items overflow** gracefully to chevron menu

```swift
WindowGroup {
    ContentView()
}
.defaultSize(width: 1000, height: 700)
.windowResizability(.contentSize)
```

**Learned from:** Apple Notes (open note in new window, each window independent), Bear (independent note windows for reference while writing).

---

## 11. Search: Fast, Scoped, Keyboard-First

### Pattern
- **Cmd+F** activates search field
- Search field in **trailing edge** of toolbar
- Results filter content list in real-time
- **Scope bar** (tokens/segmented control) for filtering categories
- Search suggestions in a dropdown
- **Cmd+Shift+F** for global/app-wide search (if applicable)

```swift
.searchable(text: $searchText, placement: .toolbar)
.searchScopes($scope) {
    Text("All").tag(SearchScope.all)
    Text("Notes").tag(SearchScope.notes)
    Text("Tags").tag(SearchScope.tags)
}
```

**Learned from:** Bear (instant tag and content search), Things 3 ("super-fast search tool"), Apple Notes (search across all accounts and folders with scope).

---

## 12. Context Menus and Right-Click

macOS users right-click constantly. Every interactive element needs a context menu.

### Requirements
- **Every list row** should have a context menu with relevant actions
- **Sidebar items** need context menus (rename, delete, move, etc.)
- **Copy/paste** actions in context menus where applicable
- Standard system menu items (Cut, Copy, Paste, Select All) should work everywhere

```swift
.contextMenu {
    Button("Rename") { }
    Button("Duplicate") { }
    Divider()
    Button("Delete", role: .destructive) { }
}
```

---

## 13. Drag and Drop

Native macOS apps support rich drag and drop between views and between apps.

### Patterns
- **Reorder** items within lists via drag
- **Move** items between sidebar sections via drag
- **Import** files/content from Finder via drop
- **Export** content to other apps via drag
- Provide **visual feedback** during drag (insertion indicators, highlight drop targets)

```swift
.draggable(item)
.dropDestination(for: Item.self) { items, location in
    // Handle drop
}
```

**Learned from:** Things 3 (drag tasks between lists, multi-select drag with flocking animation), Apple Notes (drag notes between folders), Apple Music (drag songs to playlists).

---

## 14. Settings Window (Not a Sheet)

macOS uses a dedicated Settings window, not an in-app modal.

```swift
#if os(macOS)
Settings {
    SettingsView()
}
#endif
```

### Conventions
- **Cmd+,** opens Settings (system-standard, automatic with `Settings` scene)
- **Tab-based layout** for multiple setting categories (use `TabView` with `.tabViewStyle(.automatic)`)
- **Icon + label** for each tab
- Changes apply immediately (no "Save" button); use toggle/picker controls
- Window is **non-resizable** or has a fixed size per tab

**Learned from:** Every great macOS app. Things 3, Bear, and Craft all use tabbed Settings windows.

---

## 15. Menu Bar: The Command Authority

The menu bar is the complete inventory of every action your app supports.

### Requirements
- **Every** action available in toolbars and context menus must also appear in the menu bar
- Standard menus: App, File, Edit, View, Window, Help (minimum)
- **Keyboard shortcuts** displayed next to menu items
- **Dynamic menu items** that reflect current state (e.g., "Hide Sidebar" / "Show Sidebar")
- `.commands()` modifier for custom command groups

```swift
.commands {
    CommandGroup(after: .sidebar) {
        Button("Toggle Inspector") {
            showInspector.toggle()
        }
        .keyboardShortcut("i", modifiers: [.command, .control])
    }
    CommandMenu("Note") {
        Button("New Note") { }
            .keyboardShortcut("n", modifiers: .command)
        Button("Pin Note") { }
            .keyboardShortcut("p", modifiers: [.command, .shift])
    }
}
```

---

## 16. Selection and Multi-Selection

Desktop apps handle selection differently from mobile.

### Patterns
- **Single click** to select
- **Double click** to open/edit
- **Cmd+Click** to toggle individual items in multi-selection
- **Shift+Click** to extend selection range
- **Cmd+A** to select all
- Selection state is visually clear (highlight row, not just checkmark)

```swift
List(items, selection: $selection) { item in
    ItemRow(item: item)
}
// selection: Set<Item.ID> for multi-select
// selection: Item.ID? for single-select
```

---

## 17. The "Quiet Confidence" Aesthetic

The thread connecting Bear, Things 3, Craft, and Apple's own apps:

1. **System chrome, custom content.** The window frame, sidebar, toolbar, and controls all use system-standard appearance. Personality lives in the content area — the editor, the task view, the document canvas.

2. **Restraint over decoration.** No gratuitous shadows, no extra borders, no unnecessary dividers. Whitespace and alignment do the work.

3. **One accent, not a rainbow.** If your app has a brand color, use it sparingly — the app icon, one primary action, maybe a progress indicator. Everything else is system colors.

4. **Motion serves function.** Animations communicate spatial relationships (where something came from, where it went). They don't exist to be noticed.

5. **Density is a feature.** macOS users chose a Mac because they want to see more and do more. Respect that by showing information, not hiding it behind taps and swipes.

---

## Quick Reference: SwiftUI macOS Checklist

- [ ] `NavigationSplitView` (not `NavigationStack` alone)
- [ ] `.listStyle(.sidebar)` for sidebar lists
- [ ] Sidebar width: 200-320pt range, ~240pt default
- [ ] System font at 13pt body (not iOS 17pt)
- [ ] Compact row heights (24-32pt, not 44pt iOS)
- [ ] Unified toolbar with inline title
- [ ] Inspector via `.inspector()` for contextual detail
- [ ] Full menu bar coverage (`.commands()`)
- [ ] Keyboard shortcuts for all primary actions
- [ ] Context menus on all interactive elements
- [ ] Drag and drop support
- [ ] Multi-window support (`WindowGroup`, `@Environment(\.openWindow)`)
- [ ] Settings window (not sheet) via `Settings` scene
- [ ] Multi-selection with Cmd+Click and Shift+Click
- [ ] Search via `.searchable()` in toolbar
- [ ] Dark mode tested and polished
- [ ] Respect user's accent color
- [ ] Window resizing with graceful content reflow
- [ ] Focus rings and Tab navigation working
- [ ] Minimal animation (0.15-0.3s, functional only)

---

*Compiled 2026-02-14. Sources: Apple HIG (sidebars, toolbars, typography, layout), Bear blog, Cultured Code (Things 3), Craft design studies, Evil Martians macOS design guide, Mario Aguzman sidebar guidelines, WWDC20/22/25 sessions.*
