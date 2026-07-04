import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { clearCart } from '@/store/slices/cartSlice'
import { setSimulatedResult, type PaymentResult } from '@/store/slices/checkoutSlice'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { formatPrice, cn } from '@/lib/utils'
import { ROUTES } from '@/routes/paths'

const methodLabels: Record<string, string> = {
  card: 'Credit / Debit Card',
  upi: 'UPI',
  'net-banking': 'Net Banking',
  wallet: 'Wallet',
  bnpl: 'Buy Now, Pay Later',
  cod: 'Cash on Delivery',
}

export function CheckoutReviewPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const items = useAppSelector((state) => state.cart.items)
  const shippingAddress = useAppSelector((state) => state.checkout.shippingAddress)
  const paymentMethod = useAppSelector((state) => state.checkout.paymentMethod)
  const simulatedResult = useAppSelector((state) => state.checkout.simulatedResult)
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)

  const subtotal = items.reduce((total, item) => total + item.unitPrice * item.quantity, 0)
  const shipping = subtotal >= 150 ? 0 : 12
  const tax = Math.round(subtotal * 0.08)
  const total = subtotal + shipping + tax

  function handlePlaceOrder() {
    setIsPlacingOrder(true)
    const orderId = `ORD-${Math.floor(10000 + Math.random() * 89999)}`
    // TRACK2: real order + payment gateway submission.
    window.setTimeout(() => {
      if (simulatedResult === 'success') dispatch(clearCart())
      navigate(ROUTES.orderConfirmation.replace(':orderId', orderId), {
        state: { result: simulatedResult, total },
      })
    }, 1200)
  }

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 font-display text-2xl text-text">Review Your Order</h1>

      <div className="mb-6 rounded-lg border border-border">
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-4 p-4">
              <img src={item.image} alt="" className="size-14 rounded-md object-cover" />
              <div className="flex-1">
                <p className="text-sm text-text">{item.name}</p>
                <p className="text-xs text-text-muted">
                  {item.variantLabel} · Qty {item.quantity}
                </p>
              </div>
              <p className="text-sm font-medium text-text">{formatPrice(item.unitPrice * item.quantity)}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 border-t border-border p-4 text-sm">
          <div className="flex justify-between text-text-muted">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-text-muted">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
          </div>
          <div className="flex justify-between text-text-muted">
            <span>Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2 font-medium text-text">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border p-4 text-sm">
          <p className="mb-1 font-medium text-text">Shipping To</p>
          <p className="text-text-muted">{shippingAddress.fullName || '—'}</p>
          <p className="text-text-muted">{shippingAddress.line1}</p>
          <p className="text-text-muted">{shippingAddress.city}</p>
        </div>
        <div className="rounded-lg border border-border p-4 text-sm">
          <p className="mb-1 font-medium text-text">Payment Method</p>
          <p className="text-text-muted">{methodLabels[paymentMethod]}</p>
        </div>
      </div>

      <div className="mb-8 rounded-lg border border-dashed border-border-strong p-4">
        <Select
          label="Simulate payment result (Phase 1 preview only)"
          value={simulatedResult}
          onChange={(event) => dispatch(setSimulatedResult(event.target.value as PaymentResult))}
          options={[
            { value: 'success', label: 'Success' },
            { value: 'failed', label: 'Failed' },
            { value: 'pending', label: 'Pending' },
          ]}
        />
      </div>

      <Button
        onClick={handlePlaceOrder}
        isLoading={isPlacingOrder}
        disabled={items.length === 0}
        className={cn('w-full')}
        size="lg"
      >
        Place Order — {formatPrice(total)}
      </Button>
    </div>
  )
}
