---
title: iOS 26 Design Patterns Reference
platform: ios
version: ios26
tags:
  - swiftui
  - liquid-glass
  - navigation
  - design-patterns
date: 2026-02-15
---

# iOS 26 Design Patterns Reference

Quick reference for iOS 26-specific design patterns, APIs, and migration considerations. For detailed Liquid Glass implementation guidance, see [`/docs/hig/liquid-glass.md`](/docs/hig/liquid-glass.md).

## Overview

iOS 26 (released alongside iOS 18 beta) introduced significant visual and structural changes to the platform design language, centered around **Liquid Glass** as the unifying material system. This document covers iOS-specific patterns, SwiftUI APIs, and migration paths for apps targeting iOS 26+.

## What Changed from iOS 17/18

### Visual Language

- **Liquid Glass material**: Dynamic glass-like material with blur, color reflection, and interactive responsiveness
- **Floating tab bars**: Tab bars now float above content with glass effects (iPhone)
- **Adaptive sidebars**: iPad tab bars can adapt to sidebars in regular size class
- **Navigation bars**: Lighter, more transparent with glass effects
- **Sheets**: Partial-height sheets now inset by default with Liquid Glass backgrounds
- **Icon layering**: App icons support Liquid Glass layered effects (Icon Composer)

### Structural Changes

- **Search as destination**: Search promoted to first-class tab with `.search` role
- **Tab bar refinement**: Compact appearance, better grouping, adaptive layouts
- **Menu bar support**: iPad menu bar gestures and customization
- **Control Center widgets**: iOS controls can appear in Control Center and Lock Screen
- **Live Activities**: Cross-device sync via iCloud, new smart notifications

## Key SwiftUI APIs for iOS 26

### Tab View & Navigation

#### Sidebar Adaptable Tab Style

```swift
TabView {
    Tab("Home", systemImage: "house", value: .home) {
        HomeView()
    }
    Tab(role: .search) {
        SearchView()
    }
}
.tabViewStyle(.sidebarAdaptable)
```

**Platform behavior**:
- **iPhone**: Bottom tab bar
- **iPad**: Top tab bar that can adapt to sidebar in regular size class
- **iPad landscape**: Automatically shows sidebar in regular width
- **macOS/tvOS**: Always shows sidebar
- **visionOS**: Shows ornament + sidebar for secondary tabs in `TabSection`

**Important**: `.sidebarAdaptable` is the recommended default for most apps. Use `.tabBarOnly` only when sidebar would harm the experience.

#### Search Tab Role

```swift
Tab(role: .search) {
    SearchScreen()
}
```

Promotes search to a first-class destination. System provides appropriate iconography and positioning.

### Liquid Glass Effects

See [`/docs/hig/liquid-glass.md`](/docs/hig/liquid-glass.md) for comprehensive implementation guidance. Key APIs:

```swift
// Basic glass effect (capsule shape, regular variant)
Text("Hello").glassEffect()

// Custom shape and variant
Text("Hello").glassEffect(.regular.tint(.orange), in: .rect(cornerRadius: 16))

// Interactive glass (responds to touch/pointer)
Text("Hello").glassEffect(.regular.interactive())

// Button styles
Button("Done") { }.buttonStyle(.glassProminent)
Button("Cancel") { }.buttonStyle(.glass)

// Container for multiple glass effects (enables morphing)
GlassEffectContainer(spacing: 40) {
    HStack(spacing: 40) {
        Image(systemName: "pencil").glassEffect()
        Image(systemName: "eraser").glassEffect()
    }
}
```

**Glass variants**:
- `.regular`: Default, opaque glass with blur
- `.clear`: Transparent glass for media-rich backgrounds (use sparingly)

### Control Size & Sizing

```swift
// Control size now conforms to Comparable
SegmentedPicker()
    .controlSize(.small ... .large) // Clamps to range

// Button sizing (NEW in iOS 26)
Button("Submit") { }
    .buttonSizing(.fitted)    // Default for pickers/menus
    .buttonSizing(.flexible)  // Fills available width

Picker("Choose", selection: $choice) { }
    .buttonSizing(.flexible)  // Override default fitted behavior
```

