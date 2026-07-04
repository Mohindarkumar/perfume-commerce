import { PageHero } from '@/components/layout/PageHero'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

const values = [
  {
    title: 'Small Batches, On Purpose',
    body: 'Every release is capped at a few hundred bottles so quality control never becomes a bottleneck we outsource.',
  },
  {
    title: 'Direct Sourcing',
    body: 'We buy raw materials directly from growers and distillers we have worked with for years — no anonymous brokers.',
  },
  {
    title: 'Built to Age Well',
    body: 'Compositions are tested across seasons and skin types before release, not just in a lab under controlled conditions.',
  },
]

const stats = [
  { label: 'Founded', value: '2011' },
  { label: 'Countries Shipped', value: '38' },
  { label: 'Bottles per Batch', value: '< 500' },
  { label: 'Perfumers in-house', value: '4' },
]

export function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Maison Noir"
        title="Fragrance as architecture, not accessory."
        description="We build compositions meant to be lived in, not just noticed."
        image={heroPhotos[0]!}
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
        <RevealGroup className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {values.map((value) => (
            <RevealItem key={value.title} className="rounded-lg border border-border p-8">
              <h3 className="font-display text-xl text-text">{value.title}</h3>
              <p className="mt-3 text-sm text-text-muted">{value.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="border-t border-border bg-surface-raised py-20">
        <RevealGroup className="mx-auto grid max-w-[1600px] grid-cols-2 gap-8 px-6 text-center lg:grid-cols-4 lg:px-10">
          {stats.map((stat) => (
            <RevealItem key={stat.label}>
              <p className="font-display text-4xl text-accent">{stat.value}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-text-muted">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  )
}
