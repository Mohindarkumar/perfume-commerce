import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  User,
  MapPin,
  Package,
  CreditCard,
  Bell,
  Award,
  Ticket,
  Gift,
  Wallet,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import { ROUTES } from '@/routes/paths'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard', href: ROUTES.account, icon: LayoutDashboard },
  { label: 'Profile', href: ROUTES.accountProfile, icon: User },
  { label: 'Addresses', href: ROUTES.accountAddresses, icon: MapPin },
  { label: 'Orders', href: ROUTES.accountOrders, icon: Package },
  { label: 'Payment Methods', href: ROUTES.accountPayments, icon: CreditCard },
  { label: 'Notifications', href: ROUTES.accountNotifications, icon: Bell },
  { label: 'Loyalty & Rewards', href: ROUTES.accountLoyalty, icon: Award },
  { label: 'Coupons', href: ROUTES.accountCoupons, icon: Ticket },
  { label: 'Gift Cards', href: ROUTES.accountGiftCards, icon: Gift },
  { label: 'Wallet', href: ROUTES.accountWallet, icon: Wallet },
  { label: 'Recently Viewed', href: ROUTES.accountRecentlyViewed, icon: Clock },
  { label: 'Security', href: ROUTES.accountSecurity, icon: ShieldCheck },
]

export function AccountLayout() {
  return (
    <div className="mx-auto max-w-[1600px] px-6 py-12 lg:px-10">
      <h1 className="mb-8 font-display text-3xl text-text">My Account</h1>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <nav aria-label="Account" className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === ROUTES.account}
              className={({ isActive }) =>
                cn(
                  'flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md px-3 py-2.5 text-sm transition-colors',
                  isActive ? 'bg-primary text-primary-foreground' : 'text-text-muted hover:bg-hover hover:text-text',
                )
              }
            >
              <item.icon className="size-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
