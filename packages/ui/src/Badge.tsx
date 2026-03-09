import type { ReactNode } from "react"

type BadgeVariant = "primary" | "secondary" | "tertiary" | "error"

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: "bg-stone-100 text-stone-600",
  secondary: "bg-stone-200 text-stone-700",
  tertiary: "bg-accent-light text-stone-700",
  error: "bg-stone-200 text-stone-700",
}

export const Badge = ({
  children,
  variant = "primary",
  className = "",
}: BadgeProps) => (
  <span
    className={[
      "inline-flex items-center rounded px-2 py-1 text-[10px] font-mono uppercase tracking-widest",
      variantClasses[variant],
      className,
    ].join(" ")}
  >
    {children}
  </span>
)
