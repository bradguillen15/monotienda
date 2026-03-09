import type { Product, Category } from "@tienda/types"

export const getDiscountPercent = (product: Product): number | null => {
  if (!product.originalPrice) return null
  return Math.round((1 - product.price / product.originalPrice) * 100)
}

export const isOnSale = (product: Product): boolean =>
  product.originalPrice !== undefined && product.originalPrice > product.price

export const isInStock = (product: Product): boolean =>
  product.stock > 0 && product.active

/** IDs de categoría que aplican (la dada + todas las hijas si es padre) */
function getCategoryIdsForFilter(categoryId: string, categories: Category[]): Set<string> {
  if (categoryId === "all") return new Set()
  const ids = new Set<string>([categoryId])
  categories.filter(c => c.parentId === categoryId).forEach(c => ids.add(c.id))
  return ids
}

export const filterByCategory = (
  products: Product[],
  categoryId: string,
  categories: Category[] = []
): Product[] => {
  if (categoryId === "all") return products
  const ids = getCategoryIdsForFilter(categoryId, categories)
  return products.filter(p => ids.has(p.category))
}

export const filterByPriceRange = (
  products: Product[],
  min?: number,
  max?: number
): Product[] => {
  if (min == null && max == null) return products
  return products.filter(p => {
    if (min != null && p.price < min) return false
    if (max != null && p.price > max) return false
    return true
  })
}

export const filterByBrands = (
  products: Product[],
  brands: string[]
): Product[] => {
  if (brands.length === 0) return products
  const set = new Set(brands)
  return products.filter(p => p.brand != null && set.has(p.brand))
}

export type SortOption = "default" | "price-asc" | "price-desc" | "new"

export const sortProducts = (products: Product[], sort: SortOption): Product[] => {
  const copy = [...products]
  switch (sort) {
    case "price-asc":  return copy.sort((a, b) => a.price - b.price)
    case "price-desc": return copy.sort((a, b) => b.price - a.price)
    case "new":        return copy.sort((a, b) => Number(b.isNew) - Number(a.isNew))
    default:           return copy
  }
}
