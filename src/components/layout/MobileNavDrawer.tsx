import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, User } from 'lucide-react'
import { Drawer } from '@/components/ui/Drawer'
import { primaryNav } from '@/constants/nav'
import { ROUTES } from '@/routes/paths'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { toggleMobileNav } from '@/store/slices/uiSlice'
import { cn } from '@/lib/utils'

export function MobileNavDrawer() {
  const isOpen = useAppSelector((state) => state.ui.isMobileNavOpen)
  const dispatch = useAppDispatch()
  const [expandedItem, setExpandedItem] = useState<string | null>(null)
  const close = () => dispatch(toggleMobileNav(false))

  return (
    <Drawer isOpen={isOpen} onClose={close} side="left" title="Menu" widthClassName="w-full max-w-xs">
      <nav aria-label="Mobile" className="flex flex-col divide-y divide-border px-6">
        {primaryNav.map((item) => {
          const isExpanded = expandedItem === item.label
          return (
            <div key={item.label}>
              <div className="flex items-center justify-between py-4">
                <Link
                  to={item.href}
                  onClick={close}
                  className="text-sm font-medium text-text"
                >
                  {item.label}
                </Link>
                {item.columns && (
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} submenu`}
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedItem(isExpanded ? null : item.label)}
                    className="p-1 text-text-muted"
                  >
                    <ChevronDown
                      className={cn('size-4 transition-transform duration-300', isExpanded && 'rotate-180')}
                    />
                  </button>
                )}
              </div>
              {item.columns && isExpanded && (
                <div className="flex flex-col gap-4 pb-4 pl-4">
                  {item.columns.map((column) => (
                    <div key={column.heading}>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-muted">
                        {column.heading}
                      </p>
                      <ul className="flex flex-col gap-2">
                        {column.links.map((link) => (
                          <li key={link.label}>
                            <Link to={link.href} onClick={close} className="text-sm text-text-muted">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
        <Link
          to={ROUTES.login}
          onClick={close}
          className="flex items-center gap-2 py-4 text-sm font-medium text-text"
        >
          <User className="size-4" /> Account
        </Link>
      </nav>
    </Drawer>
  )
}
