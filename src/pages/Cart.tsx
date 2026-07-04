import { useState, type FormEvent } from 'react'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { removeItem, updateQuantity, applyCoupon, removeCoupon } from '@/store/slices/cartSlice'
import { Input } from '@/components/ui/Input'
import { Button, LinkButton } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { formatPrice } from '@/lib/utils'
import { ROUTES } from '@/routes/paths'

const FREE_SHIPPING_THRESHOLD = 150
const SHIPPING_FLAT_RATE = 12
const TAX_RATE = 0.08

export function CartPage() {
  const items = useAppSelector((state) => state.cart.items)
  const couponCode = useAppSelector((state) => state.cart.couponCode)
  const dispatch = useAppDispatch()
  const { showToast } = useToast()
  const [couponInput, setCouponInput] = useState('')

  const subtotal = items.reduce((total, item) => total + item.unitPrice * item.quantity, 0)
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT_RATE
  const discount = couponCode ? Math.round(subtotal * 0.1) : 0
  const tax = Math.round((subtotal - discount) * TAX_RATE)
  const total = subtotal - discount + shipping + tax

  function handleApplyCoupon(event: FormEvent) {
    event.preventDefault()
    if (!couponInput.trim()) return
    dispatch(applyCoupon(couponInput.trim().toUpperCase()))
    showToast({ variant: 'success', title: 'Coupon applied', description: '10% off your order' })
    setCouponInput('')
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-6 py-24 text-center">
        <ShoppingBag className="size-8 text-text-muted opacity-40" />
        <h1 className="font-display text-2xl text-text">Your bag is empty</h1>
        <p className="text-sm text-text-muted">Looks like you haven't added anything yet.</p>
        <LinkButton to={ROUTES.shop} showArrow>
          Browse Fragrances
        </LinkButton>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-10">
      <h1 className="mb-10 font-display text-3xl text-text">Your Bag</h1>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="flex flex-col divide-y divide-border">
          {items.map((item) => (
            <li key={item.id} className="flex gap-5 py-6">
              <div className="size-24 shrink-0 overflow-hidden rounded-md bg-surface-raised">
                <img src={item.image} alt={item.name} className="size-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-lg text-text">{item.name}</p>
                    <p className="text-sm text-text-muted">{item.variantLabel}</p>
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
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 rounded-full border border-border-strong px-3 py-1.5">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                    >
                      <Minus className="size-3.5 text-text-muted" />
                    </button>
                    <span className="w-4 text-center text-sm">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                    >
                      <Plus className="size-3.5 text-text-muted" />
                    </button>
                  </div>
                  <p className="font-medium text-text">{formatPrice(item.unitPrice * item.quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-lg border border-border p-6">
          <h2 className="mb-5 font-display text-xl text-text">Order Summary</h2>

          {couponCode ? (
            <div className="mb-4 flex items-center justify-between rounded-md bg-accent-muted px-3 py-2 text-sm">
              <span className="text-text">{couponCode} applied</span>
              <button type="button" onClick={() => dispatch(removeCoupon())} className="text-text-muted hover:text-error">
                <X className="size-3.5" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleApplyCoupon} className="mb-5 flex gap-2">
              <Input
                value={couponInput}
                onChange={(event) => setCouponInput(event.target.value)}
                placeholder="Coupon code"
                aria-label="Coupon code"
              />
              <Button type="submit" variant="outline" className="shrink-0">
                Apply
              </Button>
            </form>
          )}

          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between text-text-muted">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-success">
                <span>Discount</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-text-muted">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-text-muted">
              <span>Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-border pt-3 text-base font-medium text-text">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          {shipping > 0 && (
            <p className="mt-3 text-xs text-text-muted">
              Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.
            </p>
          )}

          <LinkButton to={ROUTES.checkoutShipping} showArrow className="mt-6 w-full">
            Proceed to Checkout
          </LinkButton>
        </div>
      </div>
    </div>
  )
}
