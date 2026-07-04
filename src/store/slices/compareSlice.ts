import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

const MAX_COMPARE_ITEMS = 4

interface CompareState {
  productIds: string[]
}

const initialState: CompareState = {
  productIds: [],
}

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    toggleCompareItem(state, action: PayloadAction<string>) {
      const index = state.productIds.indexOf(action.payload)
      if (index >= 0) {
        state.productIds.splice(index, 1)
      } else if (state.productIds.length < MAX_COMPARE_ITEMS) {
        state.productIds.push(action.payload)
      }
    },
    clearCompare(state) {
      state.productIds = []
    },
  },
})

export const { toggleCompareItem, clearCompare } = compareSlice.actions
export default compareSlice.reducer
export { MAX_COMPARE_ITEMS }