### Sheets & Presentations

```swift
// Partial-height sheets (iOS 26 default: inset with glass background)
.sheet(isPresented: $showSheet) {
    ContentView()
}

// Navigation zoom transitions (avoid with sheets to prevent full-screen override)
.sheet(isPresented: $showSheet) {
    ContentView()
        .navigationTransition(.zoom(...))
        .presentationSizing(.page)
        .presentationCompactAdaptation(.fullScreen)
}
```

### Navigation Split View Enhancements

```swift
NavigationSplitView {
    SidebarView()
} detail: {
    DetailView()
}

// iPad-specific: inline titles in regular size class
.navigationBarTitleDisplayMode(.inline)

// Hide chevrons in content column (iPad regular size class default)
.navigationLinkIndicatorVisibility(.hidden)

// Content extends under sidebar (NEW in iOS 26)
// View trailing sidebar safe area is inset by sidebar width
// Content can display outside safe area, underneath sidebar
```

### Text & Writing Direction

```swift
// iOS 26 default: per-paragraph base writing direction
Text("Mixed content")

// Force layout-based direction
Text("Always LTR/RTL")
    .writingDirection(strategy: .layoutBased)

// Use AttributedString for per-paragraph control
AttributedString("Paragraph", attributes: .init([
    .writingDirection: .rightToLeft
]))
```

### Widgets & Controls

```swift
// Control widgets (Control Center, Lock Screen)
struct PlaybackControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        ControlWidgetButton(action: PlayIntent()) {
            Label("Play", systemImage: "play.fill")
        }
        .controlWidgetStatus(.playing)
    }
}

// Cross-platform controls (iOS controls work on watchOS)
// Widgets support visionOS depth effects
```

## Migration Considerations

### Apps Targeting iOS 26 SDK

When you rebuild against iOS 26 SDK, the following changes take effect automatically:

#### SwiftUI Behavior Changes

1. **NavigationLink produces single view** (not list of views in view lists)
   - **Impact**: `ContainerValues` no longer propagate out of link labels
   - **Fix**: Move `.containerValue()` outside the `NavigationLink`

2. **List vertical insets respected** for rows near minimum height
   - **Impact**: Rows may appear taller than before
   - **Fix**: Use `.listRowInsets(_:_:)` to adjust

3. **Sidebar search field fixed to toolbar** (macOS)
   - **Impact**: Search no longer scrolls with list
   - **Fix**: Intended behavior, no action needed

4. **Inspector requires NavigationSplitView** (iOS/iPadOS)
   - **Impact**: Inspector won't present without navigation hierarchy
   - **Fix**: Wrap content in `NavigationStack` or `NavigationSplitView`

5. **Text concatenation with `+` deprecated**
   - **Impact**: Hard to create correct localized strings
   - **Fix**: Use `Text` interpolation instead

6. **Picker/Menu/Button default to fitted sizing**
   - **Impact**: Controls no longer fill width by default
   - **Fix**: Apply `.buttonSizing(.flexible)` where needed

7. **TLS minimum version 1.2** (URLSession, Network framework)
   - **Impact**: TLS 1.0/1.1 connections fail
   - **Fix**: Update servers or use `URLSessionConfiguration.tlsMinimumSupportedProtocolVersion`

#### CoreData Concurrency Annotations (Swift 6 compatibility)

- `NSManagedObject`: `NS_SWIFT_NONISOLATED NS_SWIFT_NONSENDABLE`
- `NSManagedObjectContext`: `NS_SWIFT_NONISOLATED NS_SWIFT_SENDABLE`
- `perform` family: requires `NS_SWIFT_SENDABLE` closures
- **Impact**: New warnings for concurrency violations
- **Fix**: Isolate `NSManagedObject` to context's scope, use `performBlock` for cross-thread access

#### Deprecated/Removed APIs

