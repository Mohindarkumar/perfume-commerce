import { PageHero } from '@/components/layout/PageHero'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

const milestones = [
  { year: '2009', text: 'Founder Elise Bonnard begins formulating in a rented corner of a Grasse distillery.' },
  { year: '2011', text: 'Maison Noir releases its first composition, Noir Absolu, in a run of 120 bottles.' },
  { year: '2015', text: 'The house opens its first boutique in Le Marais, Paris.' },
  { year: '2019', text: 'A dedicated raw materials partnership begins with three family-run growers.' },
  { year: '2023', text: 'Maison Noir crosses 40,000 bottles sold without ever mass-producing a single release.' },
]

export function OurStoryPage() {
  return (
    <>
      <PageHero
        kicker="Our Story"
        title="Fourteen years, one uncompromising idea."
        description="A house built slowly, on purpose."
        image={heroPhotos[9]!}
        cinematic
      />

      <section className="mx-auto max-w-3xl px-6 py-24">
        <RevealGroup withBlur>
          <RevealItem withBlur>
            <blockquote className="font-display text-2xl leading-relaxed text-text">
              "I didn't want to build a brand. I wanted to build a room people could
              walk into and recognize immediately — even blindfolded."
            </blockquote>
          </RevealItem>
          <RevealItem>
            <p className="mt-4 text-sm text-text-muted">— Elise Bonnard, Founder & Perfumer</p>
          </RevealItem>
        </RevealGroup>
      </section>

      <section className="border-t border-border bg-surface-raised py-24">
        <div className="mx-auto max-w-3xl px-6">
          <RevealGroup className="flex flex-col gap-10">
            {milestones.map((milestone) => (
              <RevealItem key={milestone.year} className="flex gap-8">
                <span className="w-20 shrink-0 font-display text-2xl text-accent">
                  {milestone.year}
                </span>
                <p className="text-text-muted">{milestone.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  )
}
