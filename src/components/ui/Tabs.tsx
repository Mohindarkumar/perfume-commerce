import {
  createContext,
  useContext,
  useId,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TabsContextValue {
  activeValue: string
  setActiveValue: (value: string) => void
  idPrefix: string
}

const TabsContext = createContext<TabsContextValue | null>(null)

export interface TabsProps {
  defaultValue: string
  value?: string
  onValueChange?: (value: string) => void
  children: ReactNode
  className?: string
}

export function Tabs({ defaultValue, value, onValueChange, children, className }: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const idPrefix = useId()
  const activeValue = value ?? internalValue

  function setActiveValue(next: string) {
    setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue, idPrefix }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  )
}

function useTabsContext() {
  const context = useContext(TabsContext)
  if (!context) throw new Error('Tabs components must be used within <Tabs>')
  return context
}

export function TabsList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      role="tablist"
      className={cn('relative flex gap-6 border-b border-border', className)}
    >
      {children}
    </div>
  )
}

export function TabsTrigger({ value, children }: { value: string; children: ReactNode }) {
  const { activeValue, setActiveValue, idPrefix } = useTabsContext()
  const isActive = activeValue === value

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const tabs = Array.from(
        event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ??
          [],
      )
      const currentIndex = tabs.indexOf(event.currentTarget)
      const nextIndex =
        event.key === 'ArrowRight'
          ? (currentIndex + 1) % tabs.length
          : (currentIndex - 1 + tabs.length) % tabs.length
      tabs[nextIndex]?.focus()
      tabs[nextIndex]?.click()
    }
  }

  return (
    <button
      type="button"
      role="tab"
      id={`${idPrefix}-tab-${value}`}
      aria-selected={isActive}
      aria-controls={`${idPrefix}-panel-${value}`}
      tabIndex={isActive ? 0 : -1}
      onClick={() => setActiveValue(value)}
      onKeyDown={onKeyDown}
      className={cn(
        'relative pb-3 text-sm font-medium tracking-wide transition-colors duration-200',
        isActive ? 'text-text' : 'text-text-muted hover:text-text',
      )}
    >
      {children}
      {isActive && (
        <motion.span
          layoutId={`${idPrefix}-tab-indicator`}
          className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </button>
  )
}

export function TabsContent({ value, children }: { value: string; children: ReactNode }) {
  const { activeValue, idPrefix } = useTabsContext()
  if (activeValue !== value) return null

  return (
    <motion.div
      role="tabpanel"
      id={`${idPrefix}-panel-${value}`}
      aria-labelledby={`${idPrefix}-tab-${value}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="pt-6"
    >
      {children}
    </motion.div>
  )
}
