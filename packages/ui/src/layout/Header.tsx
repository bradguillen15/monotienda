import { Link, useLocation } from "react-router-dom"

export interface NavLink {
  to: string
  label: string
}

interface HeaderProps {
  storeName: string
  navLinks: NavLink[]
  cartCount: number
  onCartClick: () => void
}

export const Header = ({
  storeName,
  navLinks,
  cartCount,
  onCartClick,
}: HeaderProps) => {
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50">
      <div className="mx-auto flex w-full max-w-screen-xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="font-serif text-xl tracking-tight text-stone-900 no-underline"
        >
          {storeName}
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map(({ to, label }) => {
            const active = location.pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={[
                  "rounded px-4 py-2 text-sm font-medium uppercase tracking-widest no-underline transition-colors duration-200",
                  active
                    ? "bg-stone-200 text-stone-900"
                    : "text-stone-500 hover:bg-stone-100 hover:text-stone-900",
                ].join(" ")}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={onCartClick}
          className="relative flex items-center gap-2 border-0 bg-transparent cursor-pointer text-stone-500 transition-colors hover:text-stone-900"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded bg-stone-900 text-[10px] font-medium text-stone-50">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
