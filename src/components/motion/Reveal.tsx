import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function useRevealVariants(withBlur = false): { container: Variants; item: Variants } {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return {
      container: {
        hidden: { opacity: 1 },
        visible: { opacity: 1, transition: { staggerChildren: 0 } },
      },
      item: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      },
    }
  }

  return {
    container: {
      hidden: {},
      visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
    },
    item: {
      hidden: { opacity: 0, y: 28, ...(withBlur ? { filter: 'blur(6px)' } : {}) },
      visible: {
        opacity: 1,
        y: 0,
        ...(withBlur ? { filter: 'blur(0px)' } : {}),
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
      },
    },
  }
}

// `withBlur` is reserved for a handful of hero/section headlines — expensive
// per-frame filter repaints don't belong on large simultaneous card grids.
export function RevealGroup({
  children,
  className,
  viewportAmount = 0.2,
  withBlur = false,
}: {
  children: ReactNode
  className?: string
  viewportAmount?: number
  withBlur?: boolean
}) {
  const { container } = useRevealVariants(withBlur)
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: viewportAmount }}
      variants={container}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({
  children,
  className,
  withBlur = false,
}: {
  children: ReactNode
  className?: string
  withBlur?: boolean
}) {
  const { item } = useRevealVariants(withBlur)
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  )
}
