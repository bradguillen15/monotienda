import type { StoreConfig } from "@tienda/types"

export const storeConfig: StoreConfig = {
  name: "Mercado Vargas",
  tagline: "Todo lo que necesitás, cerca de vos",
  announcement: "🎉 Envío gratis en compras mayores a ₡15,000 esta semana",

  theme: {
    colors: {
      // Sobrescribir solo lo que quieras; el resto usa valores por defecto.
      // primary: "#C8473A",
      // surface: "#FFFBF5",
    },
    typography: {
      bodyFont: '"Inter", system-ui, sans-serif',
      displayFont: '"DM Serif Display", Georgia, serif',
      fontUrl:
        "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@300;400;500;600&display=swap",
    },
  },

  payments: {
    sinpeNumber: "8888-8888",
    sinpeAlias: "MercadoVargas",
  },

  layout: {
    heroStyle: "carousel",
    productsGrid: "3col",
    showAnnouncements: true,
  },
}
