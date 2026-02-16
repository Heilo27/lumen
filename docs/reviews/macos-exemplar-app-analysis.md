# macOS Exemplar App Analysis

**Purpose:** Research world-class macOS apps to extract actionable design patterns for Hide the Word's macOS experience.
**Date:** 2026-02-14
**Context:** HTW recently shipped Phase 1 macOS redesign (NavigationSplitView, sidebar, density, hover). This analysis informs the next polish phase: inspector panel, drag-and-drop, double-click, and deeper macOS-native patterns.

---

## 1. Apple HIG Foundations (Current as of macOS Tahoe 26)

### Sidebar Guidelines

- A sidebar **floats above content** in the Liquid Glass layer. Content should extend beneath it (via scroll or `backgroundExtensionEffect()`).
- **Two levels of hierarchy max.** Deeper hierarchy belongs in a content list (middle column) between sidebar and detail.
- **Let people customize** sidebar contents and ordering.
- **Disclosure controls** for collapsible groups when content is large.
- **SF Symbols** with the user's accent color (avoid fixed icon colors).
- **Auto-hide/reveal** when the container window resizes below a threshold.
- **Never put critical actions at sidebar bottom** (windows get repositioned).

### Split Views

- **Persistently highlight** current selection in each pane -- clarifies hierarchy relationships.
- **Drag and drop between panes** is expected.
- **Thin dividers** (1pt) are preferred for maximum content space.
- **Let people hide panes** with multiple restore mechanisms (toolbar button, menu command, keyboard shortcut).
- macOS split views support vertical, horizontal, or mixed arrangements.

### Inspector Panels

- Use a **panel or split view pane** for inspector functionality.
- Inspector **auto-updates** when selection changes (vs. Info window which maintains fixed content).
- Prefer **simple adjustment controls** (sliders, steppers) over text fields in panels.
- Panels float above other windows; show when app is active, hide when inactive.
- Reference by title only: "Show Inspector" in menus (not "Show Inspector Panel").

### Modality

- **Present modally only when there's a clear benefit** -- it removes people from context.
- Keep modal tasks **simple, short, streamlined**.
- Avoid **modal hierarchies** (modals within modals).
- macOS apps should prefer **sheets or separate windows** over full-screen modals.
- Always provide an **obvious dismiss** mechanism.

### NavigationSplitView

- Two-column (`sidebar:detail:`) or three-column (`sidebar:content:detail:`) variants.
- Selection in leading columns drives content in subsequent columns.
- `NavigationSplitViewVisibility` for programmatic column control.
- `navigationSplitViewColumnWidth(min:ideal:max:)` for column sizing.
- `navigationSplitViewStyle(_:)` with `.prominentDetail` or balanced emphasis.
- Automatic sidebar toggle toolbar item (removable with `toolbar(removing:)`).
- Can embed `NavigationStack` inside columns for drill-down.

---

## 2. App-by-App Analysis

### Things 3 (Cultured Code) -- Task Management

**What makes it great:** The gold standard for keyboard-first macOS productivity apps. Every interaction is designed to keep your hands on the keyboard.

**Sidebar:**
- Fixed smart lists at top: Inbox, Today, Upcoming, Anytime, Someday, Logbook, Trash
- Below: Areas (collapsible) containing Projects
- Sidebar items use SF Symbol-weight icons with the accent color
- Projects nest under Areas but never deeper than one level
- Sidebar width is fixed and narrow -- just enough for titles

**Modals vs. Inline:**
- **Quick Entry** (Ctrl+Space): Global system-wide capture modal that works even when Things is backgrounded. Minimal fields: title, notes, optional metadata. The modal is purpose-built -- not a full form, just the minimum to capture a thought.
- **Inline creation**: New todos created directly in-place in the list with a single Return key press. No modal, no dialog. Editing happens in-context.
- **Headings** in projects are inline dividers that group tasks -- no modal to create, just a keyboard shortcut.
- Detail editing happens in a right panel (inspector-like), not a modal.

**Content Rendering:**
- Clean sans-serif typography with generous line spacing
- Subtle use of color: checkboxes, tags, and dates get color; task text stays black
- Headings are bold dividers with extra whitespace, not visual chrome
- High information density without clutter -- every pixel earns its place

