import type { Cart, CartItem, Product } from "@tienda/types"

export const formatPrice = (
  amount: number,
  opts?: { locale?: string; symbol?: string }
): string => {
  const locale = opts?.locale ?? "es-CR"
  const symbol = opts?.symbol ?? "₡"
  return `${symbol}${amount.toLocaleString(locale)}`
}

export const calcCartTotal = (items: CartItem[]): number =>
  items.reduce((sum, item) => sum + item.price * item.qty, 0)

export const calcCartCount = (items: CartItem[]): number =>
  items.reduce((sum, item) => sum + item.qty, 0)

export const addItemToCart = (cart: Cart, product: Product, qty = 1): Cart => {
  const existing = cart.items.find(i => i.productId === product.id)
  if (existing) {
    return {
      ...cart,
      items: cart.items.map(i =>
        i.productId === product.id ? { ...i, qty: i.qty + qty } : i
      ),
    }
  }
  const newItem: CartItem = {
    productId: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0] ?? "",
    qty,
  }
  return { ...cart, items: [...cart.items, newItem] }
}

export const updateItemQty = (cart: Cart, productId: string, qty: number): Cart => {
  if (qty <= 0) return removeItemFromCart(cart, productId)
  return {
    ...cart,
    items: cart.items.map(i => i.productId === productId ? { ...i, qty } : i),
  }
}

export const removeItemFromCart = (cart: Cart, productId: string): Cart => ({
  ...cart,
  items: cart.items.filter(i => i.productId !== productId),
})

export const emptyCart = (): Cart => ({ items: [] })
