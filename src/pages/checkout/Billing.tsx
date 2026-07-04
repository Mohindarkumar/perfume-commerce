import { useNavigate } from 'react-router-dom'
import { AddressForm } from '@/features/checkout/components/AddressForm'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setBillingAddress, setBillingSameAsShipping, type CheckoutAddress } from '@/store/slices/checkoutSlice'
import { LinkButton } from '@/components/ui/Button'
import { ROUTES } from '@/routes/paths'

export function CheckoutBillingPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const billingSameAsShipping = useAppSelector((state) => state.checkout.billingSameAsShipping)
  const billingAddress = useAppSelector((state) => state.checkout.billingAddress)
  const shippingAddress = useAppSelector((state) => state.checkout.shippingAddress)

  function handleSubmit(address: CheckoutAddress) {
    dispatch(setBillingAddress(address))
    navigate(ROUTES.checkoutPayment)
  }

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 font-display text-2xl text-text">Billing Address</h1>

      <label className="mb-8 flex items-center gap-2 text-sm text-text">
        <input
          type="checkbox"
          checked={billingSameAsShipping}
          onChange={(event) => dispatch(setBillingSameAsShipping(event.target.checked))}
          className="rounded border-border-strong"
        />
        Same as shipping address
      </label>

      {billingSameAsShipping ? (
        <div>
          <div className="rounded-lg border border-border p-5 text-sm text-text-muted">
            <p className="text-text">{shippingAddress.fullName || 'No shipping address set yet'}</p>
            <p>{shippingAddress.line1}</p>
            <p>
              {shippingAddress.city}, {shippingAddress.postalCode}
            </p>
            <p>{shippingAddress.country}</p>
          </div>
          <LinkButton
            to={ROUTES.checkoutPayment}
            showArrow
            className="mt-6"
            onClick={() => dispatch(setBillingAddress(shippingAddress))}
          >
            Continue to Payment
          </LinkButton>
        </div>
      ) : (
        <AddressForm defaultValues={billingAddress} onSubmit={handleSubmit} submitLabel="Continue to Payment" />
      )}
    </div>
  )
}
