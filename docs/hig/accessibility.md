# Accessibility Guidelines Reference

Comprehensive accessibility guidelines for SwiftUI app design and evaluation. Use this checklist when reviewing designs or implementing UI to ensure accessible, inclusive experiences.

---

## Core Principles

An accessible interface is:
- **Intuitive**: Familiar, consistent interactions that are straightforward
- **Perceivable**: Information accessible through multiple senses (sight, hearing, touch)
- **Adaptable**: Supports system accessibility features and personalization

---

## Vision Accessibility

### Dynamic Type Support

**Requirements:**
- Support text scaling to at least 200% (140% on watchOS)
- Use system-defined text styles or follow recommended defaults
- Test all content sizes: xSmall through xxxLarge, plus accessibility sizes

**SwiftUI Implementation:**
```swift
// ✅ Correct: Uses Dynamic Type automatically
Text("Welcome")
    .font(.title)

// ✅ Correct: Custom font with Dynamic Type
Text("Custom")
    .font(.custom("MyFont", size: 17, relativeTo: .body))

// ❌ Avoid: Fixed font sizes
Text("Fixed")
    .font(.system(size: 17))
```

**Common Violations:**
- Hardcoded font sizes that don't scale
- Truncated text at larger sizes
- Fixed container heights that clip text
- Images/icons that don't scale with text

**Testing:**
```swift
// Test with environment override
@Environment(\.dynamicTypeSize) var dynamicTypeSize

// Preview with different sizes
#Preview {
    MyView()
        .environment(\.dynamicTypeSize, .accessibility3)
}
```

### Color and Contrast

**WCAG 2.1 AA Requirements:**
- Normal text (< 18pt): 4.5:1 minimum contrast
- Large text (≥ 18pt or ≥ 14pt bold): 3:1 minimum contrast
- AAA (enhanced): 7:1 for normal text, 4.5:1 for large text
- UI components and graphics: 3:1 minimum

**SwiftUI Implementation:**
```swift
// ✅ Use semantic colors that adapt
Text("Content")
    .foregroundStyle(.primary)
    .background(.background)

// ✅ Support Increase Contrast
@Environment(\.colorSchemeContrast) var contrast
var textColor: Color {
    contrast == .increased ? .black : .primary
}

// ❌ Avoid: Low contrast custom colors
Text("Hard to read")
    .foregroundColor(.gray)
    .background(.white)  // May fail 4.5:1
```

**Common Violations:**
- Gray text on light backgrounds
- Colored text without sufficient contrast
- State communicated only through color (missing icons/shapes)
- Missing high-contrast variants

**Testing:**
- Use Accessibility Inspector contrast audit
- Test with Increase Contrast enabled
- Verify both Light and Dark Mode
- Use online contrast calculators (WebAIM, etc.)

### Color Independence

**Requirements:**
- Never rely solely on color to convey information
- Use additional visual indicators: icons, shapes, patterns, labels
- Allow customization of color schemes where possible

**SwiftUI Implementation:**
```swift
// ✅ Color + icon for state
HStack {
    Image(systemName: isError ? "exclamationmark.triangle" : "checkmark.circle")
    Text(isError ? "Error" : "Success")
        .foregroundStyle(isError ? .red : .green)
}

// ❌ Color only
Text("Status")
    .foregroundColor(isError ? .red : .green)
```

**Common Violations:**
- Charts without labels or patterns
- Status indicators using only color
- Error/success states without icons
- Color-coded categories without text labels

### Dark Mode and Appearance

**Requirements:**
- Support both Light and Dark Mode
- Use semantic colors that adapt automatically
- Test all color combinations in both modes

**SwiftUI Implementation:**
```swift
// ✅ Adaptive colors
Color.primary           // Black in light, white in dark
Color.secondary         // Gray adapts to mode
Color(.systemBackground)  // Background adapts

// ✅ Custom adaptive colors
Color("AccentColor")  // Define in Asset Catalog with variants

// Environment detection (when needed)
@Environment(\.colorScheme) var colorScheme
```

