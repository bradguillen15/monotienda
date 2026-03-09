import { useState, useCallback } from "react"
import type { Cart, Product } from "@tienda/types"
import {
  addItemToCart,
  updateItemQty,
  removeItemFromCart,
  emptyCart,
  calcCartTotal,
  calcCartCount,
} from "./cartUtils"

export const useCart = () => {
  const [cart, setCart] = useState<Cart>(emptyCart())

  const addItem = useCallback((product: Product, qty = 1) => {
    setCart(prev => addItemToCart(prev, product, qty))
  }, [])

  const updateQty = useCallback((productId: string, qty: number) => {
    setCart(prev => updateItemQty(prev, productId, qty))
  }, [])

  const removeItem = useCallback((productId: string) => {
    setCart(prev => removeItemFromCart(prev, productId))
  }, [])

  const clearCart = useCallback(() => setCart(emptyCart()), [])

  return {
    cart,
    items: cart.items,
    total: calcCartTotal(cart.items),
    count: calcCartCount(cart.items),
    addItem,
    updateQty,
    removeItem,
    clearCart,
  }
}
