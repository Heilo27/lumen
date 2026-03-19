// AIForge Design Tokens
// Version: 1.0
// Date: 2026-02-28
// Author: Lumen (Design Specialist)
//
// USAGE: Import this file into the Xcode project.
// All values are derived from OKLCH source colors, pre-converted to Display P3.
// Use Color(displayP3:) initializer for all colors.
// Never use raw hex strings or hardcoded values in view code.
//
// IMPORTANT: Adaptive (light/dark) tokens use AIForgeTheme — a struct that takes ColorScheme.
// In views: @Environment(\.aiForgeTheme) private var theme
// Or:       @Environment(\.colorScheme) private var cs; let theme = AIForgeTheme(cs)

import SwiftUI

// MARK: - Color Tokens

public enum AIForgePalette {

    // MARK: Forge Amber (Primary Brand)
    // Source OKLCH: oklch(72% 0.16 65)
    /// Primary CTA, streak flame, XP bar fill
    public static let amberCore = Color(.displayP3, red: 0.98, green: 0.68, blue: 0.22, opacity: 1)
    /// Hover states, highlights
    public static let amberLight = Color(.displayP3, red: 1.00, green: 0.85, blue: 0.62, opacity: 1)
    /// Disabled CTA states
    public static let amberDim = Color(.displayP3, red: 0.78, green: 0.51, blue: 0.12, opacity: 1)
    /// Amber tint on dark surfaces — key term highlights, badges
    public static let amberSubtle = Color(.displayP3, red: 0.32, green: 0.24, blue: 0.10, opacity: 1)
    /// Light mode amberSubtle — parchment warm tint
    public static let amberSubtleLight = Color(.displayP3, red: 0.95, green: 0.91, blue: 0.82, opacity: 1)
    /// Background glow — use with opacity modifier
    public static let amberGlow = Color(.displayP3, red: 0.98, green: 0.68, blue: 0.22, opacity: 0.20)

    // MARK: Forge Iron (Dark Mode Backgrounds)
    /// Root background (dark mode)
    public static let ironDeep = Color(.displayP3, red: 0.08, green: 0.08, blue: 0.10, opacity: 1)
    /// Primary background layer (dark mode)
    public static let ironBase = Color(.displayP3, red: 0.11, green: 0.11, blue: 0.14, opacity: 1)
    /// Elevated card surface (dark mode)
    public static let ironRaised = Color(.displayP3, red: 0.14, green: 0.14, blue: 0.18, opacity: 1)
    /// Modal, sheet backgrounds (dark mode)
    public static let ironHigh = Color(.displayP3, red: 0.18, green: 0.18, blue: 0.22, opacity: 1)
    /// Dividers, card borders (dark mode)
    public static let ironBorder = Color(.displayP3, red: 0.22, green: 0.22, blue: 0.27, opacity: 1)

    // MARK: Forge Steel (Light Mode Backgrounds)
    /// Root background (light mode)
    public static let steelBase = Color(.displayP3, red: 0.97, green: 0.97, blue: 0.98, opacity: 1)
    /// Card surfaces (light mode)
    public static let steelRaised = Color(.displayP3, red: 1.00, green: 1.00, blue: 1.00, opacity: 1)
    /// Secondary surfaces, sheets (light mode)
    public static let steelSheet = Color(.displayP3, red: 0.95, green: 0.95, blue: 0.96, opacity: 1)
    /// Dividers (light mode)
    public static let steelBorder = Color(.displayP3, red: 0.87, green: 0.87, blue: 0.89, opacity: 1)
    /// Placeholder borders, muted elements (light mode)
    public static let steelMuted = Color(.displayP3, red: 0.76, green: 0.76, blue: 0.79, opacity: 1)

