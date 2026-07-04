import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface CartLineItem {
  id: string
  productId: string
  variantId: string
  name: string
  variantLabel: string
  image: string
  unitPrice: number
  quantity: number
}

interface CartState {
  items: CartLineItem[]
  couponCode: string | null
}

const initialState: CartState = {
  items: [],
  couponCode: null,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Omit<CartLineItem, 'quantity'> & { quantity?: number }>) {
      const existing = state.items.find((item) => item.id === action.payload.id)
      if (existing) {
        existing.quantity += action.payload.quantity ?? 1
      } else {
        state.items.push({ ...action.payload, quantity: action.payload.quantity ?? 1 })
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    updateQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const item = state.items.find((i) => i.id === action.payload.id)
      if (item) item.quantity = Math.max(1, action.payload.quantity)
    },
    applyCoupon(state, action: PayloadAction<string>) {
      state.couponCode = action.payload
    },
    removeCoupon(state) {
      state.couponCode = null
    },
    clearCart(state) {
      state.items = []
      state.couponCode = null
    },
  },
})

export const { addItem, removeItem, updateQuantity, applyCoupon, removeCoupon, clearCart } =
  cartSlice.actions

export default cartSlice.reducer
