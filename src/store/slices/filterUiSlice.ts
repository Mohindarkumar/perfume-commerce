import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type ViewMode = 'grid' | 'list'
export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'rating'
  | 'best-selling'

interface FilterUiState {
  viewMode: ViewMode
  sort: SortOption
  activeCategories: string[]
  activeBrands: string[]
  activeFamilies: string[]
  priceRange: [number, number]
  isFilterDrawerOpen: boolean
}

const initialState: FilterUiState = {
  viewMode: 'grid',
  sort: 'featured',
  activeCategories: [],
  activeBrands: [],
  activeFamilies: [],
  priceRange: [0, 500],
  isFilterDrawerOpen: false,
}

const filterUiSlice = createSlice({
  name: 'filterUi',
  initialState,
  reducers: {
    setViewMode(state, action: PayloadAction<ViewMode>) {
      state.viewMode = action.payload
    },
    setSort(state, action: PayloadAction<SortOption>) {
      state.sort = action.payload
    },
    toggleCategory(state, action: PayloadAction<string>) {
      toggleValue(state.activeCategories, action.payload)
    },
    toggleBrand(state, action: PayloadAction<string>) {
      toggleValue(state.activeBrands, action.payload)
    },
    toggleFamily(state, action: PayloadAction<string>) {
      toggleValue(state.activeFamilies, action.payload)
    },
    setPriceRange(state, action: PayloadAction<[number, number]>) {
      state.priceRange = action.payload
    },
    toggleFilterDrawer(state, action: PayloadAction<boolean | undefined>) {
      state.isFilterDrawerOpen = action.payload ?? !state.isFilterDrawerOpen
    },
    resetFilters(state) {
      state.activeCategories = []
      state.activeBrands = []
      state.activeFamilies = []
      state.priceRange = [0, 500]
    },
  },
})

function toggleValue(list: string[], value: string) {
  const index = list.indexOf(value)
  if (index >= 0) list.splice(index, 1)
  else list.push(value)
}

export const {
  setViewMode,
  setSort,
  toggleCategory,
  toggleBrand,
  toggleFamily,
  setPriceRange,
  toggleFilterDrawer,
  resetFilters,
} = filterUiSlice.actions

export default filterUiSlice.reducer