    // MARK: Status Colors
    /// Correct answer, success state
    public static let statusCorrect = Color(.displayP3, red: 0.20, green: 0.72, blue: 0.40, opacity: 1)
    /// Incorrect answer, error state
    public static let statusIncorrect = Color(.displayP3, red: 0.88, green: 0.28, blue: 0.22, opacity: 1)
    /// Warning — streak at risk, timer amber
    public static let statusWarning = Color(.displayP3, red: 0.98, green: 0.76, blue: 0.20, opacity: 1)
    /// Timer ≤30s danger state
    public static let statusTimerRed = Color(.displayP3, red: 0.90, green: 0.22, blue: 0.18, opacity: 1)
    /// Information, neutral highlights
    public static let statusInfo = Color(.displayP3, red: 0.24, green: 0.58, blue: 0.92, opacity: 1)
    /// Missed ambiguities/edge cases in games
    public static let statusMissed = Color(.displayP3, red: 0.20, green: 0.70, blue: 0.80, opacity: 1)
    /// Correct answer card background (use as overlay at 0.15 opacity)
    public static let statusCorrectSurface = Color(.displayP3, red: 0.20, green: 0.72, blue: 0.40, opacity: 0.15)
    /// Incorrect answer card background (use as overlay at 0.15 opacity)
    public static let statusIncorrectSurface = Color(.displayP3, red: 0.88, green: 0.28, blue: 0.22, opacity: 0.15)

    // MARK: Domain Colors — Intent Clarity (Copper)
    public static let domainIntentCore = Color(.displayP3, red: 0.82, green: 0.54, blue: 0.22, opacity: 1)
    public static let domainIntentLight = Color(.displayP3, red: 0.92, green: 0.74, blue: 0.56, opacity: 1)
    /// Dark mode surface tint
    public static let domainIntentSurfaceDark = Color(.displayP3, red: 0.20, green: 0.16, blue: 0.10, opacity: 1)
    /// Light mode surface tint
    public static let domainIntentSurfaceLight = Color(.displayP3, red: 0.96, green: 0.92, blue: 0.88, opacity: 1)

    // MARK: Domain Colors — Specification Writing (Slate Blue)
    public static let domainSpecCore = Color(.displayP3, red: 0.28, green: 0.52, blue: 0.84, opacity: 1)
    public static let domainSpecLight = Color(.displayP3, red: 0.56, green: 0.72, blue: 0.94, opacity: 1)
    public static let domainSpecSurfaceDark = Color(.displayP3, red: 0.10, green: 0.13, blue: 0.22, opacity: 1)
    public static let domainSpecSurfaceLight = Color(.displayP3, red: 0.90, green: 0.92, blue: 0.98, opacity: 1)

    // MARK: Domain Colors — Prompt Engineering (Forge Teal)
    public static let domainPromptCore = Color(.displayP3, red: 0.14, green: 0.68, blue: 0.64, opacity: 1)
    public static let domainPromptLight = Color(.displayP3, red: 0.52, green: 0.84, blue: 0.80, opacity: 1)
    public static let domainPromptSurfaceDark = Color(.displayP3, red: 0.08, green: 0.18, blue: 0.18, opacity: 1)
    public static let domainPromptSurfaceLight = Color(.displayP3, red: 0.88, green: 0.96, blue: 0.96, opacity: 1)

    // MARK: Domain Colors — Optimization & Verification (Graphite Purple)
    public static let domainOptCore = Color(.displayP3, red: 0.56, green: 0.36, blue: 0.86, opacity: 1)
    public static let domainOptLight = Color(.displayP3, red: 0.74, green: 0.60, blue: 0.96, opacity: 1)
    public static let domainOptSurfaceDark = Color(.displayP3, red: 0.14, green: 0.10, blue: 0.22, opacity: 1)
    public static let domainOptSurfaceLight = Color(.displayP3, red: 0.94, green: 0.92, blue: 0.99, opacity: 1)

    // MARK: Domain Colors — Agent Architecture (Iron Green)
    public static let domainAgentCore = Color(.displayP3, red: 0.18, green: 0.64, blue: 0.42, opacity: 1)
    public static let domainAgentLight = Color(.displayP3, red: 0.52, green: 0.80, blue: 0.66, opacity: 1)
    public static let domainAgentSurfaceDark = Color(.displayP3, red: 0.08, green: 0.18, blue: 0.12, opacity: 1)
    public static let domainAgentSurfaceLight = Color(.displayP3, red: 0.88, green: 0.96, blue: 0.92, opacity: 1)

    // MARK: Gamification
    public static let xpGold = Color(.displayP3, red: 0.98, green: 0.80, blue: 0.28, opacity: 1)
    public static let streakFlame = amberCore

