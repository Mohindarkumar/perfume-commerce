import { configureStore } from '@reduxjs/toolkit'
import uiReducer from '@/store/slices/uiSlice'
import cartReducer from '@/store/slices/cartSlice'
import wishlistReducer from '@/store/slices/wishlistSlice'
import compareReducer from '@/store/slices/compareSlice'
import recentlyViewedReducer from '@/store/slices/recentlyViewedSlice'
import filterUiReducer from '@/store/slices/filterUiSlice'
import checkoutReducer from '@/store/slices/checkoutSlice'
import { loadPersistedState, savePersistedState } from '@/store/persist'

const PERSIST_KEY = 'maison-noir-store'

interface PersistedSlices {
  cart: ReturnType<typeof cartReducer>
  wishlist: ReturnType<typeof wishlistReducer>
  compare: ReturnType<typeof compareReducer>
  recentlyViewed: ReturnType<typeof recentlyViewedReducer>
}

const persisted = loadPersistedState<PersistedSlices>(PERSIST_KEY)

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    compare: compareReducer,
    recentlyViewed: recentlyViewedReducer,
    filterUi: filterUiReducer,
    checkout: checkoutReducer,
  },
  preloadedState: persisted && {
    cart: persisted.cart,
    wishlist: persisted.wishlist,
    compare: persisted.compare,
    recentlyViewed: persisted.recentlyViewed,
  },
})

store.subscribe(() => {
  const state = store.getState()
  savePersistedState<PersistedSlices>(PERSIST_KEY, {
    cart: state.cart,
    wishlist: state.wishlist,
    compare: state.compare,
    recentlyViewed: state.recentlyViewed,
  })
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
