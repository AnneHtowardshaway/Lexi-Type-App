---
name: Ghost Type
colors:
  surface: '#0e1513'
  surface-dim: '#0e1513'
  surface-bright: '#343b39'
  surface-container-lowest: '#090f0e'
  surface-container-low: '#161d1b'
  surface-container: '#1a211f'
  surface-container-high: '#252b2a'
  surface-container-highest: '#2f3634'
  on-surface: '#dde4e1'
  on-surface-variant: '#bbcac6'
  inverse-surface: '#dde4e1'
  inverse-on-surface: '#2b3230'
  outline: '#859490'
  outline-variant: '#3c4947'
  surface-tint: '#4fdbc8'
  primary: '#4fdbc8'
  on-primary: '#003731'
  primary-container: '#14b8a6'
  on-primary-container: '#00423b'
  inverse-primary: '#006b5f'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#ffb59e'
  on-tertiary: '#5e1800'
  tertiary-container: '#f38764'
  on-tertiary-container: '#6c2106'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#71f8e4'
  primary-fixed-dim: '#4fdbc8'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#005048'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdbd0'
  tertiary-fixed-dim: '#ffb59e'
  on-tertiary-fixed: '#3a0b00'
  on-tertiary-fixed-variant: '#7c2d11'
  background: '#0e1513'
  on-background: '#dde4e1'
  surface-variant: '#2f3634'
typography:
  display-typing:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-typing-mobile:
    fontFamily: JetBrains Mono
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 36px
  ui-header:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  ui-body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  ui-label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-stats:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-padding: 40px
  element-gap: 16px
  line-height-typing: 1.5em
  section-margin: 64px
---

## Brand & Style

This design system is built for a high-performance, distraction-free desktop typing experience. The brand personality is technical, precise, and focused, catering to developers and writers who value a "flow state." 

The design style is **Minimalist-Modern with a Glassmorphic touch**, specifically tailored for frameless desktop environments (macOS/Windows). It leverages heavy whitespace, high-contrast typography, and subtle depth to make the typing experience feel native and immersive. The interface should disappear, leaving only the content and critical performance metrics.

## Colors

The palette is optimized for a deep dark environment to reduce eye strain during long sessions.
- **Primary (Teal):** Used for the caret, active highlights, and primary progress indicators.
- **Success (Green):** Indicates correct keystrokes and completed milestones.
- **Error (Red):** Flags typos and missed characters.
- **Neutral Stack:** High-contrast white (`#F8FAFC`) is reserved for the active word being typed. Secondary text uses a medium gray (`#64748B`), while upcoming text or "ghost" text uses a deep dimmed gray (`#334155`) to maintain visual hierarchy.

## Typography

This system uses a dual-font strategy:
1. **JetBrains Mono:** Used for the core typing experience and performance metrics. Its monospaced nature ensures character-by-character precision and a familiar environment for developers.
2. **Inter:** Used for all UI chrome, menus, and settings. This provides a polished, modern "App" feel that distinguishes the interface from the content.

Active text should use the `display-typing` scale with maximum contrast, while the "trail" of correctly typed words should shift to the Teal or Green primary colors at a slightly lower opacity.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for the main typing area to ensure the eyes don't have to travel across the entire width of large monitors. 

- **Typing Area:** Centered vertically and horizontally. Max-width of 800px.
- **Gutter:** 40px internal padding for the window to maintain the "frameless" aesthetic without content touching the edges.
- **Vertical Rhythm:** Content should feel airy. Use generous line-heights (1.5em) for the typing block to prevent visual crowding of the caret.
- **Stats Bar:** Positioned either at the absolute top or bottom, spanning the full width with minimal height, using `ui-label-caps` for labels.

## Elevation & Depth

To match a modern desktop OS feel, this system uses **Tonal Layers** combined with **Backdrop Blurs**.

- **Base Layer:** The deepest color (`#0F172A`).
- **Surface Layer:** For modals or pop-over settings, use `#1E293B` with a 1px subtle border (`#334155`) and a high-blur ambient shadow.
- **Glassmorphism:** Navigation bars or floating stat chips should use a semi-transparent version of the surface color (alpha 0.7) with a `blur(20px)` backdrop filter.
- **The Caret:** Should appear as a solid teal block or line with a soft outer glow (0px 0px 8px) in the primary color to ensure it is the most prominent element on screen.

## Shapes

The shape language is **Rounded**, leaning into a sophisticated desktop app aesthetic.
- **Standard UI Elements:** (Buttons, Inputs) use a 0.5rem (8px) radius.
- **Container Surfaces:** Use 1rem (16px) for larger cards or the main typing container background if it's visually separated from the window.
- **The Caret:** A sharp or slightly rounded (2px) vertical bar to emphasize precision.

## Components

### Buttons
- **Primary:** Background Teal (`#14B8A6`), Text Dark (`#0F172A`), Bold weight.
- **Ghost:** Border 1px (`#334155`), Text Secondary, transition to White on hover.

### Typing Caret
The "Heartbeat" of the app. A 2px wide vertical bar in Teal. It should have a smooth CSS transition for movement (linear or ease-out) to feel fluid rather than jumpy.

### Input Fields
Used primarily in settings. Subtle dark background (`#1E293B`), 1px border. Focus state should use a Teal ring with 0.25rem offset.

### Performance Chips
Small, rounded-pill containers for WPM (Words Per Minute) and Accuracy. Background should be a subtle tint of the primary color (Teal at 10% opacity) with the text in full-brightness Teal.

### Word Block
The main typing component.
- **Correct:** Green text.
- **Incorrect:** Red text with a subtle red underline.
- **Upcoming:** Dimmed gray.
- **Active:** White, bold.