    // MARK: Level Tier Colors
    public static let levelTierFoundation = Color(.displayP3, red: 0.82, green: 0.62, blue: 0.34, opacity: 1)      // L1–10
    public static let levelTierPractitioner = Color(.displayP3, red: 0.32, green: 0.56, blue: 0.86, opacity: 1)   // L11–20
    public static let levelTierAdvanced = Color(.displayP3, red: 0.18, green: 0.68, blue: 0.66, opacity: 1)       // L21–30
    public static let levelTierExpert = Color(.displayP3, red: 0.58, green: 0.38, blue: 0.88, opacity: 1)         // L31–40
    public static let levelTierMaster = amberCore                                                                   // L41–50

    // MARK: Mastery Level Colors
    public static let masteryNovice = Color(.displayP3, red: 0.44, green: 0.44, blue: 0.48, opacity: 1)
    public static let masteryDeveloping = levelTierFoundation
    public static let masteryProficient = domainSpecCore
    public static let masteryExpert = amberCore

    // MARK: Streak Calendar Heat Map
    public static let calendarEmptyDark = Color(.displayP3, red: 0.16, green: 0.16, blue: 0.18, opacity: 1)
    public static let calendarEmptyLight = Color(.displayP3, red: 0.89, green: 0.89, blue: 0.90, opacity: 1)
    public static let calendarTier1Dark = Color(.displayP3, red: 0.32, green: 0.24, blue: 0.10, opacity: 1)
    public static let calendarTier1Light = Color(.displayP3, red: 0.94, green: 0.88, blue: 0.74, opacity: 1)
    public static let calendarTier2Dark = Color(.displayP3, red: 0.56, green: 0.38, blue: 0.12, opacity: 1)
    public static let calendarTier2Light = Color(.displayP3, red: 0.96, green: 0.80, blue: 0.46, opacity: 1)
    public static let calendarTier3Dark = Color(.displayP3, red: 0.82, green: 0.54, blue: 0.16, opacity: 1)
    public static let calendarTier3Light = Color(.displayP3, red: 0.96, green: 0.68, blue: 0.26, opacity: 1)
    public static let calendarTier4Dark = Color(.displayP3, red: 0.99, green: 0.78, blue: 0.34, opacity: 1)
    public static let calendarTier4Light = Color(.displayP3, red: 0.82, green: 0.50, blue: 0.12, opacity: 1)
}

// MARK: - Adaptive Semantic Colors (AIForgeTheme)

/// Environment-based theme struct. UIKit-free, SourceKit-safe.
/// Instantiate in views using @Environment(\.colorScheme), or via EnvironmentValues.aiForgeTheme.
///
/// Usage in views:
///   @Environment(\.colorScheme) private var colorScheme
///   private var theme: AIForgeTheme { AIForgeTheme(colorScheme) }
///   // then: theme.backgroundRaised, theme.textPrimary, etc.
public struct AIForgeTheme {
    private let isDark: Bool

    public init(_ colorScheme: ColorScheme) {
        isDark = colorScheme == .dark
    }

    // MARK: Backgrounds
    public var backgroundBase: Color   { isDark ? AIForgePalette.ironBase   : AIForgePalette.steelBase }
    public var backgroundRaised: Color { isDark ? AIForgePalette.ironRaised : AIForgePalette.steelRaised }
    public var backgroundSheet: Color  { isDark ? AIForgePalette.ironHigh   : AIForgePalette.steelSheet }

    // MARK: Borders
    public var borderPrimary: Color { isDark ? AIForgePalette.ironBorder : AIForgePalette.steelBorder }
    public var borderFocus: Color   { AIForgePalette.amberCore }

