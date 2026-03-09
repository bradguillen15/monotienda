import { useState, useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import { useProducts, type SortOption } from "@tienda/core"
import { ProductListItem, CatalogFilters } from "@tienda/ui"
import type { useCart } from "@tienda/core"
import { products, categories, brands } from "@/data/mockData"

interface CatalogPageProps {
  cart: ReturnType<typeof useCart>
  initialFilter?: "onSale"
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Relevancia" },
  { value: "price-asc", label: "Menor precio" },
  { value: "price-desc", label: "Mayor precio" },
  { value: "new", label: "Más recientes" },
]

export const CatalogPage = ({ cart, initialFilter }: CatalogPageProps) => {
  const [searchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("cat") ?? "all"
  )
  const [sort, setSort] = useState<SortOption>("default")
  const [priceMin, setPriceMin] = useState<string>("")
  const [priceMax, setPriceMax] = useState<string>("")
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])

  const filterOptions = useMemo(() => {
    const opts: Parameters<typeof useProducts>[1] = {
      category: selectedCategory,
      categories,
      sort,
      onSaleOnly: initialFilter === "onSale",
    }
    if (priceMin !== "") opts.priceMin = Number(priceMin)
    if (priceMax !== "") opts.priceMax = Number(priceMax)
    if (selectedBrands.length > 0) opts.brands = selectedBrands
    return opts
  }, [
    selectedCategory,
    categories,
    sort,
    initialFilter,
    priceMin,
    priceMax,
    selectedBrands,
  ])

  const { products: filtered } = useProducts(products, filterOptions)

  const currentCategoryLabel =
    categories.find((c) => c.id === selectedCategory)?.label ??
    "Todos los productos"

  const clearFilters = () => {
    setPriceMin("")
    setPriceMax("")
    setSelectedBrands([])
  }

  const hasActiveFilters =
    priceMin !== "" || priceMax !== "" || selectedBrands.length > 0

  return (
    <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
      <div className="flex gap-8 py-12 lg:py-16">
        {/* Sidebar izquierdo — filtros */}
        <aside className="hidden w-56 shrink-0 lg:block xl:w-64">
          <CatalogFilters
            categories={categories}
            selectedCategoryId={selectedCategory}
            onSelectCategory={setSelectedCategory}
            brands={brands}
            selectedBrands={selectedBrands}
            onToggleBrand={(brand) =>
              setSelectedBrands((prev) =>
                prev.includes(brand)
                  ? prev.filter((b) => b !== brand)
                  : [...prev, brand]
              )
            }
            priceMin={priceMin}
            priceMax={priceMax}
            onPriceMinChange={setPriceMin}
            onPriceMaxChange={setPriceMax}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </aside>

        {/* Contenido principal */}
        <div className="min-w-0 flex-1">
          {/* Header de la pagina */}
          <div className="mb-8 border-b border-stone-200 pb-6">
            <h1 className="font-serif text-3xl font-light text-stone-900 sm:text-4xl">
              {currentCategoryLabel}
            </h1>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-stone-400">
                {filtered.length} {filtered.length === 1 ? "producto" : "productos"}
              </span>
              <div className="flex items-center gap-3">
                <label
                  htmlFor="sort-select"
                  className="text-[10px] font-mono uppercase tracking-widest text-stone-400"
                >
                  Ordenar por
                </label>
                <div className="relative">
                  <select
                    id="sort-select"
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortOption)}
                    className="appearance-none border-b border-stone-300 bg-transparent py-1 pl-1 pr-7 text-sm text-stone-900 focus:border-stone-900 focus:outline-none cursor-pointer"
                  >
                    {SORT_OPTIONS.map(({ value, label }) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                  <svg
                    className="pointer-events-none absolute right-1 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Lista de productos */}
          <div className="flex flex-col">
            {filtered.map((p) => (
              <ProductListItem
                key={p.id}
                product={p}
                onAddToCart={cart.addItem}
              />
            ))}
            {filtered.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-sm text-stone-400">No se encontraron productos con estos filtros.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
