import type { ThemeConfig, StoreThemeColors, StoreThemeTypography } from "@tienda/types"
import { defaultThemeColors } from "./defaultTheme"
import { defaultThemeTypography } from "./defaultTheme"

function camelToKebab(s: string): string {
  return s.replace(/([A-Z])/g, "-$1").toLowerCase().replace(/^-/, "")
}

function applyColors(colors: StoreThemeColors): void {
  const merged = { ...defaultThemeColors, ...colors }
  const root = document.documentElement
  for (const [key, value] of Object.entries(merged)) {
    if (value != null) root.style.setProperty(`--store-${camelToKebab(key)}`, value)
  }
}

function applyTypography(typography: StoreThemeTypography): void {
  const merged = { ...defaultThemeTypography, ...typography }
  const root = document.documentElement
  root.style.setProperty("--store-font-body", merged.bodyFont)
  root.style.setProperty("--store-font-display", merged.displayFont)

  if (merged.fontUrl) {
    const existing = document.getElementById("store-theme-fonts")
    if (existing) existing.remove()

    const link = document.createElement("link")
    link.id = "store-theme-fonts"
    link.rel = "stylesheet"
    link.href = merged.fontUrl
    document.head.appendChild(link)
  }
}

/**
 * Aplica el tema de la tienda (colores y tipografía) al documento.
 * Fusiona con los valores por defecto; cada proyecto solo define lo que quiere cambiar.
 */
export function applyStoreTheme(config: ThemeConfig): void {
  applyColors(config?.colors ? { ...defaultThemeColors, ...config.colors } : defaultThemeColors)
  applyTypography(config?.typography ? { ...defaultThemeTypography, ...config.typography } : defaultThemeTypography)
}