---

## VoiceOver Support

### Accessibility Labels

**Requirements:**
- All interactive elements need meaningful labels
- Labels describe what the element IS, not what it does
- Keep labels concise (1-3 words typical)
- Avoid redundant words like "button" or "image"

**SwiftUI Implementation:**
```swift
// ✅ Explicit label
Button("", systemImage: "trash") { }
    .accessibilityLabel("Delete")

// ✅ Image with label
Image("logo")
    .accessibilityLabel("Company logo")

// ✅ Automatic from Text
Button("Submit") { }  // Label is "Submit"

// ❌ Unlabeled icon
Button("", systemImage: "plus") { }  // VoiceOver: "plus button"
```

### Accessibility Values

**Requirements:**
- Dynamic content needs current value description
- Use for sliders, progress indicators, toggles
- Update values when state changes

**SwiftUI Implementation:**
```swift
// ✅ Slider with value
Slider(value: $volume, in: 0...100)
    .accessibilityLabel("Volume")
    .accessibilityValue("\(Int(volume)) percent")

// ✅ Custom control
ProgressView(value: progress, total: 1.0)
    .accessibilityValue("\(Int(progress * 100)) percent complete")

// Toggle automatically provides value (on/off)
Toggle("Notifications", isOn: $enabled)
```

### Accessibility Hints

**Requirements:**
- Describe what happens AFTER activation (optional, use sparingly)
- Use when action result isn't obvious from label
- Keep very brief

**SwiftUI Implementation:**
```swift
// ✅ Helpful hint
Button("Share") { }
    .accessibilityHint("Opens share sheet")

// ✅ Non-obvious action
Button("", systemImage: "arrow.right") { }
    .accessibilityLabel("Next")
    .accessibilityHint("Advances to next page")

// ❌ Redundant hint
Button("Delete") { }
    .accessibilityHint("Deletes the item")  // Obvious from label
```

### Accessibility Actions

**Requirements:**
- Expose custom gestures as accessibility actions
- Provide alternative to swipe gestures
- Common actions: delete, edit, share, favorite

**SwiftUI Implementation:**
```swift
// ✅ Custom actions
Text("Message")
    .accessibilityAction(named: "Delete") {
        deleteMessage()
    }
    .accessibilityAction(named: "Mark Unread") {
        markUnread()
    }

// ✅ Swipe gesture alternative
.swipeActions {
    Button("Delete", role: .destructive) { }
}
// Automatically creates VoiceOver actions
```

### Element Grouping

**Requirements:**
- Group related elements to reduce clutter
- Combine decorative elements with their labels
- Don't over-group (breaks navigation)

**SwiftUI Implementation:**
```swift
// ✅ Group related content
VStack {
    Image(systemName: "person")
    Text("John Doe")
    Text("Developer")
}
.accessibilityElement(children: .combine)
// VoiceOver reads: "John Doe, Developer, image"

// ✅ Hide decorative elements
Image("decoration")
    .accessibilityHidden(true)

// ✅ Custom element with children
VStack {
    Text("Title")
    Text("Subtitle")
}
.accessibilityElement(children: .ignore)
.accessibilityLabel("Title, Subtitle")
```

### Hidden Elements

**Requirements:**
- Hide purely decorative elements
- Hide duplicated information
- Never hide interactive elements

**SwiftUI Implementation:**
```swift
// ✅ Hide decoration
Divider()
    .accessibilityHidden(true)

// ✅ Hide background gradients
LinearGradient(...)
    .accessibilityHidden(true)

// ❌ Don't hide interactive
Button("Action") { }
    .accessibilityHidden(true)  // Bad!
```

---

## Hearing Accessibility

### Audio Alternatives

