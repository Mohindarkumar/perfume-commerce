import { useRef, type MouseEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { LinkButton } from '@/components/ui/Button'
import { ROUTES } from '@/routes/paths'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useMediaQuery, breakpoints } from '@/hooks/useMediaQuery'
import { bottlePhotos } from '@/mocks/generators/unsplashImages'

const HEADLINE_WORDS = ['An', 'Atelier', 'of', 'Rare', 'Fragrance.']

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isTouch = useMediaQuery(breakpoints.touch)
  const tiltDisabled = prefersReducedMotion || isTouch

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 80, damping: 20 })
  const springY = useSpring(pointerY, { stiffness: 80, damping: 20 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6])

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (tiltDisabled || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function handleMouseLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[image:var(--gradient-hero)] text-text-inverse"
    >
      {!prefersReducedMotion && <AmbientParticles />}

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col items-center gap-10 px-6 py-32 text-center lg:flex-row lg:justify-between lg:text-left">
        <div className="flex max-w-xl flex-col items-center lg:items-start">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_EDITORIAL }}
            className="mb-4 text-xs uppercase tracking-[0.4em] text-accent"
          >
            Maison Noir — Established 2011
          </motion.p>

          <h1 className="font-display text-5xl leading-[1.1] sm:text-6xl lg:text-7xl">
            {HEADLINE_WORDS.map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  ease: EASE_EDITORIAL,
                  delay: prefersReducedMotion ? 0 : 0.9 + index * 0.09,
                }}
                className="mr-3 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: prefersReducedMotion ? 0.1 : 1.6, ease: EASE_EDITORIAL }}
            className="mt-6 max-w-md text-base text-text-inverse/70"
          >
            Composed in small, numbered batches from rare raw materials — worn by
            those who prefer to be remembered, not recognized.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReducedMotion ? 0.2 : 2.0, ease: EASE_EDITORIAL }}
            className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start"
          >
            <LinkButton to={ROUTES.shop} showArrow size="lg">
              Discover the Collection
            </LinkButton>
            <LinkButton to={ROUTES.ourStory} variant="outline" size="lg" className="border-text-inverse/30 text-text-inverse hover:border-accent">
              Our Story
            </LinkButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: EASE_EDITORIAL }}
          style={tiltDisabled ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
          className="relative w-full max-w-xs shrink-0 lg:max-w-sm"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative aspect-[4/5] overflow-hidden rounded-lg border border-text-inverse/10 shadow-[0_40px_60px_rgba(0,0,0,0.5)]"
          >
            <img
              src={bottlePhotos[3]!}
              alt="Noir Absolu eau de parfum bottle"
              className="size-full object-cover"
            />
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden
                initial={{ x: '-120%', opacity: 0 }}
                animate={{ x: '140%', opacity: [0, 0.5, 0] }}
                transition={{ duration: 1.6, delay: 1.1, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-0 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            )}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[0.65rem] uppercase tracking-[0.3em] text-text-inverse/50"
      >
        Scroll to explore
      </motion.div>
    </section>
  )
}

function AmbientParticles() {
  const particles = Array.from({ length: 16 })
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {particles.map((_, index) => {
        const left = (index * 37) % 100
        const size = 2 + (index % 3)
        const duration = 8 + (index % 5)
        const delay = (index % 7) * 0.6
        return (
          <motion.span
            key={index}
            className="absolute rounded-full bg-accent/40"
            style={{ left: `${left}%`, width: size, height: size, bottom: '-5%' }}
            animate={{ y: ['0%', '-120vh'], opacity: [0, 0.6, 0] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
          />
        )
      })}
    </div>
  )
}
