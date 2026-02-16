# iOS Human Interface Guidelines — Essentials

> Distilled reference for SwiftUI developers building modern iOS apps (iOS 26+)
>
> Last updated: 2026-02-15

## Core Design Principles

### Visual Hierarchy
- **Liquid Glass controls float above content** — Tab bars, toolbars, navigation bars, and sidebars use the Liquid Glass material to establish a clear distinction between functional elements and content
- **Content extends to screen edges** — Backgrounds and full-screen artwork extend to display edges; controls appear on top rather than alongside
- **Align components with each other** — Alignment communicates organization and makes scanning easier
- **Place important items top/leading** — People scan top-to-bottom, leading-to-trailing (account for RTL languages)

### Adaptability
- **Design for all orientations** — Support both portrait and landscape when possible
- **Handle Dynamic Type changes** — Text size can range from standard to accessibility sizes
- **Test at all window sizes** — iPadOS supports arbitrary window resizing
- **Respect safe areas** — Avoid Dynamic Island, camera housing, and other system features

### Consistency
- **Use system components** — Navigation stacks, tab bars, sheets follow familiar patterns
- **Follow platform conventions** — Don't reinvent standard interactions
- **Maintain visual continuity** — Use color, materials, and spacing consistently

---

## Layout & Spacing

### Safe Areas & Guides
- **Safe areas** — Regions not covered by system UI (status bar, tab bar, Dynamic Island)
- **Layout guides** — System-defined rectangles for positioning content with standard margins
- **Background extension views** — Fill areas behind sidebars/inspectors when content doesn't span full width

**Critical:** Always respect safe areas. Use SwiftUI's `SafeAreaRegions` or UIKit's safe area layout guides.

### Standard Margins
- **System-defined margins** — Let SwiftUI/Auto Layout handle standard spacing
- **Avoid full-width buttons** — Respect system margins, don't extend buttons edge-to-edge
- **Tab bar/toolbar insets** — Automatically handled by system when using standard components

### iPhone Screen Adaptations
- **Status bar visibility** — Keep visible unless providing immersive experience (games, media)
- **Corner radius** — Interface should harmonize with hardware curvature
- **Dynamic Island** — Avoid placing critical content in top center region

### iPadOS Window Sizing
- **Minimum window size** — Apps can be resized down to system-defined minimum
- **Common sizes** — Test at halves, thirds, and quadrants of screen
- **Defer compact layouts** — Switch to compact view only when full layout no longer fits
- **Convertible tab bars** — Use `sidebarAdaptable` style to switch between tab bar and sidebar

**SwiftUI:** `.tabViewStyle(.sidebarAdaptable)` — Starts as tab bar or sidebar, people can switch

---

## Typography

### System Fonts
- **SF Pro** — Sans serif system font (iOS, iPadOS)
- **SF Compact** — Condensed variant (watchOS)
- **New York** — Serif font (available for editorial content)

### Text Styles (Dynamic Type)

| Style | Use Case | Emphasized Weight |
|-------|----------|-------------------|
| **Large Title** | Page titles, hero text | Bold |
| **Title 1** | Primary section headings | Bold |
| **Title 2** | Secondary section headings | Bold |
| **Title 3** | Tertiary headings | Semibold |
| **Headline** | Item titles in lists | Semibold |
| **Body** | Default text, multiple lines | Semibold |
| **Callout** | Secondary descriptive text | Semibold |
| **Subheadline** | List row detail text | Semibold |
| **Footnote** | Supplementary text | Semibold |
| **Caption 1** | Image captions | Medium |
| **Caption 2** | Smallest text | Medium |

**SwiftUI:** Use `.font(.title)`, `.font(.body)`, etc.

### Dynamic Type Sizes
**Standard:** xSmall, Small, Medium, Large (default), xLarge, xxLarge, xxxLarge

**Accessibility:** AX1, AX2, AX3, AX4, AX5

**Best Practices:**
- Use built-in text styles — automatic Dynamic Type support
- Test at largest accessibility size (AX5)
- Keep truncation minimal — use `lineLimit(nil)` for scrollable content
- Adjust layout at large sizes — consider stacked instead of inline layouts
- Increase icon size with font size — SF Symbols scale automatically

**Avoid:**
- Light font weights (Ultralight, Thin, Light) — hard to read, especially at small sizes
- Too many typefaces — causes visual inconsistency
- Fixed font sizes — breaks accessibility

---

## Color

### System Colors (Semantic)
Use semantic colors for automatic Dark Mode and vibrancy support.

**Labels (Text):**
- `.label` — Primary text (highest contrast)
- `.secondaryLabel` — Descriptive text, secondary content
- `.tertiaryLabel` — Placeholder text, disabled content
- `.quaternaryLabel` — Lowest contrast, watermarks