**Multiple Views:**
- Today, Upcoming, Anytime, Someday are different *temporal views* of the same tasks
- Projects and Areas are *organizational views*
- Logbook is a *historical view*
- No mode switcher UI needed -- the sidebar IS the mode switcher

**Keyboard-First:**
- **Type Travel**: Start typing anywhere to instantly jump to any project/area (no Cmd+K needed -- just type)
- Cmd+N: new todo; Cmd+Shift+N: new project
- Return: create new item inline
- Tab/Shift-Tab: indent/outdent
- Cmd+S: move to a different project (via Quick Find)
- Arrow keys: navigate between items
- Space: toggle selection
- Comprehensive keyboard shortcuts for every action in menus

**HTW Takeaway:** Type Travel is revolutionary. For a scripture app, imagine typing "Romans" in the sidebar and instantly scoping to that book. Things proves that the sidebar should be the primary mode switcher, not a hamburger menu or tab bar. Inline creation (Return to add) is far superior to "New Item" modals.

---

### Bear (Shiny Frog) -- Notes

**What makes it great:** The best typography in any note-taking app. Three-column layout that feels effortless. Tags-as-organization is a masterclass in flat hierarchy.

**Sidebar:**
- Two sections: **Notes** (built-in: All, Untagged, Trash, Archive) and **Tags** (user-created)
- Tags are hierarchical with `/` separator (e.g., `work/projects/alpha`) but display flat with disclosure
- Each tag can have a custom icon (250+ options) -- visual distinctiveness without color overload
- Pinned tags float to the top
- Sidebar is narrow, text-only (icon + label), no metadata

**Modals vs. Inline:**
- Almost **zero modals**. Notes are created with a single click or Cmd+N -- you're immediately editing.
- Tag assignment is inline via `#tag` syntax in the note body
- The **information panel** (Cmd+Shift+I) slides in from the right as a resizable inspector showing word count, reading time, TOC, and backlinks -- not a modal
- Export/share is the only modal-ish interaction (sheet)

**Content Rendering:**
- **Custom typeface** designed specifically for Bear 2
- Meticulous **vertical rhythm** -- spacing around headings, lists, and code blocks is hand-tuned
- 28 built-in themes (Pro) with dark/light variants
- Typography preference panel: choose OS fonts for text, headers, and code independently
- Markdown rendered inline (not source/preview split) -- bold is bold, headers are big, links are blue
- Generous margins that shrink gracefully at narrow widths

**Multiple Views:**
- Note list (middle column) acts as the content list
- Detail (right column) is always the editor
- Information panel is an inspector overlay, toggled on/off
- No "reading mode" vs "editing mode" -- editing IS the reading experience

**Keyboard-First:**
- Cmd+1/2/3: toggle column visibility
- Cmd+N: new note
- Cmd+Shift+F: search
- Cmd+L: create link
- Markdown shortcuts (Cmd+B, Cmd+I, etc.)
- Tab navigation between columns

**HTW Takeaway:** Bear's information panel is exactly the pattern for verse detail inspection -- slide-in, auto-updating, resizable, togglable. The tag-as-organization model maps to books-of-the-Bible or custom categories. Typography investment pays massive dividends in a text-heavy app. Inline markdown rendering (not source/preview) is the way to handle verse formatting.

---

### Craft (Craft Docs) -- Documents

**What makes it great:** Native macOS app (not Electron) with block-based editing that feels like writing, not programming. Spaces provide organizational separation without cognitive overload.

**Sidebar:**
- **Spaces** at the top (switchable, like workspaces)
- Within a space: Documents, Calendar, Search, Tags
- Folders and subfolders nest visually with disclosure triangles
- Recent documents surface automatically
- Sidebar is wider than Bear/Things -- accommodates document titles and folder trees

**Modals vs. Inline:**
- Block creation is entirely inline -- type to create, drag to rearrange
- **Slash commands** (/) for block type insertion -- inline, not modal
- Link creation uses an inline popover, not a modal
- Sharing and export use sheets (appropriate modals)
- Spaces are created via the sidebar directly

**Content Rendering:**
- **Block-based**: every paragraph, heading, list item, and image is a discrete block
- Beautiful default typography with multiple page styles (serif, sans-serif, monospace)
- Cover images on documents for visual identity
- Cards/link previews render inline with rich metadata
- Toggle blocks for progressive disclosure within documents
- Clean whitespace between blocks creates breathing room

