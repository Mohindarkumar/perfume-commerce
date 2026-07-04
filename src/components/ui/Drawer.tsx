import { type ReactNode, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

export interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  side?: 'left' | 'right'
  title?: string
  children: ReactNode
  className?: string
  widthClassName?: string
}

const offscreen: Record<'left' | 'right', string> = {
  left: '-100%',
  right: '100%',
}

export function Drawer({
  isOpen,
  onClose,
  side = 'right',
  title,
  children,
  className,
  widthClassName = 'w-full max-w-md',
}: DrawerProps) {
  const prefersReducedMotion = useReducedMotion()
  useLockBodyScroll(isOpen)

  useEffect(() => {
    if (!isOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            aria-hidden
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ x: prefersReducedMotion ? 0 : offscreen[side], opacity: prefersReducedMotion ? 0 : 1 }}
            animate={{ x: '0%', opacity: 1 }}
            exit={{ x: prefersReducedMotion ? 0 : offscreen[side], opacity: prefersReducedMotion ? 0 : 1 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'relative z-10 flex h-full flex-col bg-surface shadow-luxe',
              side === 'right' ? 'ml-auto' : 'mr-auto',
              widthClassName,
              className,
            )}
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              {title && <h2 className="font-display text-xl text-text">{title}</h2>}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="ml-auto rounded-full p-1.5 text-text-muted transition-colors hover:bg-hover hover:text-text"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
