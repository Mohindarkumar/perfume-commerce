import { motion } from 'framer-motion'
import { LinkButton } from '@/components/ui/Button'
import { ROUTES } from '@/routes/paths'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

export function BrandStory() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-primary py-24 text-text-inverse">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
          <motion.img
            src={heroPhotos[9]!}
            alt="The Grasse atelier where Maison Noir fragrances are composed"
            initial={{ scale: 1 }}
            animate={prefersReducedMotion ? undefined : { scale: 1.12 }}
            transition={{ duration: 18, ease: 'linear' }}
            className="size-full object-cover"
          />
        </div>

        <RevealGroup viewportAmount={0.4} withBlur>
          <RevealItem withBlur>
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">Since 2011</p>
          </RevealItem>
          <RevealItem withBlur>
            <h2 className="font-display text-4xl leading-tight lg:text-5xl">
              Every bottle begins in a single room in Grasse.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 max-w-lg text-text-inverse/70">
              No composition leaves our atelier until it has been worn, revisited, and
              revised across a full season — because a fragrance built to last a lifetime
              deserves more than a lifetime of shortcuts. We work in batches of under
              500 bottles, sourcing raw materials directly from growers we've known for
              over a decade.
            </p>
          </RevealItem>
          <RevealItem>
            <div className="mt-8">
              <LinkButton to={ROUTES.ourStory} variant="outline" showArrow className="border-text-inverse/30 text-text-inverse hover:border-accent">
                Read Our Story
              </LinkButton>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}