**Multiple Views:**
- List view vs. card/grid view for document browsing
- Calendar view for date-based notes
- Tags view with filters for cross-cutting organization
- Each space is essentially a mode boundary
- Documents can be opened in separate windows

**Keyboard-First:**
- Arrow keys for block navigation
- Tab/Shift-Tab for indentation
- Cmd+K for linking
- `/` for slash commands
- Cmd+Enter for toggling block types
- Multi-window via Cmd+Shift+N

**HTW Takeaway:** Craft's "Spaces" concept maps well to Study Sets in HTW -- each study set could be a space-like context that scopes all navigation. Block-based rendering is relevant for verse-level interaction. Slash commands could inspire quick-action patterns (e.g., type "/" in a verse list to quick-add to stack, mark as learned, etc.).

---

### Apple Notes

**What makes it great:** The benchmark for "feels like it belongs on macOS." Zero learning curve. Instant sync. System integration (Quick Notes, Share Extension).

**Sidebar:**
- Smart Folders at top (All Notes, Shared, Recently Deleted)
- User folders below, supporting nesting
- iCloud/On My Mac separation
- Drag and drop between folders
- Search field in sidebar
- Folder badges show note count

**Modals vs. Inline:**
- **Zero modals for creation** -- Cmd+N creates a note, you start typing
- Formatting toolbar appears contextually (not always visible)
- Tags added inline via `#tag` syntax
- Folder creation via sidebar context menu (no modal)
- Share sheet is the only true modal
- Attachments added via drag and drop

**Content Rendering:**
- System fonts (San Francisco) -- no custom typography
- Clean formatting: titles, headings, body, checklists, tables
- Inline images and sketches
- Link previews
- Generous padding and line spacing
- Adapts perfectly to window size changes

**Multiple Views:**
- List view (default) vs. Gallery view for note browsing
- Sort by date modified, date created, title
- Note list (middle) + editor (right) in split view
- Quick Note mode (separate small window)

**Keyboard-First:**
- Standard macOS text editing shortcuts
- Cmd+N: new note
- Cmd+Shift+F: find in all notes
- Cmd+F: find in current note
- Formatting shortcuts (Cmd+B, Cmd+I, etc.)

**HTW Takeaway:** Apple Notes proves that the simplest interaction model wins for creation. No wizard, no form, no modal. Just start. The distinction between "Search across everything" (Cmd+Shift+F) and "Search within current" (Cmd+F) is worth adopting. Gallery view for visual browsing could inspire a verse card grid mode.

---

### Anki -- Flashcards

**What makes it great on macOS:** It isn't. Anki is the cautionary tale. Incredibly powerful SRS algorithm wrapped in a UI that actively repels users.

**What's wrong:**
- Interface looks like a 2006 Qt application -- because it is
- No sidebar navigation -- uses a flat deck list with nested decks shown as text indentation
- Modal-heavy: adding cards, editing cards, browsing cards, statistics -- everything opens a separate window or modal dialog
- No split view, no inspector, no contextual editing
- Typography is basic (system default, no rhythm or hierarchy)
- macOS integration is minimal (no menu bar commands, limited keyboard shortcuts)
- Configuration requires Reddit deep-dives and YouTube tutorials

**What it gets right:**
- The SRS algorithm (SM-2 / FSRS) is best-in-class
- Content-agnostic -- supports any card format
- Plugin ecosystem adds missing functionality
- Study session flow is focused: see card, think, reveal, rate
- Statistics are comprehensive (though badly presented)

**HTW Takeaway:** Anki is proof that a great algorithm with a terrible UI loses to a good algorithm with a great UI. HTW already has better UX than Anki. The lesson is: never let the power-user configuration complexity leak into the primary interface. Study session flow should be as focused as Anki's (card → think → reveal → rate), but wrapped in native macOS chrome. Statistics should be visual and contextual (inline progress rings, not a separate statistics window).

---

### Day One (Automattic) -- Journaling

**What makes it great:** Beautiful full-bleed entry presentation. Timeline as navigation. The "journal as artifact" feeling.

**Sidebar:**
- **Journal drawer** (collapsible) lists journals by name with color dots
- "All Entries" at top aggregates across journals
- Shared journals appear below personal journals
- Toggle with Opt+Cmd+J or sidebar button
- Auto-collapses at small window sizes

