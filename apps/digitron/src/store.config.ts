import type { StoreConfig } from "@tienda/types"

export const storeConfig: StoreConfig = {
  name: "Digitron",
  tagline: "Reparación y mantenimiento de equipo electrónico",
  announcement: "📍 Alajuela, Costa Rica  ·  Diagnóstico gratuito",

  theme: {
    colors: {
      surface: "#0f172a",
      onSurface: "#f1f5f9",
      primary: "#3b82f6",
      onPrimary: "#ffffff",
      primaryContainer: "#1d4ed8",
    },
    typography: {
      bodyFont: '"Space Grotesk", system-ui, sans-serif',
      displayFont: '"Space Grotesk", system-ui, sans-serif',
      fontUrl:
        "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
    },
  },

  payments: {
    sinpeNumber: "8888-8888",
    sinpeAlias: "Digitron",
  },

  layout: {
    heroStyle: "banner",
    productsGrid: "3col",
    showAnnouncements: true,
  },
}
