import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons/SocialIcons'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export function ContactPage() {
  const { showToast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setIsSubmitting(true)
    // TRACK2: real contact form submission.
    window.setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      showToast({ variant: 'success', title: 'Message sent' })
    }, 800)
  }

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-10">
      <div className="mb-12 max-w-lg">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">Contact Us</p>
        <h1 className="font-display text-4xl text-text">We'd love to hear from you.</h1>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-6">
          <ContactRow icon={Mail} label="Email" value="concierge@maisonnoir.example" />
          <ContactRow icon={Phone} label="Phone" value="+44 20 7946 0958" />
          <ContactRow icon={MapPin} label="Boutique" value="14 Mount Street, Mayfair, London" />
          <a
            href="https://wa.me/442079460958"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-lg border border-border p-4 text-sm text-text transition-colors hover:border-accent"
          >
            <WhatsAppIcon className="size-5 text-success" />
            Chat with us on WhatsApp
          </a>
        </div>

        <div>
          {isSubmitted ? (
            <div className="rounded-lg border border-border p-8 text-center">
              <p className="font-display text-xl text-text">Message sent</p>
              <p className="mt-2 text-sm text-text-muted">We typically respond within one business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="Name" required />
                <Input type="email" label="Email" required />
              </div>
              <Input label="Subject" required />
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-text">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={6}
                  className="w-full rounded-md border border-border-strong bg-surface px-4 py-3 text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:border-accent"
                />
              </div>
              <Button type="submit" isLoading={isSubmitting} className="self-start">
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

function ContactRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-muted text-accent">
        <Icon className="size-4" />
      </span>
      <div>
        <p className="text-xs uppercase tracking-widest text-text-muted">{label}</p>
        <p className="text-sm text-text">{value}</p>
      </div>
    </div>
  )
}