**Requirements:**
- Provide captions for video content
- Transcripts for audio-only content
- Audio descriptions for visual-only information
- Visual indicators for audio alerts

**SwiftUI Implementation:**
```swift
// Check for closed captions preference
@Environment(\.accessibilityShowsClosedCaptions) var showsCaptions

// Visual alternative to audio feedback
if soundPlayed {
    // Show visual indicator
    Image(systemName: "checkmark.circle")
        .foregroundStyle(.green)
}

// Haptic feedback alternative
Button("Submit") {
    submitForm()
    playSuccessSound()
    HapticManager.success()  // Also provide haptic
}
```

### Haptic Feedback

**Requirements:**
- Pair audio cues with haptics
- Use appropriate haptic types (success, warning, error)
- Don't overuse haptics

**SwiftUI Implementation:**
```swift
import CoreHaptics

// System haptics
let successFeedback = UINotificationFeedbackGenerator()
successFeedback.notificationOccurred(.success)

// Impact feedback
let impact = UIImpactFeedbackGenerator(style: .medium)
impact.impactOccurred()

// Selection feedback
let selection = UISelectionFeedbackGenerator()
selection.selectionChanged()
```

---

## Mobility Accessibility

### Touch Target Sizes

**Requirements:**
- iOS/iPadOS: 44×44pt minimum
- macOS: 28×28pt minimum (for pointer)
- watchOS: 40×40pt minimum
- Critical controls: aim for 48×48pt or larger

**SwiftUI Implementation:**
```swift
// ✅ Minimum touch target
Button("X") { }
    .frame(minWidth: 44, minHeight: 44)

// ✅ Increase tappable area without changing visuals
Button("Small") { }
    .font(.caption)
    .contentShape(Rectangle())
    .frame(minWidth: 44, minHeight: 44)

// ✅ Padding for spacing
Button("Action") { }
    .padding(12)  // Creates space between buttons
```

### Touch Target Spacing

**Requirements:**
- 12pt padding around elements with bezels
- 24pt padding around elements without bezels
- Prevents accidental taps

**SwiftUI Implementation:**
```swift
// ✅ Proper spacing
VStack(spacing: 12) {
    Button("First") { }
    Button("Second") { }
    Button("Third") { }
}

// ✅ Grid spacing
LazyVGrid(columns: columns, spacing: 24) {
    // Items with clear spacing
}
```

### Gesture Alternatives

**Requirements:**
- Provide button alternatives to gestures
- Support simple gestures (single tap, single swipe)
- Avoid multi-finger or complex gestures for core features

**SwiftUI Implementation:**
```swift
// ✅ Gesture + button alternative
VStack {
    ContentView()
        .gesture(DragGesture().onEnded { _ in dismiss() })

    Button("Close") { dismiss() }
}

// ❌ Gesture only
ContentView()
    .gesture(DragGesture().onEnded { _ in dismiss() })
```

### Voice Control

**Requirements:**
- Label all interactive elements
- Use clear, unique labels
- Test with Voice Control enabled

**SwiftUI Implementation:**
```swift
// ✅ Explicit input labels for Voice Control
Button("Submit") { }
    .accessibilityInputLabels(["Submit", "Send", "Confirm"])

// ✅ Numbered elements
ForEach(items.indices, id: \.self) { index in
    Button(items[index]) { }
        .accessibilityLabel("\(index + 1), \(items[index])")
}
```

### Full Keyboard Access

**Requirements:**
- All interactive elements keyboard accessible
- Logical tab order
- Don't override system keyboard shortcuts
- Visible focus indicators

**SwiftUI Implementation:**
```swift
// Focus management
@FocusState private var focusedField: Field?

enum Field: Hashable {
    case username, password, submit
}

VStack {
    TextField("Username", text: $username)
        .focused($focusedField, equals: .username)

    SecureField("Password", text: $password)
        .focused($focusedField, equals: .password)

    Button("Submit") { }
        .focused($focusedField, equals: .submit)
}
.onAppear {
    focusedField = .username
}
```