**Modals vs. Inline:**
- New entry is instant: Cmd+N or click "+" -- opens directly in the editor
- Date picker is an inline popover
- Media attachment via drag and drop (no file picker modal unless requested)
- Entry can be opened in a **separate window** (File > New Entry in New Window) -- true macOS multi-window
- Template selection is a small popover, not a full modal

**Content Rendering:**
- **Premium typography**: Hoefler fonts (Whitney, Sentinel, Ideal Sans) plus Apple's New York
- Rich media inline: photos render full-width, audio has playback controls
- Date headers with location and weather metadata
- Generous whitespace between entries in timeline
- Each entry feels like a page in a physical journal

**Multiple Views:**
- **Timeline** (chronological list with previews)
- **Calendar** (visual overview of journaling activity)
- **Map** (location-based view of entries)
- **Photos** (media-centric grid)
- All views show the same content through different lenses

**Keyboard-First:**
- Opt+Cmd+J: toggle journal drawer
- Cmd+N: new entry
- Standard rich text shortcuts
- Cmd+Click for multi-select in timeline

**HTW Takeaway:** Day One's multi-view pattern (Timeline/Calendar/Map/Photos showing the same entries) is directly applicable -- HTW could show verses via Study Order, Book Order, Mastery Level, or Practice History. The "journal drawer" collapsibility pattern is better than a fixed sidebar for focused study sessions. Premium typography immediately elevates perceived quality.

---

### Reeder (Silvio Rizzi) -- Feed Reader

**What makes it great:** The most refined three-column layout on macOS. Content density that never feels cramped. Reading as the primary experience.

**Sidebar:**
- Feed categories/folders with unread counts
- Collapsible feed groups
- Smart feeds: All, Unread, Starred
- Very narrow (icon + label + badge)
- Sidebar sections are collapsible to reduce cognitive load

**Modals vs. Inline:**
- **Zero modals in the reading flow** -- everything is sidebar → list → article
- Feed subscription is a simple URL field (not a wizard)
- Article actions (star, read later, share) are toolbar buttons or swipe gestures
- Settings in a standard Preferences window (Cmd+,)

**Content Rendering:**
- **Reader view** strips website chrome and renders articles in clean typography
- Per-feed reader view option (some feeds get reader, some get original)
- Bionic Reading mode for speed reading
- Customizable text size and column width
- Mark-as-read based on **scroll position** (not explicit toggle)
- Generous whitespace in article list -- each item shows title, source, date, preview snippet

**Multiple Views:**
- Three-column (sidebar + list + article) is the primary mode
- Columns auto-hide when window narrows -- responsive to window size
- Per-feed customization (reader view on/off)
- Article list density is adjustable

**Keyboard-First:**
- J/K: next/previous article
- Space: scroll article / advance to next
- S: star
- R: mark read
- V: open in browser
- Arrow keys for navigation
- Vim-like efficiency

**HTW Takeaway:** Reeder's auto-hiding columns based on window width is essential for macOS. The scroll-position-based progress tracking could inspire "mark as reviewed" when scrolling through verses. J/K navigation between verses would feel natural to power users. Reeder proves that the reading experience should be the hero -- minimal chrome, maximum content.

---

### Apple Music

**What makes it great:** Category switching in the sidebar that preserves state. Each section remembers where you were.

**Sidebar:**
- **Library sections**: Recently Added, Artists, Albums, Songs, Genres, Made for You
- **Playlists** section below (user-created + smart playlists)
- Customizable: Edit button lets users choose which library sections appear
- Drag-and-drop to add songs to playlists directly from the content area

**Modals vs. Inline:**
- Playlist creation: dialog (minimal -- name + description)
- Song info: inspector-style panel (Cmd+I) or inline editing in the song list
- Queue management: side panel that slides in
- Share: system share sheet
- Most interactions are contextual (right-click context menus)

**Content Rendering:**
- Album art as the primary visual element
- Dense table view for song lists with sortable columns
- Artist pages with hero images
- MiniPlayer for compact mode
- Column Browser for hierarchical filtering (Genre → Artist → Album)

**Multiple Views:**
- Each sidebar item **preserves its scroll position and state** when you switch away and come back
- Song list, album grid, artist cards -- different presentations of the same library
- Column Browser adds a filtering overlay
- MiniPlayer vs. full window