    // MARK: Text
    public var textPrimary: Color {
        isDark
            ? Color(.displayP3, red: 0.94, green: 0.94, blue: 0.95, opacity: 1)
            : Color(.displayP3, red: 0.10, green: 0.10, blue: 0.12, opacity: 1)
    }
    public var textSecondary: Color {
        isDark
            ? Color(.displayP3, red: 0.56, green: 0.56, blue: 0.60, opacity: 1)
            : Color(.displayP3, red: 0.40, green: 0.40, blue: 0.44, opacity: 1)
    }
    public var textTertiary: Color {
        isDark
            ? Color(.displayP3, red: 0.38, green: 0.38, blue: 0.42, opacity: 1)
            : Color(.displayP3, red: 0.58, green: 0.58, blue: 0.62, opacity: 1)
    }
    /// Always dark — text on amber CTA buttons
    public var textOnPrimary: Color { Color(.displayP3, red: 0.10, green: 0.10, blue: 0.12, opacity: 1) }

    // MARK: Fills
    public var fillPrimary: Color   { AIForgePalette.amberCore }
    public var fillSecondary: Color { isDark ? AIForgePalette.ironBorder : AIForgePalette.steelMuted }

    // MARK: Domain Surfaces
    public var domainIntentSurface: Color  { isDark ? AIForgePalette.domainIntentSurfaceDark  : AIForgePalette.domainIntentSurfaceLight }
    public var domainSpecSurface: Color    { isDark ? AIForgePalette.domainSpecSurfaceDark    : AIForgePalette.domainSpecSurfaceLight }
    public var domainPromptSurface: Color  { isDark ? AIForgePalette.domainPromptSurfaceDark  : AIForgePalette.domainPromptSurfaceLight }
    public var domainOptSurface: Color     { isDark ? AIForgePalette.domainOptSurfaceDark     : AIForgePalette.domainOptSurfaceLight }
    public var domainAgentSurface: Color   { isDark ? AIForgePalette.domainAgentSurfaceDark   : AIForgePalette.domainAgentSurfaceLight }

    // MARK: Key Term Highlight
    public var keyTermHighlight: Color { isDark ? AIForgePalette.amberSubtle : AIForgePalette.amberSubtleLight }

    // MARK: Streak Calendar
    public var calendarEmpty: Color { isDark ? AIForgePalette.calendarEmptyDark : AIForgePalette.calendarEmptyLight }

    public func calendarColor(forScore score: Int) -> Color {
        switch score {
        case 0...39:  return isDark ? AIForgePalette.calendarTier1Dark : AIForgePalette.calendarTier1Light
        case 40...69: return isDark ? AIForgePalette.calendarTier2Dark : AIForgePalette.calendarTier2Light
        case 70...84: return isDark ? AIForgePalette.calendarTier3Dark : AIForgePalette.calendarTier3Light
        default:      return isDark ? AIForgePalette.calendarTier4Dark : AIForgePalette.calendarTier4Light
        }
    }

    // MARK: Domain Lookups
    public func domainColor(for domain: AIForgeDomain) -> Color {
        switch domain {
        case .intentClarity:        return AIForgePalette.domainIntentCore
        case .specificationWriting: return AIForgePalette.domainSpecCore
        case .promptEngineering:    return AIForgePalette.domainPromptCore
        case .optimization:         return AIForgePalette.domainOptCore
        case .agentArchitecture:    return AIForgePalette.domainAgentCore
        }
    }

    public func domainSurface(for domain: AIForgeDomain) -> Color {
        switch domain {
        case .intentClarity:        return domainIntentSurface
        case .specificationWriting: return domainSpecSurface
        case .promptEngineering:    return domainPromptSurface
        case .optimization:         return domainOptSurface
        case .agentArchitecture:    return domainAgentSurface
        }
    }

    // MARK: Static Lookups (no color-scheme dependency)
    public static func masteryColor(for level: MasteryLevel) -> Color {
        switch level {
        case .novice:      return AIForgePalette.masteryNovice
        case .developing:  return AIForgePalette.masteryDeveloping
        case .proficient:  return AIForgePalette.masteryProficient
        case .expert:      return AIForgePalette.masteryExpert
        }
    }

    public static func levelTierColor(forLevel level: Int) -> Color {
        switch level {
        case 1...10:  return AIForgePalette.levelTierFoundation
        case 11...20: return AIForgePalette.levelTierPractitioner
        case 21...30: return AIForgePalette.levelTierAdvanced
        case 31...40: return AIForgePalette.levelTierExpert
        default:      return AIForgePalette.levelTierMaster
        }
    }
}

