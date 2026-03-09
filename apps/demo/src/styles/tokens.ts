/**
 * Spacing tokens — use for layout calculations or when you need numeric values.
 * For CSS/Tailwind, use the same values via var(--space-*) from tokens.css.
 */
export const SPACE = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 48,
  "2xl": 80,
} as const

export type SpaceToken = keyof typeof SPACE
