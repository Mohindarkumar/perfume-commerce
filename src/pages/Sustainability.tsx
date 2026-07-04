import { Leaf, Recycle, Users, Droplets } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

const commitments = [
  {
    icon: Leaf,
    title: 'Responsible Sourcing',
    body: 'Every rare material — oud, ambergris alternatives, sandalwood — is traced to plantations audited for sustainable harvest cycles.',
  },
  {
    icon: Recycle,
    title: 'Refillable by Design',
    body: 'Every bottle is engineered for refill. Return an empty and receive 15% off your next fill.',
  },
  {
    icon: Droplets,
    title: 'Water-Conscious Production',
    body: 'Our distillation process recycles process water on-site, cutting freshwater use by roughly 40% versus industry average.',
  },
  {
    icon: Users,
    title: 'Fair Partnerships',
    body: 'We pay growers above market rate on multi-year contracts, rather than negotiating batch-to-batch.',
  },
]

export function SustainabilityPage() {
  return (
    <>
      <PageHero
        kicker="Sustainability"
        title="Rare shouldn't mean reckless."
        description="Scarcity is real. We treat it that way."
        image={heroPhotos[10]!}
        cinematic
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
        <RevealGroup className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {commitments.map(({ icon: Icon, title, body }) => (
            <RevealItem key={title} className="flex gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-muted text-accent">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-xl text-text">{title}</h3>
                <p className="mt-2 text-sm text-text-muted">{body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  )
}
