---
name: Ghost Type Light
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#3c4947'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#6c7a77'
  outline-variant: '#bbcac6'
  surface-tint: '#006b5f'
  primary: '#006b5f'
  on-primary: '#ffffff'
  primary-container: '#14b8a6'
  on-primary-container: '#00423b'
  inverse-primary: '#4fdbc8'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#9b4426'
  on-tertiary: '#ffffff'
  tertiary-container: '#f38764'
  on-tertiary-container: '#6c2106'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#71f8e4'
  primary-fixed-dim: '#4fdbc8'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#005048'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdbd0'
  tertiary-fixed-dim: '#ffb59e'
  on-tertiary-fixed: '#3a0b00'
  on-tertiary-fixed-variant: '#7c2d11'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  type-test-display:
    fontFamily: JetBrains Mono
    fontSize: 24px
    fontWeight: '400'
    lineHeight: 36px
    letterSpacing: -0.01em
  metric-value:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1120px
  gutter: 24px
  margin-mobile: 16px
  section-gap: 48px
  stack-sm: 8px
  stack-md: 16px
---

## Brand & Style
This design system focuses on high-performance minimalism, blending the clinical precision of a developer tool with the airy clarity of a modern SaaS application. The aesthetic is rooted in **Modern Minimalism** with a technical edge, designed to facilitate deep focus and "flow state" during typing practice.

The target audience consists of developers, writers, and enthusiasts who value speed and accuracy. The UI should evoke a sense of calm, professional readiness, and intellectual rigor. By stripping away visual noise and using a restricted color palette, the interface recedes, placing total emphasis on the text and performance metrics.

## Colors
The palette is anchored by a pure `#FFFFFF` background to maximize contrast and perceived space. Surface elements utilize `#F8FAFC` to create subtle structural differentiation without introducing visual weight. 

- **Primary (Teal):** Used sparingly for focus states, progress indicators, and primary actions. It must maintain high legibility against white.
- **Neutral (Charcoal & Slate):** `#1E293B` provides maximum readability for the "active" text, while `#64748B` is reserved for "upcoming" text or secondary metadata.
- **Semantic (Success/Error):** These colors are calibrated for high visibility on light backgrounds, used specifically for real-time feedback on typing accuracy.

## Typography
The system employs a dual-font strategy. **Hanken Grotesk** is used for interface elements, navigation, and settings to provide a clean, contemporary feel. **JetBrains Mono** is utilized for the core typing experience and performance data, signaling technical precision and ensuring consistent character widths for the typing test.

For the typing test itself, text that has not yet been typed should use the secondary text color with reduced opacity, while the active word is highlighted using the neutral primary color.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy centered on the screen to minimize eye travel. 

- **Desktop:** A narrow 1120px max-width container keeps content focused. The typing area is vertically centered.
- **Sidebar:** A slim navigation rail (64px - 200px) sits on the left with a subtle border separator (`#E2E8F0`).
- **Mobile:** The layout shifts to a single-column fluid flow with 16px horizontal margins. The typing test scales down to fit the viewport width, maintaining the monospaced rhythm.

## Elevation & Depth
Depth is achieved through **Tonal Layering** and **Low-Contrast Outlines** rather than heavy shadows. 

- **Base Level:** Pure white (`#FFFFFF`).
- **Surface Level:** Off-white (`#F8FAFC`) with a 1px solid border of `#E2E8F0`. 
- **Active State:** When an element is focused or active, a subtle ambient shadow (0px 4px 12px rgba(0, 0, 0, 0.03)) may be applied to provide a "lifted" feel without breaking the minimalist aesthetic.
- **Overlays:** Modals use a high-blur backdrop (8px) with a semi-transparent white tint to maintain the "Ghost" feel.

## Shapes
The shape language is **Soft** and disciplined. A standard radius of `4px` (0.25rem) is applied to buttons, input fields, and small containers. Larger surface areas like the typing test card use a `8px` (0.5rem) radius. This small radius maintains a professional, slightly technical appearance while avoiding the harshness of sharp corners.

## Components
- **Buttons:** Primary buttons use a Teal background with white text. Secondary buttons are ghost-style with a `#E2E8F0` border and Charcoal text.
- **Typing Area:** A large, centered container with no background but a subtle `#F1F5F9` bottom border on the active word.
- **Caret:** A 2px wide Teal vertical line that blinks or slides smoothly between characters.
- **Metrics Chips:** Small JetBrains Mono labels using `#F1F5F9` backgrounds and `#475569` text for non-intrusive data display.
- **Sidebar Navigation:** Icons use `#94A3B8` (Slate 400). The active state is indicated by a Teal vertical bar (2px) on the left edge and a text color shift to Charcoal.
- **Input Fields:** Minimalist style; only a bottom border that thickens and changes to Teal on focus.