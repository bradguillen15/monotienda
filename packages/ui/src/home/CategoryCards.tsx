import type { Category } from "@tienda/types"

interface CategoryCardsProps {
  categories: Category[]
  onSelect: (id: string) => void
  title?: string
}

export const CategoryCards = ({
  categories,
  onSelect,
  title = "Explorar",
}: CategoryCardsProps) => {
  const list = categories.filter((c) => c.id !== "all")

  return (
    <section className="py-10 md:py-16">
      <h2 className="mb-8 font-serif text-2xl font-light text-stone-900 md:text-3xl">
        {title}
      </h2>
      <div className="grid grid-cols-2 gap-px bg-stone-200 md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
        {list.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelect(cat.id)}
            className="group relative aspect-[4/5] cursor-pointer overflow-hidden border-0 bg-stone-50 p-0 text-left"
          >
            <img
              src={cat.image ?? ""}
              alt={cat.label}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <span className="text-sm font-medium uppercase tracking-widest text-white">
                {cat.label}
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
