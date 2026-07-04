import type { FormEvent } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import type { CheckoutAddress } from '@/store/slices/checkoutSlice'

export function AddressForm({
  defaultValues,
  onSubmit,
  submitLabel,
}: {
  defaultValues?: CheckoutAddress
  onSubmit: (address: CheckoutAddress) => void
  submitLabel: string
}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    onSubmit({
      fullName: String(formData.get('fullName') ?? ''),
      line1: String(formData.get('line1') ?? ''),
      city: String(formData.get('city') ?? ''),
      postalCode: String(formData.get('postalCode') ?? ''),
      country: String(formData.get('country') ?? ''),
      phone: String(formData.get('phone') ?? ''),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input name="fullName" label="Full Name" required defaultValue={defaultValues?.fullName} />
      <Input name="line1" label="Address" required defaultValue={defaultValues?.line1} />
      <div className="grid grid-cols-2 gap-4">
        <Input name="city" label="City" required defaultValue={defaultValues?.city} />
        <Input name="postalCode" label="Postal Code" required defaultValue={defaultValues?.postalCode} />
      </div>
      <Input name="country" label="Country" required defaultValue={defaultValues?.country} />
      <Input name="phone" type="tel" label="Phone" required defaultValue={defaultValues?.phone} />
      <Button type="submit" showArrow className="mt-2 self-start">
        {submitLabel}
      </Button>
    </form>
  )
}
