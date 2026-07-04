import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MapPin, Phone, Clock } from 'lucide-react'
import { getStoreLocations } from '@/mocks/handlers/content'
import { PageHero } from '@/components/layout/PageHero'
import { Select } from '@/components/ui/Select'
import { SkeletonText } from '@/components/ui/Skeleton'
import { cn } from '@/lib/utils'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

export function StoreLocatorPage() {
  const { data: stores, isLoading } = useQuery({
    queryKey: ['store-locations'],
    queryFn: getStoreLocations,
  })
  const [selectedCountry, setSelectedCountry] = useState('all')
  const [activeStoreId, setActiveStoreId] = useState<string | null>(null)

  const countries = useMemo(() => {
    if (!stores) return []
    return Array.from(new Set(stores.map((store) => store.country)))
  }, [stores])

  const filteredStores = stores?.filter(
    (store) => selectedCountry === 'all' || store.country === selectedCountry,
  )

  return (
    <>
      <PageHero
        kicker="Store Locator"
        title="Visit us in person."
        description="Boutiques and authorized retailers across four continents."
        image={heroPhotos[10]!}
      />

      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Select
              label="Filter by country"
              value={selectedCountry}
              onChange={(event) => setSelectedCountry(event.target.value)}
              options={[
                { value: 'all', label: 'All Countries' },
                ...countries.map((country) => ({ value: country, label: country })),
              ]}
              className="mb-6"
            />

            {isLoading ? (
              <SkeletonText lines={6} />
            ) : (
              <ul className="flex flex-col divide-y divide-border">
                {filteredStores?.map((store) => (
                  <li key={store.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStoreId(store.id)}
                      className={cn(
                        'w-full py-5 text-left transition-colors',
                        activeStoreId === store.id ? 'text-accent' : 'text-text',
                      )}
                    >
                      <p className="font-display text-lg">{store.name}</p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-text-muted">
                        <MapPin className="size-3.5 shrink-0" />
                        {store.address}, {store.city}, {store.country}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-text-muted">
                        <Phone className="size-3.5 shrink-0" /> {store.phone}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-text-muted">
                        <Clock className="size-3.5 shrink-0" /> {store.hours}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative min-h-96 overflow-hidden rounded-lg bg-surface-raised">
            <img src="/images/store/map-placeholder.svg" alt="" className="size-full object-cover opacity-60" />
            <div className="absolute inset-0">
              {filteredStores?.map((store) => {
                const left = ((store.lng + 180) / 360) * 100
                const top = ((90 - store.lat) / 180) * 100
                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => setActiveStoreId(store.id)}
                    aria-label={store.name}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className={cn(
                      'absolute flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-surface transition-transform hover:scale-125',
                      activeStoreId === store.id ? 'scale-125 bg-highlight' : 'bg-accent',
                    )}
                  />
                )
              })}
            </div>
            <p className="absolute bottom-4 left-4 text-xs text-text-muted">
              Map is illustrative — live map integration arrives in Track 2.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