- **UIScreen.mainScreen**: Now deprecated (was `API_TO_BE_DEPRECATED`)
- **CoreData iCloud options**: Removed (deprecated 10+ years)
  - `NSPersistentStoreUbiquitousContentNameKey`, `NSPersistentStoreUbiquitousContentURLKey`, etc.
  - **Fix**: Use `NSPersistentCloudKitContainer` (iOS 13+) or SwiftData (iOS 17+)
- **Push to Talk legacy entitlement**: No longer supported
  - **Fix**: Migrate to Push to Talk framework (iOS 16+)

### Design Migration Checklist

From [`/docs/hig/liquid-glass.md`](/docs/hig/liquid-glass.md):

1. Build with latest Xcode, inspect baseline before code changes
2. Let system bars/controls update automatically (they adopt Liquid Glass)
3. Remove legacy bar chrome overrides (extra backgrounds, borders, overlays)
4. Re-group toolbar items by intent and usage frequency
5. Move secondary actions into menus
6. Re-test in Light/Dark and accessibility modes after each step
7. Adopt `.tabViewStyle(.sidebarAdaptable)` for tab-based apps
8. Promote search to tab with `Tab(role: .search)` where appropriate

### Common Migration Smells

Indicators of non-compliance (from Liquid Glass doc):

- Custom tab/nav/toolbar backgrounds for "forced contrast"
- Borders behind every bar button
- Multiple competing focal points in a single bar
- Search not treated as first-class destination
- Toolbar groups separated only by decoration (not layout/spacing)
- Split views with mismatched edge-effect heights

## Known Issues & Workarounds

### Tab Bar Accessibility (sidebarAdaptable)

**Issue**: Tab bar items may not appear in accessibility tree when using `.tabViewStyle(.sidebarAdaptable)` on iPad in sidebar mode.

**Workaround**: No official workaround. File feedback if accessibility tree inspection is critical for design automation.

### Search Bar Tap Responsiveness (UIToolbar)

**Issue**: Search bar in `UIToolbar` sometimes unresponsive to taps, missing magnifying glass/dictation button/placeholder.

**Workaround**: Quit and relaunch app.

### Search Bar Instance Stability (UISearchController)

**Issue**: `searchController.searchBar.searchTextField` may return different instances when called at different times (iPhone only).

**Workaround**: Set `UINavigationItem.searchBarPlacementAllowsToolbarIntegration = false` or use `UISearchBar`/`UISearchController` API instead of `UISearchTextField`.

### Sheet Backgrounds (fullScreenCover)

**Issue**: `.fullScreenCover` backgrounds transparent when should be opaque (iOS/iPadOS).

**Workaround**: Use `.presentationBackground(.ultraThinMaterial)` or similar to force background.

### Inspector Column Width (iOS/iPadOS)

**Issue**: Inspector does not respect width applied with `.inspectorColumnWidth()`.

**Workaround**: None. Track issue in release notes.

### Toolbar Foreground Style (watchOS)

**Issue**: `.toolbarForegroundStyle()` no longer tints toolbar button labels on watchOS.

**Workaround**: Tint button labels directly: `Text("foo").foregroundStyle(...)`.

### NSString UTF-16 Length

**Issue**: `lengthOfBytes(using: .utf16)` may produce incorrect results for Swift Strings bridged to NSString.

**Workaround**: Avoid this API on bridged Swift Strings or verify results.

## Best Practices for iOS 26+

### Navigation & Structure

1. **Use `.sidebarAdaptable` by default** for tab-based apps
2. **Promote search to tab** using `Tab(role: .search)` for content-heavy apps
3. **Leverage adaptive layouts** that work across iPhone, iPad, and Mac
4. **Minimize custom chrome** — let system components adopt Liquid Glass automatically

### Liquid Glass Usage

1. **Apply to navigation/control layers** that float above content, not core content surfaces
2. **Default to `.regular` variant** — use `.clear` only for media-rich overlays with dimming
3. **Don't mix Regular and Clear** in the same control cluster
4. **Use `GlassEffectContainer`** when multiple glass effects appear together (enables morphing)
5. **Limit glass effects onscreen** to avoid performance degradation
6. **Add `.interactive()`** to custom controls for responsive touch/pointer feedback

