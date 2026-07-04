import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getCollectionBySlug } from '@/mocks/handlers/content'
import { getProducts } from '@/mocks/handlers/products'
import { PageHero } from '@/components/layout/PageHero'
import { ProductToolbar } from '@/features/products/components/ProductToolbar'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { useAppSelector } from '@/store/hooks'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

export function CollectionDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const viewMode = useAppSelector((state) => state.filterUi.viewMode)
  const sort = useAppSelector((state) => state.filterUi.sort)

  const { data: collection } = useQuery({
    queryKey: ['collection', slug],
    queryFn: () => getCollectionBySlug(slug ?? ''),
    enabled: Boolean(slug),
  })

  const { data, isLoading } = useQuery({
    queryKey: ['collection-products', slug, sort],
    queryFn: () => getProducts({ collectionSlug: slug, sort }),
    enabled: Boolean(slug),
  })

  return (
    <>
      <PageHero
        kicker="Collection"
        title={collection?.name ?? 'Collection'}
        description={collection?.description}
        image={collection?.heroImage ?? heroPhotos[0]!}
      />
      <div className="mx-auto max-w-[1600px] px-6 py-12 lg:px-10">
        <ProductToolbar resultCount={data?.total ?? 0} />
        <ProductGrid products={data?.items} isLoading={isLoading} viewMode={viewMode} />
      </div>
    </>
  )
}
