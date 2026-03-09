import type { StoreThemeColors, StoreThemeTypography } from "@tienda/types"

/** Paleta por defecto — minimalista premium (stone + un acento dorado). */
export const defaultThemeColors: Required<StoreThemeColors> = {
  primary: "#C8973A",
  onPrimary: "#FFFFFF",
  primaryContainer: "#F5EDD6",
  onPrimaryContainer: "#1C1917",
  secondary: "#57534E",
  onSecondary: "#FFFFFF",
  secondaryContainer: "#E7E5E4",
  onSecondaryContainer: "#1C1917",
  tertiary: "#57534E",
  onTertiary: "#FFFFFF",
  tertiaryContainer: "#F5F5F4",
  onTertiaryContainer: "#1C1917",
  error: "#BA1A1A",
  onError: "#FFFFFF",
  errorContainer: "#F5F5F4",
  onErrorContainer: "#410002",
  surface: "#FAFAF9",
  onSurface: "#1C1917",
  surfaceDim: "#D6D3D1",
  surfaceBright: "#FAFAF9",
  surfaceContainerLowest: "#FFFFFF",
  surfaceContainerLow: "#F5F5F4",
  surfaceContainer: "#F5F5F4",
  surfaceContainerHigh: "#E7E5E4",
  surfaceContainerHighest: "#E7E5E4",
  onSurfaceVariant: "#57534E",
  inverseSurface: "#1C1917",
  inverseOnSurface: "#FAFAF9",
  outline: "#A8A29E",
  outlineVariant: "#E7E5E4",
}

/** Tipografía por defecto — serif para títulos, mono para cuerpo/UI. */
export const defaultThemeTypography: Required<StoreThemeTypography> = {
  bodyFont: '"DM Mono", monospace',
  displayFont: '"Fraunces", Georgia, serif',
  fontUrl:
    "https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300&display=swap",
}
