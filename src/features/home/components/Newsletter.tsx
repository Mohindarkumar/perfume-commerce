import { useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    // TRACK2: submit to real newsletter/CRM endpoint.
    setIsSubscribed(true)
  }

  return (
    <section className="bg-surface-raised py-24">
      <RevealGroup className="mx-auto flex max-w-xl flex-col items-center px-6 text-center" viewportAmount={0.6}>
        <RevealItem>
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">Stay Close</p>
        </RevealItem>
        <RevealItem>
          <h2 className="font-display text-3xl text-text">Join the private list</h2>
        </RevealItem>
        <RevealItem>
          <p className="mt-3 text-sm text-text-muted">
            Early access to limited releases, atelier notes, and invitations to seasonal
            tastings — no more than twice a month.
          </p>
        </RevealItem>
        <RevealItem className="mt-8 w-full max-w-sm">
          {isSubscribed ? (
            <p className="flex items-center justify-center gap-2 text-sm font-medium text-success">
              <Check className="size-4" /> You're on the list.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                aria-label="Email address"
              />
              <Button type="submit" className="shrink-0">
                Subscribe
              </Button>
            </form>
          )}
        </RevealItem>
      </RevealGroup>
    </section>
  )
}