**Keyboard-First:**
- Space: play/pause
- Cmd+F: search
- Arrow keys: navigate
- Return: play selected
- Standard column sorting via click

**HTW Takeaway:** The killer pattern is **per-section state preservation**. When a user switches from the Study tab to Stacks and back, Study should remember their scroll position, selected verse, and filter state. The Column Browser concept (hierarchical filtering overlay) could work for Book → Chapter → Verse navigation. Drag-and-drop from verse list to stack in sidebar is the most natural macOS interaction for stack building.

---

### Obsidian -- Knowledge Management

**What makes it great on macOS:** Extreme flexibility. The vault-as-folder model means files are yours. Plugin ecosystem transforms the app into whatever you need.

**Sidebar:**
- **Left sidebar**: File explorer (folder tree), Search, Bookmarks, Tags
- **Right sidebar**: Backlinks, Outline (TOC), Graph view
- Both sidebars are independently collapsible
- Sidebar panels are **draggable and reorderable** (tabs within the sidebar)
- Multiple panels can stack in the same sidebar position

**Modals vs. Inline:**
- **Command palette** (Cmd+P) is the universal action dispatcher -- not a modal, a quick-dismiss overlay
- Note creation: Cmd+N, immediately editing (no dialog)
- Link creation: `[[` triggers inline autocomplete -- no modal
- Settings is a full settings pane (appropriate for complexity level)
- Plugins use popovers and inline UI, not modals

**Content Rendering:**
- Markdown source editing with live preview
- Reading view strips editor chrome
- Custom CSS themes transform the entire visual experience
- Code blocks with syntax highlighting
- Callout blocks for visual emphasis
- Canvas view for spatial organization

**Multiple Views:**
- **Editing view** vs. **Reading view** (toggle per-note)
- **Graph view** (relationship visualization)
- **Canvas** (spatial arrangement)
- **Outline** (TOC-style)
- Multiple notes open in tabs or split panes

**Keyboard-First:**
- Cmd+P: command palette (everything accessible)
- Cmd+O: quick file open
- Cmd+Shift+F: vault-wide search
- Vim mode available via plugin
- Hotkeys fully customizable

**HTW Takeaway:** The **dual-sidebar** pattern (left for navigation, right for inspection) is powerful for HTW: left sidebar for study sets/stacks/navigation, right inspector for verse details/statistics/context. The command palette pattern (Cmd+P → type any action) is more discoverable than buried menus. Obsidian's tab-based multi-note editing could inspire tab-based multi-verse comparison.

---

## 3. Cross-Cutting Pattern Synthesis

### Sidebar Patterns (What Goes There, What Doesn't)

| Pattern | Examples | HTW Application |
|---------|----------|-----------------|
| Smart/system items at top | Things (Inbox, Today), Bear (All, Untagged), Notes (All Notes) | Dashboard, All Verses, Needs Review at top |
| User-created items below | Things (Areas/Projects), Bear (Tags), Music (Playlists) | Study Sets, then Custom Stacks within each |
| Collapsible sections | Things (Areas), Bear (Tag hierarchy), Reeder (Feed groups) | Study Sets as collapsible groups containing their stacks |
| Badges/counts | Reeder (unread), Music (song count) | Verse count per set, "due for review" count |
| Narrow width | Things, Bear, Reeder | Icon + label + optional badge. No metadata in sidebar. |
| Customizable | Music (Edit), Notes (folders) | Let users reorder study sets, pin favorite stacks |

**What does NOT go in the sidebar:** Search results, settings, detailed metadata, multi-step forms, statistics dashboards.

### Modal vs. Inline Decision Framework

| Use Inline When... | Use Modal/Sheet When... |
|--------------------|------------------------|
| Creating a new item (Things, Bear, Notes: Cmd+N) | Importing external content (shared stacks, QR codes) |
| Editing properties in-context (Things detail panel) | Destructive confirmations (delete study set) |
| Quick metadata changes (tags, dates) | Multi-step wizards (create study set with verse picking) |
| Toggling state (learned/unlearned) | Sharing (system share sheet) |
| Adding to a collection (drag-and-drop) | Settings (Cmd+, window) |

### Typography & Content Rendering Principles

