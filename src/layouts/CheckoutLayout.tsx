import { Link, Outlet, useLocation } from 'react-router-dom'
import { Check, Lock } from 'lucide-react'
import { ROUTES } from '@/routes/paths'
import { cn } from '@/lib/utils'

const steps = [
  { key: 'shipping', label: 'Shipping', path: ROUTES.checkoutShipping },
  { key: 'billing', label: 'Billing', path: ROUTES.checkoutBilling },
  { key: 'payment', label: 'Payment', path: ROUTES.checkoutPayment },
  { key: 'review', label: 'Review', path: ROUTES.checkoutReview },
]

export function CheckoutLayout() {
  const location = useLocation()
  const currentIndex = steps.findIndex((step) => step.path === location.pathname)

  return (
    <div className="min-h-svh bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link to={ROUTES.home} className="font-display text-xl tracking-[0.2em] text-text">
            MAISON NOIR
          </Link>
          <p className="flex items-center gap-1.5 text-xs text-text-muted">
            <Lock className="size-3.5" /> Secure Checkout
          </p>
        </div>
      </header>

      {currentIndex >= 0 && (
        <div className="border-b border-border bg-surface-raised">
          <div className="mx-auto flex max-w-5xl items-center gap-2 px-6 py-4">
            {steps.map((step, index) => (
              <div key={step.key} className="flex flex-1 items-center gap-2">
                <span
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-full text-xs',
                    index < currentIndex && 'bg-accent text-accent-foreground',
                    index === currentIndex && 'bg-primary text-primary-foreground',
                    index > currentIndex && 'bg-border-strong text-text-muted',
                  )}
                >
                  {index < currentIndex ? <Check className="size-3.5" /> : index + 1}
                </span>
                <span
                  className={cn(
                    'text-xs font-medium',
                    index <= currentIndex ? 'text-text' : 'text-text-muted',
                  )}
                >
                  {step.label}
                </span>
                {index < steps.length - 1 && <div className="h-px flex-1 bg-border-strong" />}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-5xl px-6 py-12">
        <Outlet />
      </div>
    </div>
  )
}
