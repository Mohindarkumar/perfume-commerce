import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function PageHero({
  kicker,
  title,
  description,
  image,
  cinematic = false,
}: {
  kicker: string
  title: string
  description?: string
  image: string
  cinematic?: boolean
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="relative flex h-[52svh] min-h-96 items-end overflow-hidden bg-primary text-text-inverse">
      <motion.img
        src={image}
        alt=""
        aria-hidden
        initial={{ scale: 1, opacity: 0.7 }}
        animate={
          cinematic && !prefersReducedMotion ? { scale: 1.1, opacity: 0.7 } : { opacity: 0.7 }
        }
        transition={{ duration: 16, ease: 'linear' }}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
      <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 text-xs uppercase tracking-[0.35em] text-accent"
        >
          {kicker}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl font-display text-4xl lg:text-5xl"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-lg text-text-inverse/70"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  )
}
