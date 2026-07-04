import { PageHero } from '@/components/layout/PageHero'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { bottlePhotos, lifestylePhotos, heroPhotos } from '@/mocks/generators/unsplashImages'

const noteStructure = [
  { label: 'Top Notes', duration: 'First 15 minutes', body: 'Citrus, light spices, and green accords — designed to evaporate quickly and draw you in.' },
  { label: 'Heart Notes', duration: 'Hours 1–4', body: 'Florals, spices, and woods that form the emotional core of the composition.' },
  { label: 'Base Notes', duration: 'Hours 4+', body: 'Ambers, musks, and resins that anchor the fragrance and carry it into the dry-down.' },
]

const rareIngredients = [
  { name: 'Cambodian Oud', origin: 'Southeast Asia', image: bottlePhotos[4]!, body: 'Aged agarwood resin, sourced from cultivated plantations only.' },
  { name: 'Grasse Jasmine', origin: 'Provence, France', image: lifestylePhotos[3]!, body: 'Hand-picked at dawn, when the flower\'s oil concentration peaks.' },
  { name: 'Mysore Sandalwood', origin: 'Karnataka, India', image: bottlePhotos[5]!, body: 'Slow-grown heartwood, harvested only from certified sustainable estates.' },
  { name: 'Bulgarian Rose Otto', origin: 'Kazanlak Valley', image: lifestylePhotos[4]!, body: 'Steam-distilled from Rosa damascena, needing 4,000kg of petals per liter of oil.' },
]

export function IngredientsPage() {
  return (
    <>
      <PageHero
        kicker="Ingredients"
        title="What you're actually wearing."
        description="An education in raw materials, notes, and how a fragrance unfolds."
        image={heroPhotos[0]!}
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
        <RevealGroup className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {noteStructure.map((note) => (
            <RevealItem key={note.label} className="rounded-lg border border-border p-8">
              <p className="text-xs uppercase tracking-widest text-accent">{note.duration}</p>
              <h3 className="mt-3 font-display text-2xl text-text">{note.label}</h3>
              <p className="mt-3 text-sm text-text-muted">{note.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="border-t border-border bg-surface-raised py-24">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <RevealGroup className="mb-12 flex flex-col items-center text-center" viewportAmount={0.5}>
            <RevealItem>
              <h2 className="font-display text-3xl text-text">Rare Materials We Work With</h2>
            </RevealItem>
          </RevealGroup>
          <RevealGroup className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {rareIngredients.map((ingredient) => (
              <RevealItem key={ingredient.name}>
                <div className="aspect-square overflow-hidden rounded-lg">
                  <img src={ingredient.image} alt={ingredient.name} className="size-full object-cover" />
                </div>
                <h3 className="mt-4 font-display text-lg text-text">{ingredient.name}</h3>
                <p className="text-xs uppercase tracking-widest text-text-muted">{ingredient.origin}</p>
                <p className="mt-2 text-sm text-text-muted">{ingredient.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  )
}
