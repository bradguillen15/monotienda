// ─── Store Config ────────────────────────────────────────────

/** Colores del tema (estilo M3). Todas las claves opcionales; se fusionan con valores por defecto al aplicar. */
export interface StoreThemeColors {
  primary?: string
  onPrimary?: string
  primaryContainer?: string
  onPrimaryContainer?: string
  secondary?: string
  onSecondary?: string
  secondaryContainer?: string
  onSecondaryContainer?: string
  tertiary?: string
  onTertiary?: string
  tertiaryContainer?: string
  onTertiaryContainer?: string
  error?: string
  onError?: string
  errorContainer?: string
  onErrorContainer?: string
  surface?: string
  onSurface?: string
  surfaceDim?: string
  surfaceBright?: string
  surfaceContainerLowest?: string
  surfaceContainerLow?: string
  surfaceContainer?: string
  surfaceContainerHigh?: string
  surfaceContainerHighest?: string
  onSurfaceVariant?: string
  inverseSurface?: string
  inverseOnSurface?: string
  outline?: string
  outlineVariant?: string
}

/** Tipografía del proyecto. fontUrl suele ser la URL de Google Fonts. */
export interface StoreThemeTypography {
  bodyFont?: string
  displayFont?: string
  /** URL para cargar fuentes (ej. Google Fonts). Se inyecta como <link> al aplicar el tema. */
  fontUrl?: string
}

/** Tema por proyecto: colores y tipografía. Cada app define solo lo que quiere sobreescribir. */
export interface ThemeConfig {
  colors?: StoreThemeColors
  typography?: StoreThemeTypography
}

export interface StoreConfig {
  name: string
  tagline: string
  announcement?: string
  theme: ThemeConfig
  payments: {
    sinpeNumber: string
    sinpeAlias?: string
  }
  layout: {
    heroStyle: "banner" | "carousel" | "minimal"
    productsGrid: "2col" | "3col" | "4col"
    showAnnouncements: boolean
  }
}

// ─── Product ─────────────────────────────────────────────────
export interface ProductVariant {
  id: string
  label: string       // "Rojo / L"
  price?: number      // override si el precio cambia con la variante
  stock: number
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  /** Marca del producto para filtros en catálogo */
  brand?: string
  images: string[]
  badge?: "Oferta" | "Nuevo" | "Local" | "Destacado"
  isNew: boolean
  isFeatured: boolean
  variants?: ProductVariant[]
  stock: number
  sku?: string
  active: boolean
  createdAt: Date
}

// ─── Category ────────────────────────────────────────────────
export interface Category {
  id: string
  label: string
  emoji?: string
  image?: string
  parentId?: string   // para subcategorías
}

// ─── Cart ────────────────────────────────────────────────────
export interface CartItem {
  productId: string
  name: string
  price: number
  image: string
  qty: number
  variantId?: string
  variantLabel?: string
}

export interface Cart {
  items: CartItem[]
  couponCode?: string
  discount?: number
}

// ─── Order ───────────────────────────────────────────────────
export type OrderStatus =
  | "pending"       // esperando pago
  | "confirmed"     // pago confirmado
  | "preparing"     // en preparación
  | "shipped"       // enviado
  | "delivered"     // entregado
  | "cancelled"

export type PaymentMethod = "sinpe" | "stripe" | "cash"

export interface ShippingAddress {
  name: string
  phone: string
  province: string
  canton: string
  district: string
  address: string
  notes?: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  discount?: number
  status: OrderStatus
  paymentMethod: PaymentMethod
  paymentProof?: string   // URL comprobante SINPE
  shipping: ShippingAddress
  createdAt: Date
  updatedAt: Date
}

// ─── Promotions ──────────────────────────────────────────────
export interface Coupon {
  id: string
  code: string
  type: "percentage" | "fixed"
  value: number
  minPurchase?: number
  expiresAt?: Date
  active: boolean
  usageCount: number
  usageLimit?: number
}

export interface Announcement {
  id: string
  text: string
  active: boolean
  startsAt?: Date
  endsAt?: Date
}

// ─── User / Auth ─────────────────────────────────────────────
export type UserRole = "owner" | "employee" | "customer"

export interface AppUser {
  id: string
  email: string
  displayName?: string
  role: UserRole
  createdAt: Date
}

// ─── Shipping ────────────────────────────────────────────────
export interface ShippingZone {
  id: string
  name: string
  provinces: string[]
  price: number
  estimatedDays: number
  active: boolean
}
