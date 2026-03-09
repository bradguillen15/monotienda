import type { Category } from "@tienda/types"

export const useCategories = (categories: Category[]) => ({
  categories,
  isLoading: false,
  error: null,
})