**Fills (Backgrounds):**
- `.fill` — Thin button/control backgrounds
- `.secondaryFill` — Medium opacity fills
- `.tertiaryFill` — Subtle fills

**System Background Colors:**
- `.systemBackground` — Primary background (overall view)
- `.secondarySystemBackground` — Grouped content/elements
- `.tertiarySystemBackground` — Content within secondary elements

**Grouped Backgrounds (for grouped table views):**
- `.systemGroupedBackground`
- `.secondarySystemGroupedBackground`
- `.tertiarySystemGroupedBackground`

**Separators:**
- `.separator` — Standard divider lines

**SwiftUI:** `.foregroundStyle(.secondary)` applies semantic meaning

### Liquid Glass Color
Liquid Glass (iOS 26+) has **no inherent color by default** — takes color from content behind it.

**When to add color:**
- Primary actions (Done button uses accent color background)
- Status indicators
- Emphasis for specific controls

**Guidelines:**
- Apply color sparingly — reserve for truly important elements
- Prefer monochromatic tab bars/toolbars if content is colorful
- Ensure sufficient contrast between content and controls
- Avoid similar colors in labels and content layer

### Accent Colors
- **System accent** — User's chosen accent color (Settings > General > Accent Color)
- **App accent** — Custom accent color for your app (specify in asset catalog)
- Primary buttons automatically use accent color

### Dark Mode
- **Provide both light and dark variants** for custom colors
- **Test in both modes** — colors must maintain contrast and legibility
- System colors automatically adapt

**Important:** Even if app doesn't support Dark Mode explicitly, provide both variants to support Liquid Glass adaptivity.

---

## Materials

### Liquid Glass (iOS 26+)
**New unified material** for controls and navigation (tab bars, toolbars, sidebars, sheets).

**Characteristics:**
- Floats above content layer
- Allows content to scroll and peek through
- Creates clear functional hierarchy
- Blurs and adjusts luminosity for legibility

**Two variants:**
- **Regular** — Blurs background, adjusts luminosity, maintains legibility (most system components)
- **Clear** — Highly translucent, prioritizes background visibility (media controls over photos/videos)

**Clear variant guidance:**
- Use over visually rich backgrounds (photos, videos)
- Add 35% dark dimming layer if background is bright
- Skip dimming if background is dark or using AVKit media controls

**Don't:**
- Use Liquid Glass in content layer — only for controls/navigation
- Overuse in custom controls — limit to most important elements

### Standard Materials
For **content layer** use (not Liquid Glass):
- `.ultraThin` — Most translucent
- `.thin` — Subtle translucency
- `.regular` — Default (balanced)
- `.thick` — Most opaque

**Use with vibrancy:** System provides vibrant label/fill colors that work on all materials.

---

## Navigation

### NavigationStack
Primary navigation for hierarchical content.

**SwiftUI:**
```swift
NavigationStack {
    List {
        NavigationLink("Detail") {
            DetailView()
        }
    }
    .navigationTitle("Items")
}
```

**Best Practices:**
- Use `.navigationTitle()` for titles
- Prefer inline title style for scrolling content
- Use `.navigationBarTitleDisplayMode(.inline)` for consistency

### Tab Bars
Top-level navigation (2-5 tabs recommended).

**Characteristics (iOS 26):**
- Float above content at bottom of screen
- Rest on Liquid Glass background
- Content peeks through from below
- Can include search item at trailing end

**Guidelines:**
- Use navigation, not actions — use toolbar for actions
- Keep tab bar visible — don't hide except for modals
- Limit tabs to avoid "More" overflow
- Include text labels below icons
- Use filled SF Symbols or custom filled icons
- Badge only for critical information (red dot with number)

**SwiftUI:**
```swift
TabView {
    HomeView()
        .tabItem { Label("Home", systemImage: "house.fill") }

    SearchView()
        .tabItem { Label("Search", systemImage: "magnifyingglass") }
}
```

**iPad convertible tab bar:**
```swift
.tabViewStyle(.sidebarAdaptable)
```

### Sheets
Scoped, context-related tasks.

**Types:**
- **Modal sheet** — Blocks parent interaction until dismissed
- **Nonmodal sheet** (iOS/iPadOS) — Affects parent content without dismissing

**Detents (iPhone):**
- **Medium** — ~50% height, allows progressive disclosure
- **Large** — Full height

**SwiftUI:**
```swift
.sheet(isPresented: $showSheet) {
    SheetContent()
        .presentationDetents([.medium, .large])
}
```

**Best Practices:**
- Include grabber for resizable sheets — `.presentationDragIndicator(.visible)`
- Support swipe to dismiss
- Done button: top-right (LTR), Cancel: top-left
- For multi-step flows, Cancel stays top-left, Done replaces Cancel at end
- Confirm before dismissing if unsaved changes

### Alerts
Critical information requiring immediate attention.