### Switch Control

**Requirements:**
- Support Switch Control navigation
- Ensure all interactive elements are reachable
- Test with Switch Control enabled

**SwiftUI Implementation:**
```swift
// Check if Switch Control is active
@Environment(\.accessibilitySwitchControlEnabled) var switchControl

// Simplify UI when Switch Control active
if switchControl {
    // Show simplified navigation
}
```

---

## Motion and Animation

### Reduce Motion

**Requirements:**
- Respect Reduce Motion setting
- Provide non-animated alternatives
- Keep essential motion minimal

**SwiftUI Implementation:**
```swift
@Environment(\.accessibilityReduceMotion) var reduceMotion

// ✅ Conditional animation
.animation(reduceMotion ? nil : .spring(), value: isExpanded)

// ✅ Alternative to animation
withAnimation(reduceMotion ? nil : .easeInOut) {
    show = true
}

// ✅ Replace complex motion with fade
.transition(reduceMotion ? .opacity : .scale)
```

**Best Practices When Reduce Motion Enabled:**
- Tighten animation springs (reduce bounce)
- Use fades instead of slides/scales
- Avoid depth changes (z-axis movement)
- Disable autoplay animations
- Remove parallax effects

**Common Violations:**
- Ignoring Reduce Motion setting
- Essential information only in animation
- Infinite loops/spinning elements
- Rapid flashing (seizure risk)
- Excessive zoom/rotation

---

## Cognitive Accessibility

### Simplicity

**Requirements:**
- Keep interactions simple and predictable
- Use familiar system patterns
- Minimize timed UI elements
- Allow users to control pace

**SwiftUI Implementation:**
```swift
// ❌ Auto-dismiss (bad for cognitive load)
.alert("Message", isPresented: $showing) { }
    .onAppear {
        DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
            showing = false  // Don't do this
        }
    }

// ✅ User-controlled dismissal
.alert("Message", isPresented: $showing) {
    Button("OK") { showing = false }
}
```

### Assistive Access

**Requirements (iOS 17+):**
- Identify core functionality
- Remove non-critical UI when Assistive Access active
- Break multi-step workflows into single steps
- Double-confirm destructive actions

**SwiftUI Implementation:**
```swift
@Environment(\.accessibilityAssistiveAccessEnabled) var assistiveAccess

var body: some View {
    if assistiveAccess {
        // Simplified UI with core features only
        SimplifiedView()
    } else {
        // Full UI
        FullView()
    }
}
```

---

## Platform-Specific Considerations

### iOS/iPadOS
- Support both portrait and landscape
- Respect system text size settings
- Test on smallest device (iPhone SE)
- Consider reachability on larger devices

### macOS
- Support keyboard navigation (Tab, arrows, Space, Return)
- Provide menu alternatives to gestures
- Support VoiceOver rotor
- Test with Zoom and Pointer Control

### watchOS
- Larger minimum touch targets (40pt)
- Text scaling to 140% minimum
- Simplified UI for small screen
- Digital Crown as alternative input

### visionOS
- Avoid motion in peripheral vision
- Keep content in field of view
- Gentle camera/video motion
- Pointer Control support
- Comfortable viewing distances

---

## Testing Checklist

### Automated Testing (Accessibility Inspector)
- [ ] Run accessibility audit
- [ ] Check contrast ratios
- [ ] Verify element descriptions
- [ ] Test Dynamic Type at all sizes
- [ ] Check for clipped text

### Manual Testing
- [ ] Navigate entire app with VoiceOver
- [ ] Test with Voice Control (all actions)
- [ ] Try Switch Control navigation
- [ ] Enable Reduce Motion
- [ ] Enable Increase Contrast
- [ ] Test with Display Accommodations (color filters)
- [ ] Full Keyboard Access navigation
- [ ] Test at largest text size
- [ ] Verify in both Light and Dark Mode

