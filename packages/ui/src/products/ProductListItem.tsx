import { useState } from "react"
import type { Product } from "@tienda/types"
import { getDiscountPercent } from "@tienda/core"
import { PriceTag } from "../PriceTag"

export interface ProductListItemLabels {
  add?: string
  added?: string
}

interface ProductListItemProps {
  product: Product
  onAddToCart: (product: Product, qty?: number) => void
  maxQty?: number
  feedbackMs?: number
  labels?: ProductListItemLabels
}

export const ProductListItem = ({
  product,
  onAddToCart,
  maxQty = 99,
  feedbackMs = 1200,
  labels,
}: ProductListItemProps) => {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const discount = getDiscountPercent(product)
  const cap = Math.min(maxQty, product.stock ?? maxQty)

  const addLabel = labels?.add ?? "Agregar"
  const addedLabel = labels?.added ?? "Listo"

  const handleAdd = () => {
    onAddToCart(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), feedbackMs)
  }

  return (
    <div className="group grid grid-cols-[120px_1fr_auto] items-center gap-6 border-b border-stone-200 py-6">
      <div className="relative aspect-square overflow-hidden bg-stone-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover"
        />
        {product.badge && (
          <span className="absolute left-2 top-2 bg-white px-2 py-1 text-[9px] font-mono uppercase tracking-widest text-stone-600">
            {product.badge === "Oferta" && discount !== null
              ? `-${discount}%`
              : product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">
          {product.category}
        </p>
        <h3 className="text-sm font-medium text-stone-900">{product.name}</h3>
        <p className="text-xs leading-relaxed text-stone-500 line-clamp-2">
          {product.description}
        </p>
      </div>

      <div className="flex flex-col items-end gap-3">
        <PriceTag
          price={product.price}
          originalPrice={product.originalPrice}
        />
        <div className="flex items-center gap-2">
          <div className="flex items-center border border-stone-300">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="h-9 w-9 flex items-center justify-center text-sm border-0 bg-transparent text-stone-500 hover:text-stone-900 cursor-pointer disabled:opacity-40"
              aria-label="Menos"
              disabled={quantity <= 1}
            >
              −
            </button>
            <span className="min-w-[2.5ch] text-center text-sm font-mono">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(cap, q + 1))}
              className="h-9 w-9 flex items-center justify-center text-sm border-0 bg-transparent text-stone-500 hover:text-stone-900 cursor-pointer disabled:opacity-40"
              aria-label="Más"
              disabled={quantity >= cap}
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className={[
              "min-h-[36px] py-2.5 px-4 text-xs font-mono uppercase tracking-widest transition-colors duration-200 cursor-pointer rounded",
              added
                ? "bg-accent text-white border-0"
                : "border border-stone-300 bg-transparent text-stone-600 hover:border-stone-500 hover:text-stone-900",
            ].join(" ")}
          >
            {added ? addedLabel : addLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
