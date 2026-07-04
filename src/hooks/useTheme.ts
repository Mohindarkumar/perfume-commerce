import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setTheme, type ThemeMode } from '@/store/slices/uiSlice'

const STORAGE_KEY = 'maison-noir-theme'

export function useTheme() {
  const theme = useAppSelector((state) => state.ui.theme)
  const dispatch = useAppDispatch()

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null
    if (stored) dispatch(setTheme(stored))
  }, [dispatch])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') {
      root.removeAttribute('data-theme')
    } else {
      root.setAttribute('data-theme', theme)
    }
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  return {
    theme,
    setTheme: (mode: ThemeMode) => dispatch(setTheme(mode)),
  }
}
