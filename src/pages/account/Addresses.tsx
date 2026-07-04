import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MapPin, Pencil, Plus, Trash2 } from 'lucide-react'
import { getAddresses } from '@/mocks/handlers/account'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { SkeletonText } from '@/components/ui/Skeleton'
import { useToast } from '@/components/ui/Toast'

export function AddressesPage() {
  const { data: addresses, isLoading } = useQuery({ queryKey: ['addresses'], queryFn: getAddresses })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { showToast } = useToast()

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl text-text">Saved Addresses</h2>
        <Button size="sm" icon={<Plus className="size-4" />} onClick={() => setIsModalOpen(true)}>
          Add Address
        </Button>
      </div>

      {isLoading ? (
        <SkeletonText lines={5} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {addresses?.map((address) => (
            <div key={address.id} className="rounded-lg border border-border p-5">
              <div className="mb-2 flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-sm font-medium text-text">
                  <MapPin className="size-3.5 text-accent" /> {address.label}
                </p>
                {address.isDefault && <Badge variant="accent">Default</Badge>}
              </div>
              <p className="text-sm text-text-muted">{address.fullName}</p>
              <p className="text-sm text-text-muted">
                {address.line1}
                {address.line2 ? `, ${address.line2}` : ''}
              </p>
              <p className="text-sm text-text-muted">
                {address.city}, {address.postalCode}
              </p>
              <p className="text-sm text-text-muted">{address.country}</p>
              <div className="mt-4 flex gap-4 text-sm">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-1 text-text-muted hover:text-text"
                >
                  <Pencil className="size-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => showToast({ variant: 'info', title: 'Address removed' })}
                  className="flex items-center gap-1 text-text-muted hover:text-error"
                >
                  <Trash2 className="size-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Address">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setIsModalOpen(false)
            showToast({ variant: 'success', title: 'Address saved' })
          }}
          className="flex flex-col gap-4"
        >
          <Input label="Full Name" required />
          <Input label="Address Line 1" required />
          <Input label="Address Line 2" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="City" required />
            <Input label="Postal Code" required />
          </div>
          <Input label="Country" required />
          <Input type="tel" label="Phone" required />
          <Button type="submit" className="mt-2">
            Save Address
          </Button>
        </form>
      </Modal>
    </div>
  )
}
