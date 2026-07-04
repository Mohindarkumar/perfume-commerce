import { Minus, Plus, X } from 'lucide-react'
import { Drawer } from '@/components/ui/Drawer'
import { LinkButton } from '@/components/ui/Button'
import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/routes/paths'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { toggleCartDrawer } from '@/store/slices/uiSlice'
import { removeItem, updateQuantity } from '@/store/slices/cartSlice'
import { formatPrice } from '@/lib/utils'

export function CartDrawer() {
  const isOpen = useAppSelector((state) => state.ui.isCartDrawerOpen)
  const items = useAppSelector((state) => state.cart.items)
  const dispatch = useAppDispatch()
  const close = () => dispatch(toggleCartDrawer(false))
  const subtotal = items.reduce((total, item) => total + item.unitPrice * item.quantity, 0)

  return (
    <Drawer isOpen={isOpen} onClose={close} title={`Your Bag (${items.length})`}>
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="text-sm text-text-muted">Your bag is empty.</p>
          <Button variant="outline" size="sm" onClick={close}>
            Continue Shopping
          </Button>
        </div>
      ) : (
        <div className="flex h-full flex-col">
          <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 py-5">
                <div className="size-20 shrink-0 overflow-hidden rounded-md bg-surface-raised">
                  <img src={item.image} alt={item.name} className="size-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-text">{item.name}</p>
                      <p className="text-xs text-text-muted">{item.variantLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(removeItem(item.id))}
                      aria-label={`Remove ${item.name}`}
                      className="text-text-muted transition-colors hover:text-error"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-full border border-border-strong px-2 py-1">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                        }
                        className="text-text-muted hover:text-text"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-4 text-center text-xs">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                        }
                        className="text-text-muted hover:text-text"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-medium text-text">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="border-t border-border px-6 py-6">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-text-muted">Subtotal</span>
              <span className="font-medium text-text">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex flex-col gap-3">
              <LinkButton variant="outline" onClick={close} to={ROUTES.cart}>
                View Bag
              </LinkButton>
              <LinkButton showArrow onClick={close} to={ROUTES.checkout}>
                Checkout
              </LinkButton>
            </div>
          </div>
        </div>
      )}
    </Drawer>
  )
}
