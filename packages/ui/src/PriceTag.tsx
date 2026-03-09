interface PriceTagProps {
  price: number
  originalPrice?: number | undefined
  className?: string
}

const fmt = (n: number) => `₡${n.toLocaleString("es-CR")}`

export const PriceTag = ({
  price,
  originalPrice,
  className = "",
}: PriceTagProps) => (
  <div className={`flex items-baseline gap-3 ${className}`}>
    <span className="text-sm font-mono font-medium text-stone-900">
      {fmt(price)}
    </span>
    {originalPrice !== undefined && originalPrice > 0 && (
      <span className="text-sm font-mono text-stone-400 line-through">
        {fmt(originalPrice)}
      </span>
    )}
  </div>
)
