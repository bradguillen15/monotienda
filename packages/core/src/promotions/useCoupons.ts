import type { Coupon } from "@tienda/types"

export const useCoupons = () => ({
  coupons: [] as Coupon[],
  isLoading: false,
  error: null,
})
