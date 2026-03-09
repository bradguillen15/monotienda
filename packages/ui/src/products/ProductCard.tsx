import { useState } from "react"
import type { Product } from "@tienda/types"
import { getDiscountPercent } from "@tienda/core"
import { PriceTag } from "../PriceTag"

export interface ProductCardLabels {
  add?: string
  added?: string
}

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product, qty?: number) => void
  compact?: boolean
  maxQty?: number
  feedbackMs?: number
  labels?: ProductCardLabels
}

export const ProductCard = ({
  product,
  onAddToCart,
  compact = false,
  maxQty = 99,
  feedbackMs = 1200,
  labels,
}: ProductCardProps) => {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const discount = getDiscountPercent(product)
  const cap = Math.min(maxQty, product.stock ?? maxQty)

  const addLabel = labels?.add ?? "Agregar"
  const addedLabel = labels?.added ?? "Agregado"

  const handleAdd = () => {
    onAddToCart(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), feedbackMs)
  }

  return (
    <div
      className={[
        "group cursor-pointer",
        compact ? "w-[240px] shrink-0" : "",
      ].join(" ")}
    >
      {/* Imagen */}
      <div
        className={[
          "relative overflow-hidden bg-stone-100 mb-4",
          compact ? "aspect-square" : "aspect-[3/4]",
        ].join(" ")}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-widest px-2 py-1 bg-white text-stone-600">
            {product.badge === "Oferta" && discount !== null
              ? `-${discount}%`
              : product.badge}
          </span>
        )}

        {/* Add row — aparece en hover o al agregar */}
        <div
          className={[
            "absolute bottom-0 left-0 right-0 flex items-center justify-between gap-2 bg-stone-900/90 px-3 py-2 text-stone-50 transition-all duration-300",
            added
              ? "translate-y-0"
              : "translate-y-full group-hover:translate-y-0",
          ].join(" ")}
        >
          <div className="flex items-center border border-stone-500">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setQuantity((q) => Math.max(1, q - 1))
              }}
              className="h-8 w-8 flex items-center justify-center text-sm border-0 bg-transparent cursor-pointer text-stone-300 hover:text-stone-50 disabled:opacity-40"
              aria-label="Menos"
              disabled={quantity <= 1}
            >
              −
            </button>
            <span className="min-w-[2ch] text-center text-xs font-mono">
              {quantity}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setQuantity((q) => Math.min(cap, q + 1))
              }}
              className="h-8 w-8 flex items-center justify-center text-sm border-0 bg-transparent cursor-pointer text-stone-300 hover:text-stone-50 disabled:opacity-40"
              aria-label="Más"
              disabled={quantity >= cap}
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleAdd()
            }}
            className={[
              "min-h-[36px] py-2 px-4 text-xs font-mono uppercase tracking-widest border-0 cursor-pointer transition-colors duration-200",
              added
                ? "bg-accent text-white"
                : "bg-stone-100 text-stone-900 hover:bg-stone-200",
            ].join(" ")}
          >
            {added ? addedLabel : addLabel}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-1">
        <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">
          {product.category}
        </p>
        <h3 className="text-sm text-stone-900 font-medium leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center gap-3 pt-1">
          <PriceTag
            price={product.price}
            originalPrice={product.originalPrice}
            className="mt-0"
          />
        </div>
      </div>
    </div>
  )
}
