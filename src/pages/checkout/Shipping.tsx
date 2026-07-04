import { useNavigate } from 'react-router-dom'
import { User } from 'lucide-react'
import { AddressForm } from '@/features/checkout/components/AddressForm'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setGuestCheckout, setShippingAddress, type CheckoutAddress } from '@/store/slices/checkoutSlice'
import { ROUTES } from '@/routes/paths'
import { cn } from '@/lib/utils'

export function CheckoutShippingPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const isGuestCheckout = useAppSelector((state) => state.checkout.isGuestCheckout)
  const shippingAddress = useAppSelector((state) => state.checkout.shippingAddress)

  function handleSubmit(address: CheckoutAddress) {
    dispatch(setShippingAddress(address))
    navigate(ROUTES.checkoutBilling)
  }

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 font-display text-2xl text-text">Shipping Address</h1>

      <div className="mb-8 flex gap-3 rounded-lg border border-border p-1">
        <button
          type="button"
          onClick={() => dispatch(setGuestCheckout(false))}
          className={cn(
            'flex flex-1 items-center justify-center gap-2 rounded-md py-2.5 text-sm transition-colors',
            !isGuestCheckout ? 'bg-primary text-primary-foreground' : 'text-text-muted',
          )}
        >
          <User className="size-4" /> Sign In
        </button>
        <button
          type="button"
          onClick={() => dispatch(setGuestCheckout(true))}
          className={cn(
            'flex flex-1 items-center justify-center gap-2 rounded-md py-2.5 text-sm transition-colors',
            isGuestCheckout ? 'bg-primary text-primary-foreground' : 'text-text-muted',
          )}
        >
          Guest Checkout
        </button>
      </div>

      <AddressForm defaultValues={shippingAddress} onSubmit={handleSubmit} submitLabel="Continue to Billing" />
    </div>
  )
}
