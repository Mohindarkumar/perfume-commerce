import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { primaryNav } from '@/constants/nav'
import { ROUTES } from '@/routes/paths'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { toggleCartDrawer, toggleMobileNav, toggleSearchOverlay } from '@/store/slices/uiSlice'
import { MegaMenuPanel } from '@/components/layout/MegaMenuPanel'
import { cn } from '@/lib/utils'

export function Header() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const dispatch = useAppDispatch()
  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  )
  const wishlistCount = useAppSelector((state) => state.wishlist.productIds.length)

  const activeNavItem = primaryNav.find((item) => item.label === hoveredItem)

  return (
    <header
      className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur-md"
      onMouseLeave={() => setHoveredItem(null)}
    >
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-6 px-6 lg:px-10">
        <button
          type="button"
          onClick={() => dispatch(toggleMobileNav(true))}
          aria-label="Open menu"
          className="rounded-full p-2 text-text transition-colors hover:bg-hover lg:hidden"
        >
          <Menu className="size-5" />
        </button>

        <Link
          to={ROUTES.home}
          className="whitespace-nowrap font-display text-lg font-medium tracking-[0.15em] text-text sm:text-2xl sm:tracking-[0.2em]"
        >
          MAISON NOIR
        </Link>

        <nav aria-label="Primary" className="hidden gap-8 lg:flex">
          {primaryNav.map((item) => (
            <div key={item.label} onMouseEnter={() => setHoveredItem(item.label)}>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-sm font-medium tracking-wide text-text-muted transition-colors duration-200 hover:text-text',
                    isActive && 'text-text',
                  )
                }
              >
                {item.label}
              </NavLink>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => dispatch(toggleSearchOverlay(true))}
            aria-label="Search"
            className="rounded-full p-2.5 text-text transition-colors hover:bg-hover"
          >
            <Search className="size-5" />
          </button>
          <Link
            to={ROUTES.wishlist}
            aria-label={`Wishlist, ${wishlistCount} items`}
            className="relative hidden rounded-full p-2.5 text-text transition-colors hover:bg-hover sm:inline-flex"
          >
            <Heart className="size-5" />
            {wishlistCount > 0 && <CountBadge count={wishlistCount} />}
          </Link>
          <Link
            to={ROUTES.login}
            aria-label="Account"
            className="hidden rounded-full p-2.5 text-text transition-colors hover:bg-hover sm:inline-flex"
          >
            <User className="size-5" />
          </Link>
          <button
            type="button"
            onClick={() => dispatch(toggleCartDrawer(true))}
            aria-label={`Cart, ${cartCount} items`}
            className="relative rounded-full p-2.5 text-text transition-colors hover:bg-hover"
          >
            <ShoppingBag className="size-5" />
            {cartCount > 0 && <CountBadge count={cartCount} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {activeNavItem?.columns && (
          <MegaMenuPanel item={activeNavItem} onClose={() => setHoveredItem(null)} />
        )}
      </AnimatePresence>
    </header>
  )
}

function CountBadge({ count }: { count: number }) {
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-accent text-[0.625rem] font-semibold text-accent-foreground"
    >
      {count}
    </motion.span>
  )
}