// MARK: - EnvironmentValues convenience
public extension EnvironmentValues {
    /// Instantiates an AIForgeTheme from the current color scheme.
    /// Usage: @Environment(\.aiForgeTheme) private var theme
    var aiForgeTheme: AIForgeTheme { AIForgeTheme(self.colorScheme) }
}

// MARK: - Domain Enum (placeholder — replace with actual model enum)
/// Placeholder — replace with the Domain enum from the SwiftData model.
/// Defined here so the token file compiles independently.
public enum AIForgeDomain {
    case intentClarity
    case specificationWriting
    case promptEngineering
    case optimization
    case agentArchitecture
}

/// Placeholder — replace with MasteryLevel from FRD-001 model.
public enum MasteryLevel {
    case novice, developing, proficient, expert
}

// MARK: - Typography Tokens

public enum AIForgeTypography {

    // MARK: Standard Text Styles (Dynamic Type)
    // Use these in Text(..) or .font() modifiers.

    /// 34pt Bold — Onboarding hook, graduation headline
    public static let largeTitle = Font.largeTitle.bold()
    /// 28pt Bold — Screen titles, session complete
    public static let title1 = Font.title.bold()
    /// 22pt Semibold — Card titles, section headers
    public static let title2 = Font.title2.weight(.semibold)
    /// 20pt Semibold — Subsection headers, lesson title
    public static let title3 = Font.title3.weight(.semibold)
    /// 17pt Semibold — Table headers, domain names
    public static let headline = Font.headline
    /// 17pt Regular — Lesson body, comprehension questions
    public static let body = Font.body
    /// 17pt Semibold — Key terms, bold emphasis
    public static let bodyBold = Font.body.weight(.semibold)
    /// 16pt Regular — Secondary body, card descriptions
    public static let callout = Font.callout
    /// 15pt Regular — Labels, metadata
    public static let subheadline = Font.subheadline
    /// 15pt Semibold — Emphasis labels, stat labels
    public static let subheadlineSemibold = Font.subheadline.weight(.semibold)
    /// 13pt Regular — Timestamps, fine print
    public static let footnote = Font.footnote
    /// 12pt Regular — Widget concept title, secondary metadata
    public static let caption1 = Font.caption
    /// 11pt Regular — Lock screen widget, very small labels
    public static let caption2 = Font.caption2

    // MARK: Monospaced (SF Mono)
    /// 14pt Regular — Code blocks in lessons
    public static let monoCode = Font.system(.callout, design: .monospaced)
    /// 17pt Regular — Inline code spans
    public static let monoInline = Font.system(.body, design: .monospaced)

    // MARK: Numeric Display Styles
    // These are custom sizes not covered by standard UIKit text styles.
    // They use monospacedDigit() for stable layout when numbers change.

    /// 56pt Black — Graduation score, hero XP display
    public static let scoreHero = Font.system(size: 56, weight: .black, design: .default).monospacedDigit()
    /// 44pt Bold — Round score, comprehension score
    public static let scoreLarge = Font.system(size: 44, weight: .bold, design: .default).monospacedDigit()
    /// 32pt Bold — XP earned in session summary
    public static let scoreMedium = Font.system(size: 32, weight: .bold, design: .default).monospacedDigit()
    /// 40pt Black — Widget streak hero number
    public static let streakHero = Font.system(size: 40, weight: .black, design: .default).monospacedDigit()
    /// 28pt Black — Level number display
    public static let levelNumber = Font.system(size: 28, weight: .black, design: .default).monospacedDigit()
}

// MARK: - Spacing Tokens

public enum AIForgeSpacing {
    /// 4pt — Micro gaps (icon to label, chip internal padding)
    public static let s1: CGFloat = 4
    /// 8pt — Tight spacing (list row internal, badge gaps)
    public static let s2: CGFloat = 8
    /// 12pt — Default internal padding (small cards)
    public static let s3: CGFloat = 12
    /// 16pt — Standard padding (card margins, section gaps)
    public static let s4: CGFloat = 16
    /// 20pt — Generous spacing (CTA button vertical padding)
    public static let s5: CGFloat = 20
    /// 24pt — Section breaks, between major UI blocks
    public static let s6: CGFloat = 24
    /// 32pt — Large section gaps, between card groups
    public static let s7: CGFloat = 32
    /// 40pt — Screen top padding
    public static let s8: CGFloat = 40
    /// 48pt — Hero element spacing
    public static let s9: CGFloat = 48
    /// 64pt — Screen-level adjustments
    public static let s10: CGFloat = 64

