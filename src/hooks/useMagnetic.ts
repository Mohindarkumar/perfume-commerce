import { useRef } from 'react'
import { useMotionValue, useSpring, type MotionValue } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useMediaQuery, breakpoints } from '@/hooks/useMediaQuery'

const MAGNETIC_STRENGTH = 0.35
const MAGNETIC_RADIUS = 60

export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 })
  const prefersReducedMotion = useReducedMotion()
  const isTouch = useMediaQuery(breakpoints.touch)
  const disabled = prefersReducedMotion || isTouch

  function onMouseMove(event: React.MouseEvent<T>) {
    if (disabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relativeX = event.clientX - (rect.left + rect.width / 2)
    const relativeY = event.clientY - (rect.top + rect.height / 2)
    x.set(Math.max(-MAGNETIC_RADIUS, Math.min(MAGNETIC_RADIUS, relativeX)) * MAGNETIC_STRENGTH)
    y.set(Math.max(-MAGNETIC_RADIUS, Math.min(MAGNETIC_RADIUS, relativeY)) * MAGNETIC_STRENGTH)
  }

  function onMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return {
    ref,
    style: disabled ? {} : { x: springX as MotionValue<number>, y: springY as MotionValue<number> },
    onMouseMove,
    onMouseLeave,
  }
}
