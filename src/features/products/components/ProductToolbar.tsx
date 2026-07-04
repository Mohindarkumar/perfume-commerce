import { LayoutGrid, List, SlidersHorizontal } from 'lucide-react'
import { Select } from '@/components/ui/Select'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setSort, setViewMode, toggleFilterDrawer, type SortOption } from '@/store/slices/filterUiSlice'
import { cn } from '@/lib/utils'

const sortOptions: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'best-selling', label: 'Best Selling' },
]

export function ProductToolbar({ resultCount }: { resultCount: number }) {
  const dispatch = useAppDispatch()
  const sort = useAppSelector((state) => state.filterUi.sort)
  const viewMode = useAppSelector((state) => state.filterUi.viewMode)

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => dispatch(toggleFilterDrawer(true))}
          className="flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-xs font-medium uppercase tracking-widest text-text lg:hidden"
        >
          <SlidersHorizontal className="size-3.5" /> Filters
        </button>
        <p className="text-sm text-text-muted">{resultCount} fragrances</p>
      </div>

      <div className="flex items-center gap-3">
        <Select
          aria-label="Sort by"
          value={sort}
          onChange={(event) => dispatch(setSort(event.target.value as SortOption))}
          options={sortOptions}
          className="w-48"
        />
        <div className="hidden items-center gap-1 rounded-full border border-border-strong p-1 sm:flex">
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
            onClick={() => dispatch(setViewMode('grid'))}
            className={cn('rounded-full p-2', viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-text-muted')}
          >
            <LayoutGrid className="size-4" />
          </button>
          <button
            type="button"
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
            onClick={() => dispatch(setViewMode('list'))}
            className={cn('rounded-full p-2', viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-text-muted')}
          >
            <List className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
