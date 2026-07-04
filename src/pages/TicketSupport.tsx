import { useState, type FormEvent } from 'react'
import { LifeBuoy } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'

const pastTickets = [
  { id: 'TCK-2291', subject: 'Order arrived with a damaged cap', status: 'Resolved', date: 'May 12, 2026' },
  { id: 'TCK-2304', subject: 'Question about refill program', status: 'In Progress', date: 'Jun 2, 2026' },
]

export function TicketSupportPage() {
  const { showToast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setIsSubmitting(true)
    // TRACK2: real ticketing system integration.
    window.setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      showToast({ variant: 'success', title: 'Ticket submitted' })
    }, 800)
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <div className="mb-10 text-center">
        <LifeBuoy className="mx-auto mb-3 size-8 text-accent" />
        <h1 className="font-display text-3xl text-text">Ticket Support</h1>
        <p className="mt-2 text-sm text-text-muted">Can't find an answer? Submit a ticket and we'll follow up by email.</p>
      </div>

      {isSubmitted ? (
        <div className="rounded-lg border border-border p-8 text-center">
          <p className="font-display text-xl text-text">Ticket submitted</p>
          <p className="mt-2 text-sm text-text-muted">Our team typically responds within 24 hours.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mb-12 flex flex-col gap-4 rounded-lg border border-border p-6">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Order Number" placeholder="ORD-XXXXX" />
            <Select
              label="Category"
              options={[
                { value: 'order', label: 'Order Issue' },
                { value: 'product', label: 'Product Question' },
                { value: 'billing', label: 'Billing' },
                { value: 'other', label: 'Other' },
              ]}
              placeholder="Select a category"
            />
          </div>
          <Input label="Subject" required />
          <div>
            <label htmlFor="ticket-details" className="mb-1.5 block text-sm font-medium text-text">
              Details
            </label>
            <textarea
              id="ticket-details"
              required
              rows={5}
              className="w-full rounded-md border border-border-strong bg-surface px-4 py-3 text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:border-accent"
            />
          </div>
          <Button type="submit" isLoading={isSubmitting} className="self-start">
            Submit Ticket
          </Button>
        </form>
      )}

      <h2 className="mb-4 font-display text-xl text-text">Your Tickets</h2>
      <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
        {pastTickets.map((ticket) => (
          <div key={ticket.id} className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm font-medium text-text">{ticket.subject}</p>
              <p className="text-xs text-text-muted">
                {ticket.id} · {ticket.date}
              </p>
            </div>
            <Badge variant={ticket.status === 'Resolved' ? 'success' : 'accent'}>{ticket.status}</Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