    /// Horizontal content margin from screen edge
    public static let horizontalMargin: CGFloat = 20
    /// Bottom CTA zone offset from bottom safe area
    public static let bottomCTAOffset: CGFloat = 80
    /// Bottom padding for scrollable lesson content (prevents last line hiding under CTA)
    public static let lessonContentBottomPad: CGFloat = 120
}

// MARK: - Corner Radius Tokens

public enum AIForgeRadius {
    /// 4pt — Small tags, inline code backgrounds
    public static let xs: CGFloat = 4
    /// 8pt — Chips, badges, small UI elements
    public static let s: CGFloat = 8
    /// 12pt — Answer option cards, game cards, standard cards
    public static let m: CGFloat = 12
    /// 16pt — Primary content cards, session cards
    public static let l: CGFloat = 16
    /// 20pt — Bottom sheets, large modal surfaces
    public static let xl: CGFloat = 20
    /// 999pt — Pills, streak badges, XP bar
    public static let full: CGFloat = 999
}

// MARK: - Shadow Tokens

/// Shadow specification for elevation system.
public struct AIForgeShadow {
    public let color: Color
    public let radius: CGFloat
    public let x: CGFloat
    public let y: CGFloat

    public static let none = AIForgeShadow(color: .clear, radius: 0, x: 0, y: 0)

    /// Light mode: subtle card elevation. Dark mode: none (use surface color instead).
    public static let raised = AIForgeShadow(
        color: .black.opacity(0.08),
        radius: 8, x: 0, y: 2
    )

    /// Light mode: modal / sheet elevation. Dark mode: none.
    public static let modal = AIForgeShadow(
        color: .black.opacity(0.12),
        radius: 20, x: 0, y: 4
    )

    /// Hero elements: graduation certificate, milestone callout.
    public static let hero = AIForgeShadow(
        color: AIForgePalette.amberGlow,
        radius: 32, x: 0, y: 8
    )
}

// MARK: - Animation Tokens

public enum AIForgeAnimation {
    /// Standard feedback reveal — correct/incorrect state change
    public static let feedbackReveal = Animation.easeOut(duration: 0.20)
    /// Button/CTA appear after delay
    public static let ctaAppear = Animation.easeOut(duration: 0.25).delay(0.40)
    /// Card flip (SR recall)
    public static let cardFlip = Animation.easeInOut(duration: 0.30)
    /// XP bar spring fill
    public static let xpBarFill = Animation.spring(response: 0.5, dampingFraction: 0.7)
    /// Streak badge increment pulse
    public static let streakPulse = Animation.spring(response: 0.3, dampingFraction: 0.5)
    /// Achievement banner slide-up
    public static let achievementReveal = Animation.spring(response: 0.4, dampingFraction: 0.7)
    /// Milestone callout appear
    public static let milestoneAppear = Animation.spring(response: 0.45, dampingFraction: 0.7)
    /// Game intro card
    public static let gameIntro = Animation.spring(response: 0.5, dampingFraction: 0.8)
    /// Tab switch
    public static let tabSwitch = Animation.easeOut(duration: 0.15)

    /// Standard feedback delay — prevents animation from blocking reading
    public static let feedbackDelay: TimeInterval = 0.40
    /// Auto-dismiss for game intro card
    public static let introCardDuration: TimeInterval = 1.50
    /// Good or Slop flash duration
    public static let goodOrSlopFlash: TimeInterval = 0.30
}

// MARK: - Icon Tokens

/// SF Symbol names used throughout the app.
/// Centralizing prevents typos and enables easy updates.
public enum AIForgeIcons {
    // Navigation / Tab
    public static let tabToday = "bolt.fill"
    public static let tabProgress = "chart.bar.fill"
    public static let tabMetrics = "waveform.path.ecg"
    public static let tabSettings = "gearshape"

    // Status
    public static let correct = "checkmark.circle.fill"
    public static let incorrect = "xmark.circle.fill"
    public static let locked = "lock.fill"
    public static let warning = "exclamationmark.triangle.fill"

