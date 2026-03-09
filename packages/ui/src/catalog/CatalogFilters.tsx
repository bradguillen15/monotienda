import { useState, useMemo, useEffect } from "react"
import type { Category } from "@tienda/types"

export interface CatalogFiltersProps {
  categories: Category[]
  selectedCategoryId: string
  onSelectCategory: (id: string) => void
  brands: readonly string[]
  selectedBrands: string[]
  onToggleBrand: (brand: string) => void
  priceMin: string
  priceMax: string
  onPriceMinChange: (value: string) => void
  onPriceMaxChange: (value: string) => void
  onClearFilters: () => void
  hasActiveFilters: boolean
  labels?: {
    categories?: string
    price?: string
    brand?: string
    clearFilters?: string
    all?: string
  }
}

function useCategoryTree(cats: Category[]) {
  return useMemo(() => {
    const roots = cats.filter((c) => c.id !== "all" && !c.parentId)
    const byParent = new Map<string, Category[]>()
    cats.forEach((c) => {
      if (c.parentId) {
        const list = byParent.get(c.parentId) ?? []
        list.push(c)
        byParent.set(c.parentId, list)
      }
    })
    return { roots, byParent }
  }, [cats])
}

export function CatalogFilters({
  categories,
  selectedCategoryId,
  onSelectCategory,
  brands,
  selectedBrands,
  onToggleBrand,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  onClearFilters,
  hasActiveFilters,
  labels = {},
}: CatalogFiltersProps) {
  const [expandedParents, setExpandedParents] = useState<Set<string>>(new Set())
  const { roots, byParent } = useCategoryTree(categories)

  const lab = {
    categories: labels.categories ?? "Categorias",
    price: labels.price ?? "Precio",
    brand: labels.brand ?? "Marca",
    clearFilters: labels.clearFilters ?? "Limpiar filtros",
    all: labels.all ?? "Todo",
  }

  useEffect(() => {
    const cat = categories.find((c) => c.id === selectedCategoryId)
    if (cat?.parentId) {
      setExpandedParents((prev) => new Set(prev).add(cat.parentId!))
    }
  }, [selectedCategoryId, categories])

  const toggleParent = (parentId: string) => {
    setExpandedParents((prev) => {
      const next = new Set(prev)
      if (next.has(parentId)) next.delete(parentId)
      else next.add(parentId)
      return next
    })
  }

  // Estilos para categorias padre — prominentes
  const parentBase =
    "flex min-h-[40px] w-full items-center justify-between gap-2 rounded border-0 py-1.5 px-3 text-left text-sm font-medium transition-colors cursor-pointer"
  const parentActive = "bg-stone-200 text-stone-900"
  const parentInactive = "bg-transparent text-stone-700 hover:bg-stone-100 hover:text-stone-900"

  // Estilos para subcategorias — mas sutiles (xs, lighter color)
  const childBase =
    "flex min-h-[32px] w-full items-center gap-2 rounded border-0 py-1 px-3 text-left text-xs font-normal transition-colors cursor-pointer"
  const childActive = "bg-stone-100 text-stone-900"
  const childInactive = "bg-transparent text-stone-500 hover:bg-stone-50 hover:text-stone-700"

  return (
    <aside
      className="sticky top-20 h-fit w-full"
      aria-label={lab.categories}
    >
      {/* Categorias */}
      <div className="mb-6">
        <h3 className="mb-3 text-[10px] font-mono uppercase tracking-widest text-stone-400">
          {lab.categories}
        </h3>
        <nav className="flex flex-col gap-0.5">
          {/* Boton "Todo" */}
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={`${parentBase} ${selectedCategoryId === "all" ? parentActive : parentInactive}`}
          >
            <span className="flex items-center gap-2">
              <span className="text-base leading-none" aria-hidden>🛍️</span>
              <span>{lab.all}</span>
            </span>
          </button>

          {roots.map((root) => {
            const children = byParent.get(root.id) ?? []
            const hasChildren = children.length > 0
            const isExpanded = expandedParents.has(root.id)
            const isActive = selectedCategoryId === root.id

            return (
              <div key={root.id} className="flex flex-col gap-0.5">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(root.id)
                    if (hasChildren) toggleParent(root.id)
                  }}
                  aria-expanded={hasChildren ? isExpanded : undefined}
                  className={`${parentBase} ${isActive ? parentActive : parentInactive}`}
                >
                  <span className="flex items-center gap-2">
                    {root.emoji != null && (
                      <span className="text-base leading-none" aria-hidden>
                        {root.emoji}
                      </span>
                    )}
                    <span>{root.label}</span>
                  </span>
                  {hasChildren && (
                    <svg
                      className={`h-3 w-3 shrink-0 text-stone-400 transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
                    </svg>
                  )}
                </button>

                {hasChildren && isExpanded && (
                  <div className="ml-4 flex flex-col gap-0.5 border-l border-stone-200 pl-2 pb-1">
                    {children.map((sub) => {
                      const subActive = selectedCategoryId === sub.id
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => onSelectCategory(sub.id)}
                          className={`${childBase} ${subActive ? childActive : childInactive}`}
                        >
                          {sub.emoji != null && (
                            <span className="text-sm leading-none" aria-hidden>
                              {sub.emoji}
                            </span>
                          )}
                          <span>{sub.label}</span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </div>

      {/* Precio */}
      <div className="border-t border-stone-200 pt-5">
        <h3 className="mb-3 text-[10px] font-mono uppercase tracking-widest text-stone-400">
          {lab.price}
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            min={0}
            value={priceMin}
            onChange={(e) => onPriceMinChange(e.target.value)}
            className="h-9 w-24 border-b border-stone-300 bg-transparent px-2 py-1 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none transition-colors"
            aria-label="Precio minimo"
          />
          <span className="text-stone-400" aria-hidden>–</span>
          <input
            type="number"
            placeholder="Max"
            min={0}
            value={priceMax}
            onChange={(e) => onPriceMaxChange(e.target.value)}
            className="h-9 w-24 border-b border-stone-300 bg-transparent px-2 py-1 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none transition-colors"
            aria-label="Precio maximo"
          />
        </div>
      </div>

      {/* Marca */}
      <div className="border-t border-stone-200 pt-5 mt-5">
        <h3 className="mb-3 text-[10px] font-mono uppercase tracking-widest text-stone-400">
          {lab.brand}
        </h3>
        <div className="flex flex-col gap-0.5">
          {brands.map((brand) => {
            const checked = selectedBrands.includes(brand)
            return (
              <label
                key={brand}
                className="flex min-h-[36px] cursor-pointer items-center gap-3 rounded py-1.5 pl-3 pr-4 hover:bg-stone-50 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleBrand(brand)}
                  className="h-3.5 w-3.5 rounded border-stone-300 text-accent"
                />
                <span className="text-sm text-stone-700">{brand}</span>
              </label>
            )
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-5 w-full rounded border border-stone-300 py-2 text-xs font-mono uppercase tracking-widest text-stone-500 hover:border-stone-500 hover:text-stone-900 cursor-pointer transition-colors"
        >
          {lab.clearFilters}
        </button>
      )}
    </aside>
  )
}
