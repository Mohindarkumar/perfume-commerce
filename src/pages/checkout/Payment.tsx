import { Banknote, CreditCard, Landmark, Smartphone, Truck, Wallet } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { LinkButton } from '@/components/ui/Button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setPaymentMethod, type PaymentMethodType } from '@/store/slices/checkoutSlice'
import { ROUTES } from '@/routes/paths'
import { cn } from '@/lib/utils'

const methods: Array<{ value: PaymentMethodType; label: string; icon: typeof CreditCard }> = [
  { value: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { value: 'upi', label: 'UPI', icon: Smartphone },
  { value: 'net-banking', label: 'Net Banking', icon: Landmark },
  { value: 'wallet', label: 'Wallet', icon: Wallet },
  { value: 'bnpl', label: 'Buy Now, Pay Later', icon: Banknote },
  { value: 'cod', label: 'Cash on Delivery', icon: Truck },
]

export function CheckoutPaymentPage() {
  const dispatch = useAppDispatch()
  const paymentMethod = useAppSelector((state) => state.checkout.paymentMethod)

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 font-display text-2xl text-text">Payment Method</h1>

      <div className="mb-6 grid grid-cols-2 gap-3">
        {methods.map((method) => (
          <button
            key={method.value}
            type="button"
            onClick={() => dispatch(setPaymentMethod(method.value))}
            className={cn(
              'flex items-center gap-2.5 rounded-lg border px-4 py-3 text-left text-sm transition-colors',
              paymentMethod === method.value
                ? 'border-accent bg-accent-muted text-text'
                : 'border-border-strong text-text-muted hover:border-accent',
            )}
          >
            <method.icon className="size-4 shrink-0" />
            {method.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border p-5">
        {paymentMethod === 'card' && (
          <div className="flex flex-col gap-4">
            <Input label="Card Number" placeholder="4242 4242 4242 4242" required />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Expiry" placeholder="MM/YY" required />
              <Input label="CVC" placeholder="123" required />
            </div>
            <Input label="Name on Card" required />
          </div>
        )}
        {paymentMethod === 'upi' && <Input label="UPI ID" placeholder="yourname@upi" required />}
        {paymentMethod === 'net-banking' && (
          <p className="text-sm text-text-muted">You'll be redirected to your bank's secure portal to complete payment.</p>
        )}
        {paymentMethod === 'wallet' && (
          <p className="text-sm text-text-muted">Pay using your Maison Noir wallet balance or a linked mobile wallet.</p>
        )}
        {paymentMethod === 'bnpl' && (
          <p className="text-sm text-text-muted">Split your payment into 4 interest-free installments.</p>
        )}
        {paymentMethod === 'cod' && (
          <p className="text-sm text-text-muted">Pay in cash when your order arrives. A small COD fee may apply.</p>
        )}
      </div>

      <LinkButton to={ROUTES.checkoutReview} showArrow className="mt-6">
        Review Order
      </LinkButton>
    </div>
  )
}
