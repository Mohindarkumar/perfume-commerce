import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type ThemeMode = 'light' | 'dark' | 'system'

interface ModalState {
  activeModal: string | null
  modalProps: Record<string, unknown>
}

interface UiState {
  theme: ThemeMode
  isMobileNavOpen: boolean
  isCartDrawerOpen: boolean
  isSearchOverlayOpen: boolean
  isChatWidgetOpen: boolean
  activeMegaMenu: string | null
  modal: ModalState
}

const initialState: UiState = {
  theme: 'system',
  isMobileNavOpen: false,
  isCartDrawerOpen: false,
  isSearchOverlayOpen: false,
  isChatWidgetOpen: false,
  activeMegaMenu: null,
  modal: { activeModal: null, modalProps: {} },
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload
    },
    toggleMobileNav(state, action: PayloadAction<boolean | undefined>) {
      state.isMobileNavOpen = action.payload ?? !state.isMobileNavOpen
    },
    toggleCartDrawer(state, action: PayloadAction<boolean | undefined>) {
      state.isCartDrawerOpen = action.payload ?? !state.isCartDrawerOpen
    },
    toggleSearchOverlay(state, action: PayloadAction<boolean | undefined>) {
      state.isSearchOverlayOpen = action.payload ?? !state.isSearchOverlayOpen
    },
    toggleChatWidget(state, action: PayloadAction<boolean | undefined>) {
      state.isChatWidgetOpen = action.payload ?? !state.isChatWidgetOpen
    },
    setActiveMegaMenu(state, action: PayloadAction<string | null>) {
      state.activeMegaMenu = action.payload
    },
    openModal(state, action: PayloadAction<{ id: string; props?: Record<string, unknown> }>) {
      state.modal.activeModal = action.payload.id
      state.modal.modalProps = action.payload.props ?? {}
    },
    closeModal(state) {
      state.modal.activeModal = null
      state.modal.modalProps = {}
    },
  },
})

export const {
  setTheme,
  toggleMobileNav,
  toggleCartDrawer,
  toggleSearchOverlay,
  toggleChatWidget,
  setActiveMegaMenu,
  openModal,
  closeModal,
} = uiSlice.actions

export default uiSlice.reducer