### Performance

1. **Limit `GlassEffectContainer` instances** — too many containers degrade performance
2. **Minimize glass effects outside containers** — renders less efficiently
3. **Test with Instruments** for UI hangs/hitches when using glass extensively
4. **Prewarm assets** for content-heavy views to reduce first-frame latency

### Accessibility

1. **Test with Reduced Transparency** — glass effects gracefully degrade
2. **Test with Increased Contrast** — ensure controls remain prominent
3. **Test with Reduced Motion** — glass transitions should not disorient
4. **Verify VoiceOver** — tab bars, glass buttons, and controls must be accessible
5. **Use semantic colors** that adapt to accessibility modes

### Testing & Validation

1. **Test on iPhone 17 Pro Max** simulator (current flagship)
2. **Test iPad in both orientations** — verify sidebar adaptation
3. **Test Light/Dark mode** — glass effects must work in both
4. **Test landscape mode** — safe area/search bar alignment known issues
5. **Verify external display** — iPad multitasking window behavior

## Platform-Specific Notes

### iPhone

- Tab bar always bottom, floats above content
- Search tab role recommended for content apps
- Control Center widgets supported
- Live Activities on Lock Screen and Dynamic Island

### iPad

- Tab bar adapts: top bar (portrait compact) → sidebar (landscape regular)
- Menu bar gestures in regular size class
- Inspector columns require `NavigationSplitView`
- Inline navigation titles default in regular size class
- Windowed multitasking mode (new in iOS 26)

### Mac Catalyst

- Sidebar always shown for `.sidebarAdaptable`
- Menu bar integration automatic
- Search field fixed to toolbar (no longer scrolls)
- Foundation Models framework not supported (as of iOS 26 beta)

### Cross-Platform (iOS Controls on Other Platforms)

- iOS controls work on watchOS (shared via watchOS 26 ARM64)
- Widgets support visionOS depth effects
- Live Activities sync to iPad via iCloud (iOS 26)
- CarPlay supports Live Activities and widgets

## Resources

### Documentation

- **Liquid Glass Implementation**: `/docs/hig/liquid-glass.md` (this repo)
- **Liquid Glass Overview**: [developer.apple.com/documentation/technologyoverviews/liquid-glass](https://developer.apple.com/documentation/technologyoverviews/liquid-glass)
- **Adopting Liquid Glass**: [developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)
- **Applying Liquid Glass to Custom Views**: [developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views](https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views)
- **TabViewStyle.sidebarAdaptable**: [developer.apple.com/documentation/swiftui/tabviewstyle/sidebaradaptable](https://developer.apple.com/documentation/swiftui/tabviewstyle/sidebaradaptable)
- **iOS & iPadOS 26 Release Notes**: [developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-26-release-notes](https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-26-release-notes)

### WWDC Sessions

- **WWDC25-219**: Meet Liquid Glass
- **WWDC25-256**: What's new in SwiftUI
- **WWDC25-323**: Design with the Liquid Glass design system
- **WWDC25-356**: Get to know the new design system
- **WWDC25-284**: Update your UIKit app (design system changes)

### Sample Code

- **Landmarks: Building an app with Liquid Glass**: [developer.apple.com/documentation/swiftui/landmarks-building-an-app-with-liquid-glass](https://developer.apple.com/documentation/swiftui/landmarks-building-an-app-with-liquid-glass)
- **Landmarks: Refining toolbars**: [developer.apple.com/documentation/swiftui/landmarks-refining-the-system-provided-glass-effect-in-toolbars](https://developer.apple.com/documentation/swiftui/landmarks-refining-the-system-provided-glass-effect-in-toolbars)

## Version History

- **2026-02-15**: Initial version (iOS 26 beta cycle)
- Corresponds to iOS 26 SDK / Xcode 26
- Note: iOS 26 is referenced as iOS 18 beta in official Apple documentation (WWDC 2024/2025 sessions)
