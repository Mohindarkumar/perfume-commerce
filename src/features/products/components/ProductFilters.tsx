import { Accordion, AccordionItem } from '@/components/ui/Accordion'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  toggleBrand,
  toggleCategory,
  toggleFamily,
  resetFilters,
} from '@/store/slices/filterUiSlice'
import { brands } from '@/mocks/fixtures/brands'
import { cn } from '@/lib/utils'

const familyOptions: string[] = [
  'Woody & Amber',
  'Floral',
  'Oriental',
  'Citrus & Aromatic',
  'Fresh & Aquatic',
  'Gourmand',
]

const categoryOptions: Array<'For Her' | 'For Him' | 'Unisex'> = ['For Her', 'For Him', 'Unisex']

interface ProductFiltersProps {
  hideCategory?: boolean
  hideBrand?: boolean
}

export function ProductFilters({ hideCategory, hideBrand }: ProductFiltersProps) {
  const dispatch = useAppDispatch()
  const activeCategories = useAppSelector((state) => state.filterUi.activeCategories)
  const activeBrands = useAppSelector((state) => state.filterUi.activeBrands)
  const activeFamilies = useAppSelector((state) => state.filterUi.activeFamilies)

  const hasActiveFilters = activeCategories.length > 0 || activeBrands.length > 0 || activeFamilies.length > 0

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-text">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => dispatch(resetFilters())}
            className="text-xs text-accent hover:underline"
          >
            Reset
          </button>
        )}
      </div>

      <Accordion type="multiple" defaultValue={['family', 'category', 'brand']}>
        <AccordionItem value="family" title="Fragrance Family">
          <div className="flex flex-col gap-3">
            {familyOptions.map((family) => (
              <FilterCheckbox
                key={family}
                label={family}
                checked={activeFamilies.includes(family)}
                onChange={() => dispatch(toggleFamily(family))}
              />
            ))}
          </div>
        </AccordionItem>

        {!hideCategory && (
          <AccordionItem value="category" title="Category">
            <div className="flex flex-col gap-3">
              {categoryOptions.map((category) => (
                <FilterCheckbox
                  key={category}
                  label={category}
                  checked={activeCategories.includes(category)}
                  onChange={() => dispatch(toggleCategory(category))}
                />
              ))}
            </div>
          </AccordionItem>
        )}

        {!hideBrand && (
          <AccordionItem value="brand" title="Brand">
            <div className="flex flex-col gap-3">
              {brands.map((brand) => (
                <FilterCheckbox
                  key={brand.slug}
                  label={brand.name}
                  checked={activeBrands.includes(brand.slug)}
                  onChange={() => dispatch(toggleBrand(brand.slug))}
                />
              ))}
            </div>
          </AccordionItem>
        )}
      </Accordion>
    </div>
  )
}

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-text-muted">
      <span
        className={cn(
          'flex size-4 shrink-0 items-center justify-center rounded border transition-colors',
          checked ? 'border-accent bg-accent' : 'border-border-strong',
        )}
      >
        {checked && <span className="size-1.5 rounded-sm bg-accent-foreground" />}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      {label}
    </label>
  )
}