**Content:**
- **Title:** Clear, succinct situation description (sentence-style capitalization if complete sentence)
- **Message:** Optional, only if adds value (keep short)
- **Buttons:** 1-3 max, clear verb-based titles

**Button placement:**
- **Primary button:** Trailing side or top
- **Cancel button:** Leading side or bottom
- **Destructive button:** Use destructive style, include Cancel option

**Guidelines:**
- Use sparingly — don't interrupt for informational-only content
- Avoid at app launch
- Don't use for undoable actions (e.g., deleting email)
- Avoid "OK" unless purely informational — prefer specific verbs ("Delete", "Erase")

**SwiftUI:**
```swift
.alert("Delete Item?", isPresented: $showAlert) {
    Button("Delete", role: .destructive) { deleteItem() }
    Button("Cancel", role: .cancel) { }
}
```

---

## Controls & Interactions

### Buttons
Instant actions.

**Styles (iOS):**
- **Prominent** — Filled background with accent color (primary actions)
- **Default** — Borderless, uses accent color
- **Borderless** — Text only

**Roles:**
- `.primary` — Most likely choice, responds to Return key
- `.destructive` — Data loss action (uses red)
- `.cancel` — Cancels current action

**Best Practices:**
- **44×44 pt minimum hit target** — Essential for touch
- Use prominent style for 1-2 primary actions per view
- Include press state for custom buttons
- Match button size within option sets (use style for hierarchy, not size)
- Prefer filled SF Symbols for icon buttons

**SwiftUI:**
```swift
Button("Submit", role: .primary) { submit() }
    .buttonStyle(.borderedProminent)
```

**Activity indicator in button (iOS 26+):**
```swift
Button("Checkout") { /* action */ }
    .showsActivityIndicator($isProcessing)
```

### Toggles (Switches)
Binary on/off state.

**iOS appearance:**
- Round switch with green (on) or gray (off) background
- Animates between states

**Guidelines:**
- Place label before toggle (leading side)
- Don't require additional action to apply change — immediate effect
- Use for single binary option

**SwiftUI:**
```swift
Toggle("Enable Notifications", isOn: $enabled)
```

### Sliders
Continuous value selection (min to max).

**iOS 26 note:** Slider thumb uses Liquid Glass appearance when activated.

**Guidelines:**
- Provide visual context (icons at min/max ends)
- Use for ranges, not discrete values
- Consider stepper for precise values

### SF Symbols
6,900+ scalable symbols integrated with San Francisco font.

**Rendering modes:**
- **Monochrome** — Single color
- **Hierarchical** — Single color with opacity variations per layer
- **Palette** — Multiple colors per layer
- **Multicolor** — Intrinsic colors (e.g., `leaf` is green)

**Scales:**
- Small, Medium (default), Large
- Automatically match adjacent text weight

**Animations (iOS 26+):**
- Appear/Disappear, Bounce, Scale, Pulse
- Variable Color (progress indication)
- Replace, Magic Replace
- Wiggle, Breathe, Rotate
- **Draw On/Off** (new in iOS 26) — Path-based drawing

**SwiftUI:**
```swift
Image(systemName: "heart.fill")
    .symbolRenderingMode(.hierarchical)
    .imageScale(.large)
```

---

## Accessibility

### Dynamic Type
Users can adjust text size from Settings > Accessibility > Display & Text Size.

**Requirements:**
- Support all Dynamic Type sizes (standard + accessibility)
- Increase meaningful icons with text size
- Minimize truncation at large sizes
- Adjust layout for horizontal constraints (consider stacked layouts)
- Maintain hierarchy at all sizes

**Testing:**
- Enable Larger Text in Accessibility settings
- Test at AX5 (largest size)

### VoiceOver
Screen reader for vision accessibility.

**Requirements:**
- Provide accessibility labels for all controls
- Use semantic SwiftUI components (automatic labels)
- Test with VoiceOver enabled
- Don't rely solely on color to convey information

### Color & Contrast
**Minimum contrast ratios:**
- 4.5:1 for normal text
- 3:1 for large text (18pt+)
- 3:1 for UI components

**Guidelines:**
- Support Increase Contrast setting
- Provide light and dark mode variants
- Avoid color-only information (use labels, icons, patterns too)
- Test with color blindness simulators

---

## Spacing & Sizing Guidelines

### Minimum Touch Targets
- **44×44 pt** — Minimum for all tappable elements
- Larger if possible for improved usability

### Common Spacing Values
- **4 pt** — Minimal spacing
- **8 pt** — Tight spacing
- **12 pt** — Standard spacing
- **16 pt** — Standard padding
- **20 pt** — Comfortable spacing
- **32 pt** — Section spacing

**SwiftUI:** Use `.padding()` for standard 16 pt, `.padding(.small)` for 8 pt, etc.

