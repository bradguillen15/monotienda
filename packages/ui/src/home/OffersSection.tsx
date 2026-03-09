import type { Product } from "@tienda/types"
import { ProductCard } from "../products/ProductCard"

interface OffersSectionProps {
  products: Product[]
  onAddToCart: (p: Product, qty?: number) => void
  title?: string
  viewAllLabel?: string
  onViewAll?: () => void
}

export const OffersSection = ({
  products,
  onAddToCart,
  title = "Ofertas",
  viewAllLabel = "Ver todas",
  onViewAll,
}: OffersSectionProps) => (
  <section className="border-y border-stone-200 bg-white py-10 md:py-16">
    <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <h2 className="font-serif text-2xl font-light text-stone-900 md:text-3xl">
          {title}
        </h2>
        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="min-h-[36px] border-0 bg-transparent py-2.5 px-4 text-xs font-mono uppercase tracking-widest text-stone-500 transition-colors hover:text-stone-900 cursor-pointer underline underline-offset-4"
          >
            {viewAllLabel}
          </button>
        )}
      </div>
      <div className="flex gap-6 overflow-x-auto pb-4">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAddToCart={onAddToCart}
            compact
          />
        ))}
      </div>
    </div>
  </section>
)