    // Gamification
    public static let streak = "flame.fill"
    public static let xp = "star.fill"
    public static let achievement = "rosette"
    public static let graduation = "graduationcap.fill"
    public static let level = "trophy.fill"
    public static let game = "gamecontroller.fill"
    public static let lesson = "book.fill"
    public static let forge = "hammer.fill"
    public static let weakness = "arrow.down.circle"
    public static let milestone = "chart.line.uptrend.xyaxis"

    // Domain
    public static let domainIntent = "brain"
    public static let domainSpec = "doc.text"
    public static let domainPrompt = "text.cursor"
    public static let domainOpt = "wand.and.stars"
    public static let domainAgent = "network"

    public static func domainIcon(for domain: AIForgeDomain) -> String {
        switch domain {
        case .intentClarity:         return domainIntent
        case .specificationWriting:  return domainSpec
        case .promptEngineering:     return domainPrompt
        case .optimization:          return domainOpt
        case .agentArchitecture:     return domainAgent
        }
    }
}

// MARK: - View Modifiers (Convenience)

extension View {

    /// Standard card style — backgroundRaised, radiusL, border.
    /// Reads ColorScheme from environment automatically.
    func aiForgeCard() -> some View {
        modifier(AIForgeCardModifier())
    }

    /// Answer option card style with environment-aware colors.
    func answerOptionStyle(state: AnswerOptionState) -> some View {
        modifier(AIForgeAnswerModifier(state: state))
    }
}

private struct AIForgeCardModifier: ViewModifier {
    @Environment(\.colorScheme) private var colorScheme
    func body(content: Content) -> some View {
        let theme = AIForgeTheme(colorScheme)
        content
            .background(theme.backgroundRaised)
            .clipShape(RoundedRectangle(cornerRadius: AIForgeRadius.l))
            .overlay(
                RoundedRectangle(cornerRadius: AIForgeRadius.l)
                    .stroke(theme.borderPrimary, lineWidth: 1)
            )
    }
}

private struct AIForgeAnswerModifier: ViewModifier {
    @Environment(\.colorScheme) private var colorScheme
    let state: AnswerOptionState
    func body(content: Content) -> some View {
        let theme = AIForgeTheme(colorScheme)
        content
            .background(state.backgroundColor(theme: theme))
            .clipShape(RoundedRectangle(cornerRadius: AIForgeRadius.m))
            .overlay(
                RoundedRectangle(cornerRadius: AIForgeRadius.m)
                    .stroke(state.borderColor(theme: theme), lineWidth: state.borderWidth)
            )
            .animation(AIForgeAnimation.feedbackReveal, value: state)
    }
}

// MARK: - Answer Option State

public enum AnswerOptionState: Equatable {
    case `default`
    case pressed
    case selected
    case correct
    case incorrect
    case correctRevealed
    case disabled
    case missed

    /// Background color — pass the current AIForgeTheme from view environment.
    func backgroundColor(theme: AIForgeTheme) -> Color {
        switch self {
        case .default, .pressed, .selected:
            return theme.backgroundRaised
        case .correct, .correctRevealed:
            return AIForgePalette.statusCorrectSurface
        case .incorrect:
            return AIForgePalette.statusIncorrectSurface
        case .disabled:
            return theme.backgroundRaised.opacity(0.40)
        case .missed:
            return AIForgePalette.statusMissed.opacity(0.15)
        }
    }

    /// Border color — pass the current AIForgeTheme from view environment.
    func borderColor(theme: AIForgeTheme) -> Color {
        switch self {
        case .default, .pressed, .disabled:
            return theme.borderPrimary
        case .selected:
            return AIForgePalette.amberCore
        case .correct, .correctRevealed:
            return AIForgePalette.statusCorrect
        case .incorrect:
            return AIForgePalette.statusIncorrect
        case .missed:
            return AIForgePalette.statusMissed
        }
    }

    public var borderWidth: CGFloat {
        switch self {
        case .default, .disabled:
            return 1
        case .pressed, .selected, .correct, .incorrect, .correctRevealed, .missed:
            return 2
        }
    }
}
