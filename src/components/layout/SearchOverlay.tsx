import { useEffect, useRef, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { toggleSearchOverlay } from '@/store/slices/uiSlice'
import { useSearch } from '@/lib/search/useSearch'
import { SearchResultsList } from '@/features/search/components/SearchResultsList'
import { ROUTES } from '@/routes/paths'

export function SearchOverlay() {
  const isOpen = useAppSelector((state) => state.ui.isSearchOverlayOpen)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const close = () => dispatch(toggleSearchOverlay(false))
  const inputRef = useRef<HTMLInputElement>(null)
  const { query, setQuery, results, isIndexing } = useSearch()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!query.trim()) return
    navigate(`${ROUTES.search}?q=${encodeURIComponent(query.trim())}`)
    close()
  }

  useLockBodyScroll(isOpen)

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col bg-background"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 pt-24">
            <form onSubmit={handleSubmit} className="flex items-center gap-4 border-b border-border-strong pb-4">
              <Search className="size-6 text-text-muted" aria-hidden />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search fragrances, notes, journal…"
                aria-label="Search"
                className="flex-1 bg-transparent font-display text-2xl text-text placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close search"
                className="rounded-full p-2 text-text-muted transition-colors hover:bg-hover hover:text-text"
              >
                <X className="size-5" />
              </button>
            </form>
            <div className="flex-1 overflow-y-auto py-8">
              <SearchResultsList query={query} results={results} isIndexing={isIndexing} onNavigate={close} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
