import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

const MAX_RECENTLY_VIEWED = 12

interface RecentlyViewedState {
  productIds: string[]
}

const initialState: RecentlyViewedState = {
  productIds: [],
}

const recentlyViewedSlice = createSlice({
  name: 'recentlyViewed',
  initialState,
  reducers: {
    recordProductView(state, action: PayloadAction<string>) {
      state.productIds = [
        action.payload,
        ...state.productIds.filter((id) => id !== action.payload),
      ].slice(0, MAX_RECENTLY_VIEWED)
    },
    clearRecentlyViewed(state) {
      state.productIds = []
    },
  },
})

export const { recordProductView, clearRecentlyViewed } = recentlyViewedSlice.actions
export default recentlyViewedSlice.reducer
