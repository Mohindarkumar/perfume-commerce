import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface WishlistState {
  productIds: string[]
}

const initialState: WishlistState = {
  productIds: [],
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlistItem(state, action: PayloadAction<string>) {
      const index = state.productIds.indexOf(action.payload)
      if (index >= 0) {
        state.productIds.splice(index, 1)
      } else {
        state.productIds.push(action.payload)
      }
    },
    clearWishlist(state) {
      state.productIds = []
    },
  },
})

export const { toggleWishlistItem, clearWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