### Code Review Checklist
- [ ] All images have accessibility labels
- [ ] Decorative elements hidden
- [ ] Interactive elements labeled
- [ ] Dynamic content has values
- [ ] Custom gestures have action alternatives
- [ ] Touch targets ≥ 44pt
- [ ] Sufficient spacing between controls
- [ ] Animations respect Reduce Motion
- [ ] Colors have sufficient contrast
- [ ] Information not conveyed by color alone
- [ ] Text uses Dynamic Type
- [ ] No hardcoded font sizes
- [ ] Focus management implemented
- [ ] Keyboard navigation works

---

## Common Patterns

### Loading States
```swift
// ✅ Accessible loading indicator
if isLoading {
    ProgressView()
        .accessibilityLabel("Loading")
        .accessibilityValue("Please wait")
}
```

### Empty States
```swift
// ✅ Descriptive empty state
if items.isEmpty {
    VStack {
        Image(systemName: "tray")
            .accessibilityHidden(true)
        Text("No items yet")
        Text("Tap + to add your first item")
    }
    .accessibilityElement(children: .combine)
}
```

### Error Messages
```swift
// ✅ Accessible error
if let error = errorMessage {
    Label(error, systemImage: "exclamationmark.triangle")
        .foregroundStyle(.red)
        .accessibilityLabel("Error: \(error)")
}
```

### Forms
```swift
// ✅ Accessible form
Form {
    Section("Account") {
        TextField("Email", text: $email)
            .textContentType(.emailAddress)
            .accessibilityHint("Required")

        SecureField("Password", text: $password)
            .textContentType(.password)
            .accessibilityHint("Required, minimum 8 characters")
    }
}
```

### Lists with Actions
```swift
// ✅ Accessible list actions
List(items) { item in
    Text(item.name)
        .swipeActions {
            Button("Delete", role: .destructive) {
                delete(item)
            }
        }
}
// Swipe actions automatically create VoiceOver actions
```

---

## Resources

### Apple Documentation
- [Human Interface Guidelines - Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility/)
- [SwiftUI Accessibility Fundamentals](https://developer.apple.com/documentation/swiftui/accessibility-fundamentals/)
- [Accessibility Inspector](https://developer.apple.com/documentation/accessibility/accessibility-inspector/)
- [WWDC Videos on Accessibility](https://developer.apple.com/videos/frameworks/accessibility)

### WCAG 2.1 Standards
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

### Testing Tools
- Accessibility Inspector (Xcode)
- VoiceOver (iOS/macOS)
- Voice Control (iOS/macOS)
- Switch Control (iOS/macOS)
- Sim Daltonism (color blindness simulator)

### Key SwiftUI Modifiers
```swift
.accessibilityLabel(_:)          // What is it
.accessibilityValue(_:)           // Current state
.accessibilityHint(_:)            // What happens after
.accessibilityAction(named:_:)    // Custom actions
.accessibilityElement(children:)  // Grouping
.accessibilityHidden(_:)          // Hide decorative
.accessibilityAddTraits(_:)       // Element type
.accessibilityInputLabels(_:)     // Voice Control
.focused(_:equals:)               // Keyboard focus
```

---

## Quick Wins

Start with these high-impact changes:

1. **Add labels to all icons/images**
2. **Use semantic colors** (Color.primary, .secondary, etc.)
3. **Test with VoiceOver** for 5 minutes
4. **Support Dynamic Type** (use .font(.body) instead of fixed sizes)
5. **Run Accessibility Inspector audit**
6. **Check contrast** of all text
7. **Add button alternatives** to custom gestures
8. **Respect Reduce Motion**
9. **Test keyboard navigation**
10. **Provide captions/transcripts** for media

---

*This reference is based on Apple HIG, WCAG 2.1 AA standards, and SwiftUI best practices as of 2026.*
