import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { getTestimonials } from '@/mocks/handlers/content'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const AUTO_ADVANCE_MS = 6000

export function Testimonials() {
  const { data: testimonials } = useQuery({
    queryKey: ['testimonials'],
    queryFn: getTestimonials,
  })
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!testimonials?.length || prefersReducedMotion) return
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, AUTO_ADVANCE_MS)
    return () => window.clearInterval(interval)
  }, [testimonials, prefersReducedMotion])

  if (!testimonials?.length) return null

  const active = testimonials[activeIndex % testimonials.length]
  if (!active) return null

  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center">
      <RevealGroup viewportAmount={0.5}>
        <RevealItem>
          <p className="mb-10 text-xs uppercase tracking-[0.35em] text-accent">In Their Words</p>
        </RevealItem>
      </RevealGroup>

      <div className="relative min-h-64">
        <AnimatePresence mode="wait">
          <motion.figure
            key={active.id}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 flex justify-center gap-1">
              {Array.from({ length: active.rating }).map((_, index) => (
                <Star key={index} className="size-4 fill-accent text-accent" />
              ))}
            </div>
            <blockquote className="font-display text-2xl leading-relaxed text-text">
              "{active.quote}"
            </blockquote>
            <figcaption className="mt-6 flex flex-col items-center gap-3">
              <img src={active.avatar} alt="" className="size-12 rounded-full" />
              <div>
                <p className="text-sm font-medium text-text">{active.author}</p>
                <p className="text-xs text-text-muted">{active.location}</p>
              </div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() =>
            setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length)
          }
          className="rounded-full p-2 text-text-muted transition-colors hover:bg-hover hover:text-text"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              type="button"
              aria-label={`Show testimonial ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`size-1.5 rounded-full transition-colors ${
                index === activeIndex ? 'bg-accent' : 'bg-border-strong'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => setActiveIndex((current) => (current + 1) % testimonials.length)}
          className="rounded-full p-2 text-text-muted transition-colors hover:bg-hover hover:text-text"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  )
}
