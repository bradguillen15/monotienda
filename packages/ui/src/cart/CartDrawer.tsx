import type { ReactNode } from "react"
import type { CartItem } from "@tienda/types"
import { formatPrice as defaultFormatPrice } from "@tienda/core"

export interface CartDrawerLabels {
  title?: string
  empty?: string
  remove?: string
  checkout?: string
  total?: string
  closeAriaLabel?: string
}

interface CartDrawerProps {
  items: CartItem[]
  total: number
  onClose: () => void
  onUpdateQty: (productId: string, qty: number) => void
  onRemove: (productId: string) => void
  paymentMessage?: ReactNode
  labels?: CartDrawerLabels
  formatPrice?: (amount: number) => string
}

export const CartDrawer = ({
  items,
  total,
  onClose,
  onUpdateQty,
  onRemove,
  paymentMessage,
  labels,
  formatPrice = defaultFormatPrice,
}: CartDrawerProps) => {
  const t = {
    title: labels?.title ?? "Carrito",
    empty: labels?.empty ?? "Tu carrito está vacío",
    remove: labels?.remove ?? "Quitar",
    checkout: labels?.checkout ?? "Proceder al pago",
    total: labels?.total ?? "Total",
    closeAriaLabel: labels?.closeAriaLabel ?? "Cerrar",
  }

  return (
    <>
      {/* Scrim */}
      <div
        role="button"
        tabIndex={0}
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        className="fixed inset-0 z-[200] bg-stone-900/20"
        aria-label={t.closeAriaLabel}
      />

      {/* Drawer */}
      <aside className="fixed bottom-0 right-0 top-0 z-[201] flex w-[420px] flex-col bg-stone-50 border-l border-stone-200">
        <div className="flex items-center justify-between px-6 py-6">
          <h2 className="font-serif text-xl text-stone-900">{t.title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center border-0 bg-transparent cursor-pointer text-stone-500 transition-colors hover:text-stone-900"
            aria-label={t.closeAriaLabel}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="mt-24 text-center">
              <p className="text-sm text-stone-500">{t.empty}</p>
            </div>
          ) : (
            <div className="flex flex-col">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="grid grid-cols-[72px_1fr_auto] items-start gap-4 border-b border-stone-200 py-6"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-[72px] w-[72px] object-cover bg-stone-100"
                  />
                  <div className="flex flex-col gap-2">
                    <span className="text-sm text-stone-900">{item.name}</span>
                    <span className="text-sm font-mono font-medium text-stone-900">
                      {formatPrice(item.price)}
                    </span>
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.productId, item.qty - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-transparent text-xs text-stone-500 transition-colors hover:border-stone-600 hover:text-stone-900 cursor-pointer"
                        aria-label="Restar"
                      >
                        −
                      </button>
                      <span className="min-w-[16px] text-center text-sm font-mono">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.productId, item.qty + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-transparent text-xs text-stone-500 transition-colors hover:border-stone-600 hover:text-stone-900 cursor-pointer"
                        aria-label="Sumar"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.productId)}
                    className="border-0 bg-transparent cursor-pointer text-stone-400 text-xs transition-colors hover:text-stone-900 underline underline-offset-2"
                    aria-label={t.remove}
                  >
                    {t.remove}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-stone-200 px-6 py-6">
            <div className="mb-5 flex items-baseline justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400">
                {t.total}
              </span>
              <span className="font-mono text-xl font-medium text-stone-900">
                {formatPrice(total)}
              </span>
            </div>
            {paymentMessage && (
              <div className="mb-4 border-b border-stone-200 pb-4 text-xs leading-relaxed text-stone-500">
                {paymentMessage}
              </div>
            )}
            <button
              type="button"
              className="w-full min-h-[44px] rounded bg-stone-900 py-2.5 px-4 text-xs font-mono font-medium uppercase tracking-widest text-stone-50 transition-colors hover:bg-stone-800 border-0 cursor-pointer"
            >
              {t.checkout}
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
