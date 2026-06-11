/**
 * Design tokens from UI/ghost_type/DESIGN.md and UI/ghost_type_light/DESIGN.md
 * These are the single source of truth for all color, typography, and spacing values.
 */

export const darkTokens: Record<string, string> = {
  // Surfaces
  background: '#0e1513',
  surface: '#0e1513',
  surfaceDim: '#0e1513',
  surfaceBright: '#343b39',
  surfaceContainer: '#1a211f',
  surfaceContainerLow: '#161d1b',
  surfaceContainerLowest: '#090f0e',
  surfaceContainerHigh: '#252b2a',
  surfaceContainerHighest: '#2f3634',
  surfaceVariant: '#2f3634',

  // Primary
  primary: '#4fdbc8',
  primaryContainer: '#14b8a6',
  onPrimary: '#003731',
  onPrimaryContainer: '#00423b',

  // Secondary
  secondary: '#4edea3',
  secondaryContainer: '#00a572',
  onSecondary: '#003824',
  onSecondaryContainer: '#00311f',

  // Tertiary
  tertiary: '#ffb59e',
  tertiaryContainer: '#f38764',
  onTertiary: '#5e1800',
  onTertiaryContainer: '#6c2106',

  // Error
  error: '#ffb4ab',
  errorContainer: '#93000a',
  onError: '#690005',
  onErrorContainer: '#ffdad6',

  // Text
  onSurface: '#dde4e1',
  onSurfaceVariant: '#bbcac6',
  onBackground: '#dde4e1',

  // Outline
  outline: '#859490',
  outlineVariant: '#3c4947',

  // Inverse
  inverseSurface: '#dde4e1',
  inverseOnSurface: '#2b3230',
  inversePrimary: '#006b5f',
} as const;

export const lightTokens: Record<string, string> = {
  // Surfaces
  background: '#f9f9ff',
  surface: '#f9f9ff',
  surfaceDim: '#f9f9ff',
  surfaceBright: '#ffffff',
  surfaceContainer: '#ffffff',
  surfaceContainerLow: '#f5f5fa',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerHigh: '#eef0f7',
  surfaceContainerHighest: '#e8eaf1',
  surfaceVariant: '#dde4e1',

  // Primary
  primary: '#006b5f',
  primaryContainer: '#14b8a6',
  onPrimary: '#ffffff',
  onPrimaryContainer: '#00423b',

  // Secondary
  secondary: '#505f76',
  secondaryContainer: '#d3e4ff',
  onSecondary: '#ffffff',
  onSecondaryContainer: '#0e1d2f',

  // Tertiary
  tertiary: '#9b4426',
  tertiaryContainer: '#ffdbd0',
  onTertiary: '#ffffff',
  onTertiaryContainer: '#380e00',

  // Error
  error: '#ba1a1a',
  errorContainer: '#ffdad6',
  onError: '#ffffff',
  onErrorContainer: '#410002',

  // Text
  onSurface: '#1a1c1e',
  onSurfaceVariant: '#41484d',
  onBackground: '#1a1c1e',

  // Outline
  outline: '#727979',
  outlineVariant: '#c2c9c9',

  // Inverse
  inverseSurface: '#2f3033',
  inverseOnSurface: '#f1f0f4',
  inversePrimary: '#4fdbc8',
} as const;

export type ThemeTokens = Record<string, string>;