### Corner Radius
- **8 pt** — Standard for cards, buttons
- **10 pt** — Larger elements
- **Continuous** — Use `.clipShape(RoundedRectangle(cornerRadius: 8, style: .continuous))` for Apple-style rounded corners

---

## iOS 26 Specific Features

### Liquid Glass
- New material for controls/navigation
- Replaces opaque toolbars/tab bars
- Content scrolls beneath, "peeking through"
- Regular vs. Clear variants

### Sidebar-Adaptable Tab Bars
- Tab bar can convert to sidebar (and back)
- People choose preferred style
- Automatically adapts to window width
- **SwiftUI:** `.tabViewStyle(.sidebarAdaptable)`

### Enhanced Sheets
- Modal and nonmodal modes (iOS/iPadOS)
- Detents for progressive disclosure (medium/large)
- Grabbers for discoverability

### Button Activity Indicators
- Show progress within button
- Optional alternative label during activity
- Hides button image while showing indicator

---

## Common Patterns & Do/Don'ts

### Navigation
**Do:**
- Use NavigationStack for hierarchical content
- Keep navigation visible (except modals)
- Use standard back button behavior
- Maintain scroll position when navigating back

**Don't:**
- Hide tab bar during normal navigation
- Use more than 5 tabs
- Create custom back buttons (use standard)
- Nest tab bars

### Modality
**Do:**
- Use modals for critical information or scoped tasks
- Provide clear dismiss mechanism
- Confirm before dismissing if data loss possible
- Keep modal tasks simple and short

**Don't:**
- Show multiple modals simultaneously
- Use modals for primary navigation
- Require modal for common actions
- Create modal-within-modal experiences

### Color Usage
**Do:**
- Use system semantic colors
- Provide dark mode variants
- Test in various lighting conditions
- Apply accent color to 1-2 primary actions

**Don't:**
- Hard-code color values
- Rely solely on color to convey information
- Use similar colors for different meanings
- Over-apply accent color (dilutes emphasis)

### Typography
**Do:**
- Use system text styles
- Support Dynamic Type
- Test at largest accessibility size
- Use SF Symbols for scalable icons

**Don't:**
- Use fixed font sizes
- Use light font weights below 17pt
- Mix too many typefaces
- Truncate at large text sizes

---

## Quick Reference Tables

### Text Style Hierarchy
```
Large Title → Title 1 → Title 2 → Title 3 → Headline
                                               ↓
                                           Body (default)
                                               ↓
                                           Callout
                                               ↓
                                         Subheadline
                                               ↓
                                           Footnote
                                               ↓
                                         Caption 1/2
```

### Material Hierarchy
```
Liquid Glass (controls/navigation)
    ↓
Glass (visionOS windows) / Standard materials (iOS content)
    ↓
Content Layer
```

### Background Color Hierarchy
```
systemBackground (primary)
    ↓
secondarySystemBackground (groups)
    ↓
tertiarySystemBackground (nested groups)
```

---

## Key SwiftUI Modifiers

### Navigation
- `.navigationTitle("Title")` — Set navigation bar title
- `.navigationBarTitleDisplayMode(.inline)` — Inline vs. large title
- `.navigationDestination()` — Define navigation destinations

### Presentation
- `.sheet(isPresented:content:)` — Present modal sheet
- `.presentationDetents([.medium, .large])` — Sheet heights
- `.presentationDragIndicator(.visible)` — Show grabber

### Layout
- `.padding()` — Standard 16pt padding
- `.frame(maxWidth: .infinity)` — Fill available width
- `.safeAreaInset()` — Add custom insets for safe areas

### Typography
- `.font(.title)` — Apply text style
- `.dynamicTypeSize(.large ... .xxxLarge)` — Limit Dynamic Type range

### Color
- `.foregroundStyle(.secondary)` — Semantic color
- `.tint(.blue)` — Accent color override

### Accessibility
- `.accessibilityLabel("Label")` — VoiceOver description
- `.accessibilityHint("Hint")` — Additional context
- `.accessibilityValue("Value")` — Current value for controls

---

## Resources

### Apple Documentation
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [SF Symbols App](https://developer.apple.com/sf-symbols/)
- [Apple Design Resources](https://developer.apple.com/design/resources/) — Figma/Sketch kits

### Developer Guidance
- [SwiftUI Documentation](https://developer.apple.com/documentation/swiftui)
- [UIKit Documentation](https://developer.apple.com/documentation/uikit)
- [Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass)

### WWDC Sessions (2025)
- **Meet Liquid Glass** (WWDC 2025/219)
- **Get to know the new design system** (WWDC 2025/356)
- **What's new in iOS** (WWDC 2025 iOS Guide)

---

**Note:** This reference focuses on iOS 26 specifics. For earlier iOS versions, some features (like Liquid Glass and sidebar-adaptable tab bars) may not be available. Always check API availability annotations.
