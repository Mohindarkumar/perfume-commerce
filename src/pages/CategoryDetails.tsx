import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getCategoryBySlug } from '@/mocks/handlers/content'
import { getProducts } from '@/mocks/handlers/products'
import { PageHero } from '@/components/layout/PageHero'
import { ProductToolbar } from '@/features/products/components/ProductToolbar'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { useAppSelector } from '@/store/hooks'
import type { Product } from '@/types/product'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

const categoryMap: Record<string, Product['category']> = {
  'for-her': 'For Her',
  'for-him': 'For Him',
  unisex: 'Unisex',
}

export function CategoryDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const viewMode = useAppSelector((state) => state.filterUi.viewMode)
  const sort = useAppSelector((state) => state.filterUi.sort)

  const { data: category, isLoading: isCategoryLoading } = useQuery({
    queryKey: ['category', slug],
    queryFn: () => getCategoryBySlug(slug ?? ''),
    enabled: Boolean(slug),
  })

  const resolvedCategory = category?.parent ? categoryMap[category.parent] : categoryMap[slug ?? '']

  const { data, isLoading } = useQuery({
    queryKey: ['category-products', slug, sort],
    queryFn: () => getProducts({ categories: resolvedCategory ? [resolvedCategory] : undefined, sort }),
    enabled: !isCategoryLoading,
  })

  return (
    <>
      <PageHero
        kicker="Category"
        title={category?.name ?? 'Category'}
        description={category?.description}
        image={category?.heroImage ?? heroPhotos[0]!}
      />
      <div className="mx-auto max-w-[1600px] px-6 py-12 lg:px-10">
        <ProductToolbar resultCount={data?.total ?? 0} />
        <ProductGrid products={data?.items} isLoading={isLoading} viewMode={viewMode} />
      </div>
    </>
  )
}
