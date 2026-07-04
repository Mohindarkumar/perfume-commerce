import { createContext, useContext, useId, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AccordionContextValue {
  openValues: string[]
  toggle: (value: string) => void
  idPrefix: string
}

const AccordionContext = createContext<AccordionContextValue | null>(null)

export interface AccordionProps {
  type?: 'single' | 'multiple'
  defaultValue?: string[]
  children: ReactNode
  className?: string
}

export function Accordion({
  type = 'single',
  defaultValue = [],
  children,
  className,
}: AccordionProps) {
  const [openValues, setOpenValues] = useState<string[]>(defaultValue)
  const idPrefix = useId()

  function toggle(value: string) {
    setOpenValues((current) => {
      const isOpen = current.includes(value)
      if (type === 'single') return isOpen ? [] : [value]
      return isOpen ? current.filter((v) => v !== value) : [...current, value]
    })
  }

  return (
    <AccordionContext.Provider value={{ openValues, toggle, idPrefix }}>
      <div className={cn('flex flex-col divide-y divide-border', className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

function useAccordionContext() {
  const context = useContext(AccordionContext)
  if (!context) throw new Error('Accordion components must be used within <Accordion>')
  return context
}

export function AccordionItem({
  value,
  title,
  children,
}: {
  value: string
  title: ReactNode
  children: ReactNode
}) {
  const { openValues, toggle, idPrefix } = useAccordionContext()
  const isOpen = openValues.includes(value)

  return (
    <div className="py-1">
      <h3>
        <button
          type="button"
          id={`${idPrefix}-trigger-${value}`}
          aria-expanded={isOpen}
          aria-controls={`${idPrefix}-panel-${value}`}
          onClick={() => toggle(value)}
          className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-text"
        >
          {title}
          <ChevronDown
            aria-hidden
            className={cn(
              'size-4 shrink-0 text-text-muted transition-transform duration-300 ease-[var(--ease-editorial)]',
              isOpen && 'rotate-180',
            )}
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${idPrefix}-panel-${value}`}
            role="region"
            aria-labelledby={`${idPrefix}-trigger-${value}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-sm text-text-muted">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
