import { Outlet } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileNavDrawer } from '@/components/layout/MobileNavDrawer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { SearchOverlay } from '@/components/layout/SearchOverlay'
import { ChatWidget } from '@/components/layout/ChatWidget'
import { QuickViewModal } from '@/features/products/components/QuickViewModal'
import { useTheme } from '@/hooks/useTheme'

export function MainLayout() {
  useTheme()

  return (
    <div className="flex min-h-svh flex-col bg-background text-text">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileNavDrawer />
      <CartDrawer />
      <SearchOverlay />
      <ChatWidget />
      <QuickViewModal />
    </div>
  )
}
