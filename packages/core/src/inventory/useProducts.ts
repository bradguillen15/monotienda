import type { Product } from "@tienda/types"
import type { Category } from "@tienda/types"
import {
  filterByCategory,
  filterByPriceRange,
  filterByBrands,
  sortProducts,
  type SortOption,
} from "./productUtils"

export type { SortOption } from "./productUtils"

export interface UseProductsOptions {
  category?: string
  categories?: Category[]
  sort?: SortOption
  featuredOnly?: boolean
  onSaleOnly?: boolean
  priceMin?: number
  priceMax?: number
  brands?: string[]
}

interface UseProductsResult {
  products: Product[]
  isLoading: boolean
  error: Error | null
}

export const useProducts = (
  allProducts: Product[],
  options: UseProductsOptions = {}
): UseProductsResult => {
  const {
    category = "all",
    categories = [],
    sort = "default",
    featuredOnly,
    onSaleOnly,
    priceMin,
    priceMax,
    brands = [],
  } = options

  let result = filterByCategory(allProducts, category, categories)
  result = filterByPriceRange(result, priceMin, priceMax)
  result = filterByBrands(result, brands)

  if (featuredOnly) result = result.filter(p => p.isFeatured)
  if (onSaleOnly) result = result.filter(p => p.originalPrice !== undefined)

  result = sortProducts(result, sort)

  return { products: result, isLoading: false, error: null }
}
