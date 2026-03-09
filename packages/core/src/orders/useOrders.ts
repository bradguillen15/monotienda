import type { Order } from "@tienda/types"

export const useOrders = () => ({
  orders: [] as Order[],
  isLoading: false,
  error: null,
})
