import type { ReactNode } from "react"

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: "filled" | "tonal" | "outlined" | "text"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
  fullWidth?: boolean
  className?: string
}

const sizeClasses = {
  sm: "min-h-[36px] py-2.5 px-4 text-xs",
  md: "min-h-[40px] py-2.5 px-5 text-sm",
  lg: "min-h-[48px] py-3 px-6 text-sm",
}

const variantClasses = {
  filled:
    "bg-accent text-white rounded hover:bg-accent-dark transition-colors duration-200",
  tonal:
    "bg-stone-200 text-stone-900 rounded hover:bg-stone-300 transition-colors duration-200",
  outlined:
    "border border-stone-300 text-stone-600 rounded hover:border-stone-500 hover:text-stone-900 transition-colors duration-200 bg-transparent",
  text:
    "bg-transparent text-stone-500 hover:text-stone-900 underline-offset-4 hover:underline transition-colors duration-200",
}

export const Button = ({
  children,
  onClick,
  variant = "filled",
  size = "md",
  disabled = false,
  fullWidth = false,
  className = "",
}: ButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={[
      "inline-flex items-center justify-center font-medium uppercase tracking-widest border-0 cursor-pointer",
      sizeClasses[size],
      variantClasses[variant],
      fullWidth ? "w-full" : "",
      disabled ? "opacity-40 pointer-events-none" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ")}
  >
    {children}
  </button>
)
