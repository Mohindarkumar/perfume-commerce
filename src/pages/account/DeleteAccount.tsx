import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { ROUTES } from '@/routes/paths'

export function DeleteAccountPage() {
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [confirmText, setConfirmText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  function handleDelete() {
    setIsDeleting(true)
    // TRACK2: real account deletion call.
    window.setTimeout(() => {
      navigate(ROUTES.home)
    }, 900)
  }

  return (
    <div className="max-w-lg">
      <div className="rounded-lg border border-error/30 p-6">
        <AlertTriangle className="mb-3 size-6 text-error" />
        <h2 className="font-display text-xl text-text">Delete your account</h2>
        <p className="mt-2 text-sm text-text-muted">
          This action is permanent. All your orders, saved addresses, loyalty points, and
          wishlist will be permanently deleted and cannot be recovered.
        </p>
        <Button variant="outline" className="mt-6 border-error text-error hover:border-error" onClick={() => setIsModalOpen(true)}>
          Delete My Account
        </Button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Are you absolutely sure?"
        description='Type "DELETE" to confirm. This cannot be undone.'
      >
        <Input value={confirmText} onChange={(event) => setConfirmText(event.target.value)} placeholder="DELETE" />
        <div className="mt-6 flex gap-3">
          <Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
          <Button
            className="flex-1 bg-error hover:shadow-none"
            disabled={confirmText !== 'DELETE'}
            isLoading={isDeleting}
            onClick={handleDelete}
          >
            Delete Account
          </Button>
        </div>
      </Modal>
    </div>
  )
}
