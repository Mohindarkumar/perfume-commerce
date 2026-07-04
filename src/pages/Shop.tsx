import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getProducts } from '@/mocks/handlers/products'
import { ProductFilters } from '@/features/products/components/ProductFilters'
import { ProductToolbar } from '@/features/products/components/ProductToolbar'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { Drawer } from '@/components/ui/Drawer'
import { Button } from '@/components/ui/Button'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { toggleFilterDrawer } from '@/store/slices/filterUiSlice'
import type { Product } from '@/types/product'

const PAGE_SIZE = 9

export function ShopPage() {
  const [page, setPage] = useState(1)
  const dispatch = useAppDispatch()
  const isFilterDrawerOpen = useAppSelector((state) => state.filterUi.isFilterDrawerOpen)
  const filters = useAppSelector((state) => state.filterUi)

  const { data, isLoading } = useQuery({
    queryKey: ['products', filters.activeCategories, filters.activeBrands, filters.activeFamilies, filters.sort, page],
    queryFn: () =>
      getProducts({
        categories: filters.activeCategories as Product['category'][],
        brandSlugs: filters.activeBrands,
        families: filters.activeFamilies as Product['family'][],
        sort: filters.sort,
        page,
        pageSize: PAGE_SIZE,
      }),
  })

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-12 lg:px-10">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">Shop All</p>
        <h1 className="mt-2 font-display text-4xl text-text">Every Fragrance</h1>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <ProductFilters />
        </aside>

        <div>
          <ProductToolbar resultCount={data?.total ?? 0} />
          <ProductGrid products={data?.items} isLoading={isLoading} viewMode={filters.viewMode} />

          {data && data.totalPages > 1 && (
            <div className="mt-12 flex justify-center gap-2">
              {Array.from({ length: data.totalPages }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPage(index + 1)}
                  className={`size-9 rounded-full text-sm ${
                    page === index + 1 ? 'bg-primary text-primary-foreground' : 'text-text-muted hover:bg-hover'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <Drawer
        isOpen={isFilterDrawerOpen}
        onClose={() => dispatch(toggleFilterDrawer(false))}
        title="Filters"
        side="left"
      >
        <div className="p-6">
          <ProductFilters />
          <Button className="mt-6 w-full" onClick={() => dispatch(toggleFilterDrawer(false))}>
            Show {data?.total ?? 0} Results
          </Button>
        </div>
      </Drawer>
    </div>
  )
}
