import { useNavigate } from "react-router-dom"
import { useProducts } from "@tienda/core"
import type { useCart } from "@tienda/core"
import {
  HeroCarousel,
  CategoryCards,
  OffersSection,
  FeaturedSection,
} from "@tienda/ui"
import type { HeroSlide } from "@tienda/ui"
import { storeConfig } from "@/store.config"
import { products, categories } from "@/data/mockData"

const heroSlides: Omit<HeroSlide, "onCtaClick">[] = [
  {
    title: "Nueva temporada",
    subtitle:
      "Descubri nuestra seleccion curada de productos esenciales",
    ctaText: "Explorar",
    imageUrl:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=900&fit=crop",
  },
  {
    title: "Ofertas seleccionadas",
    subtitle:
      "Articulos destacados con hasta 30% de descuento",
    ctaText: "Ver ofertas",
    imageUrl:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&h=900&fit=crop",
  },
  {
    title: "Lo nuestro",
    subtitle:
      "Productos locales con calidad artesanal",
    ctaText: "Descubrir",
    imageUrl:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&h=900&fit=crop",
  },
]

interface HomePageProps {
  cart: ReturnType<typeof useCart>
}

export const HomePage = ({ cart }: HomePageProps) => {
  const navigate = useNavigate()
  const { products: onSale } = useProducts(products, { onSaleOnly: true })
  const { products: featured } = useProducts(products, { featuredOnly: true })

  const slidesWithNav: HeroSlide[] = heroSlides.map((s, i) => {
    if (i === 0) return { ...s, onCtaClick: () => navigate("/tienda") }
    if (i === 1) return { ...s, onCtaClick: () => navigate("/ofertas") }
    return { ...s, onCtaClick: () => navigate("/tienda") }
  })

  return (
    <>
      {/* Hero — full-width, sin contenedor */}
      <HeroCarousel storeName={storeConfig.name} slides={slidesWithNav} />

      {/* Categorias */}
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <CategoryCards
          categories={categories.filter((c) => c.id !== "all" && !c.parentId)}
          onSelect={(id) => navigate(`/tienda?cat=${id}`)}
        />
      </div>

      {/* Ofertas — tiene su propio padding interno para que border-y sea full-width */}
      <OffersSection
        products={onSale}
        onAddToCart={cart.addItem}
        onViewAll={() => navigate("/ofertas")}
      />

      {/* Destacados */}
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <FeaturedSection products={featured} onAddToCart={cart.addItem} />
      </div>
    </>
  )
}