1. **Invest in typography.** Bear and Day One prove that premium fonts and meticulous vertical rhythm immediately elevate perceived quality. For scripture, this is non-negotiable -- the text IS the product.
2. **Hierarchy through size and weight, not color.** Reference (book chapter:verse) in smaller/lighter weight. Verse text in larger/bolder. Metadata (mastery, study order) in smallest/lightest.
3. **Generous line spacing for readability.** Scripture is meant to be read slowly. Tight leading creates anxiety; generous leading invites contemplation.
4. **Inline formatting, not source/preview.** Unique Beginnings, word frequency highlighting, and sentence backgrounds should render live, not in a separate "study mode."

### Multi-View Patterns

| App | Same Content, Different Lens |
|-----|------------------------------|
| Things | Today / Upcoming / Anytime / Someday (temporal) |
| Day One | Timeline / Calendar / Map / Photos |
| Music | Songs / Albums / Artists / Genres |
| Obsidian | Edit / Read / Graph / Canvas |

**HTW Application:** Verses could be viewed through:
- **Study Order** (the competitive quizzer's primary view)
- **Book Order** (canonical, for browsing)
- **Mastery Level** (what needs work)
- **Practice History** (recently practiced, due for review)
- **Unique Beginning** (sorted/grouped by UB length -- quizzer training tool)

### Keyboard-First Patterns

| Pattern | Exemplar | HTW Equivalent |
|---------|----------|----------------|
| Type Travel (just start typing) | Things | Type book name to scope, type reference to jump |
| Command palette (Cmd+P/K) | Obsidian | Quick actions: jump to verse, start practice, switch set |
| J/K navigation | Reeder | Navigate between verses in study view |
| Space to advance | Reeder | Advance flashcard, reveal answer |
| Cmd+N to create | Everyone | New stack, new custom study set |
| Cmd+, for settings | macOS standard | Already implemented |
| Cmd+1/2/3 for columns | Bear | Toggle sidebar, list, detail visibility |
| Return to edit | Things | Select verse → Return to open in inspector |

---

## 4. Actionable Recommendations for HTW macOS

### Highest Impact (Do First)

1. **Right-side inspector panel** for verse detail -- not a modal, not navigation. Toggle with Cmd+I or toolbar button. Shows: full verse text with highlighting, mastery progress, practice history, adjacent verses (context), study order, Unique Beginning. Auto-updates when verse selection changes. Pattern: Bear's information panel, Xcode's inspector.

2. **Drag-and-drop verses to stacks** in the sidebar. This is the most natural macOS interaction for collection management. Music pioneered it; every Mac user expects it.

3. **Per-section state preservation.** When switching between Study Sets, Stacks, Dashboard in the sidebar, each should remember scroll position, selected item, and filter state. Music does this perfectly.

4. **J/K (or arrow key) verse navigation** with Space to expand/preview. Reeder's reading flow adapted for verse study. Up/Down arrows move between verses; Space opens the inspector or reveals flashcard answer.

### High Impact (Do Second)

5. **Type-to-filter in sidebar.** Not a search field -- just start typing to filter the current sidebar section. Things' Type Travel adapted for study sets and stacks.

6. **Double-click verse to open in focused view.** macOS convention for "open the thing." Single click selects (updates inspector); double-click opens focused/full study view.

7. **Context menus everywhere.** Right-click on a verse: Copy Reference, Copy Text, Add to Stack (submenu of stacks), Start Practice (flashcard/quiz from this verse), Mark Learned/Unlearned. Right-click on a stack: Share, Rename, Duplicate, Delete.

8. **Column visibility keyboard shortcuts.** Cmd+0 toggles sidebar, Cmd+Shift+I toggles inspector. Matches Xcode/Bear conventions.

### Medium Impact (Polish Phase)

9. **Typography investment.** Consider licensing a premium serif font for verse text (New York is free and excellent). Tune vertical rhythm: space between reference and text, between verses in list view, between sections. Bear's attention to this detail separates "good" from "great."

10. **Responsive column hiding.** When the window narrows, auto-collapse sidebar, then inspector. When it widens, auto-restore. Reeder does this beautifully.

11. **Multiple verse views** as sidebar options or toolbar segments: Study Order, Book Order, Mastery Level. Same verses, different organization. Day One and Music prove this pattern.

12. **Separate practice windows.** Already have `SessionWindowConfig` + `WindowGroup(for:)`. Make practice sessions true separate windows that can be positioned alongside the main library window. Think: reference window on one screen, flashcard session on another.

### What NOT to Do (Anti-Patterns from Anki)

- Do not open statistics in a separate window -- inline them in the inspector or dashboard
- Do not require configuration wizards -- sensible defaults with progressive disclosure
- Do not use modals for card creation or editing -- inline editing in the study view
- Do not use a flat list for everything -- hierarchical sidebar with clear visual grouping
- Do not ignore macOS conventions (menu bar, keyboard shortcuts, drag-and-drop)

---

## 5. Specific Technical Patterns

### NavigationSplitView + Inspector

```
NavigationSplitView {
    // Sidebar: study sets, stacks, smart lists
    SidebarView()
} content: {
    // Verse list for selected sidebar item
    VerseListView()
} detail: {
    // Selected verse detail OR inspector
    VerseDetailView()
}
// Plus: .inspector(isPresented:) for supplementary panel
```

The three-column NavigationSplitView maps naturally:
- **Column 1 (Sidebar):** Dashboard, Study Sets (collapsible, containing stacks), Smart Stacks
- **Column 2 (Content):** Verse list for the selected set/stack, with sort/filter options
- **Column 3 (Detail):** Selected verse in full display with highlighting

The `.inspector()` modifier (SwiftUI) can add a fourth panel for metadata/statistics without replacing the detail view.

### State Preservation

```swift
// Per-sidebar-item state
struct SidebarState {
    var scrollPosition: [SidebarItem: CGFloat]
    var selectedVerse: [SidebarItem: VerseReference?]
    var filterState: [SidebarItem: FilterConfig]
}
```

### Keyboard Responder Chain

```swift
.onKeyPress(.downArrow) { selectNextVerse(); return .handled }
.onKeyPress(.upArrow) { selectPreviousVerse(); return .handled }
.onKeyPress(.space) { toggleInspector(); return .handled }
.onKeyPress(.return) { openFocusedView(); return .handled }
```

---

## Sources

### Apple Documentation
- [NavigationSplitView](https://developer.apple.com/documentation/swiftui/navigationsplitview)
- [Designing for macOS HIG](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)
- [Sidebars HIG](https://developer.apple.com/design/human-interface-guidelines/sidebars)
- [Split Views HIG](https://developer.apple.com/design/human-interface-guidelines/split-views)
- [Panels HIG](https://developer.apple.com/design/human-interface-guidelines/panels)
- [Modality HIG](https://developer.apple.com/design/human-interface-guidelines/modality)

### App Research
- [Things 3 Keyboard Shortcuts](https://culturedcode.com/things/support/articles/2785159/)
- [Things 3 Features](https://culturedcode.com/things/features/)
- [Things 3 Headings in Projects](https://culturedcode.com/things/support/articles/2803577/)
- [Bear Typography Options](https://bear.app/faq/typography-options/)
- [Bear Sidebar FAQ](https://bear.app/faq/about-the-sidebar-in-bear/)
- [Bear Design Analysis (Rands in Repose)](https://randsinrepose.com/archives/bear-an-elegant-combination-of-design-whimsy-and-voice/)
- [Bear Design Analysis (TapSmart)](https://www.tapsmart.com/features/classics-bear/)
- [Craft Review (MacStories)](https://www.macstories.net/reviews/craft-review-a-powerful-native-notes-and-collaboration-app/)
- [Day One v3 for macOS](https://dayoneapp.com/blog/day-one-version-3-for-macos/)
- [Day One Features](https://dayoneapp.com/features/)
- [Day One Journal Views](https://dayoneapp.com/guides/day-one-for-mac/journal-views-in-day-one-for-macos/)
- [Reeder 5 Review (MacStories)](https://www.macstories.net/reviews/reeder-5-review-read-later-tagging-icloud-sync-and-design-refinements/)
- [Anki Alternatives Analysis](https://flashrecall.app/blog/anki-macbook)
- [Obsidian Product Teardown](https://medium.com/design-bootcamp/obsidian-app-in-depth-product-teardown-6d685930a367)
- [Apple Music Sidebar Customization](https://support.apple.com/guide/music/customize-the-music-window-mus0cec331d6/mac)
