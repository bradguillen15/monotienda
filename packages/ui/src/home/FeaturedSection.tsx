import type { Product } from "@tienda/types"
import { ProductCard } from "../products/ProductCard"

interface FeaturedSectionProps {
  products: Product[]
  onAddToCart: (p: Product, qty?: number) => void
  title?: string
}

export const FeaturedSection = ({
  products,
  onAddToCart,
  title = "Destacados",
}: FeaturedSectionProps) => (
  <section className="py-10 md:py-16">
    <h2 className="mb-8 font-serif text-2xl font-light text-stone-900 md:text-3xl">
      {title}
    </h2>
    <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
      ))}
    </div>
  </section>
)
