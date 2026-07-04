import { Link } from 'react-router-dom'
import { FacebookIcon, InstagramIcon, XIcon } from '@/components/icons/SocialIcons'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { footerLinks } from '@/constants/nav'

const columns: { heading: string; links: { label: string; href: string }[] }[] = [
  { heading: 'Shop', links: footerLinks.shop },
  { heading: 'About', links: footerLinks.about },
  { heading: 'Support', links: footerLinks.support },
  { heading: 'Legal', links: footerLinks.legal },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <p className="font-display text-2xl tracking-[0.2em]">MAISON NOIR</p>
            <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
              An atelier of rare fragrance, crafted in small batches for the exacting few.
            </p>
            <form
              onSubmit={(event) => event.preventDefault()}
              className="mt-6 flex max-w-sm gap-2"
            >
              <Input
                type="email"
                required
                placeholder="Your email"
                aria-label="Email address"
                className="border-primary-foreground/20 bg-transparent text-primary-foreground placeholder:text-primary-foreground/50"
              />
              <Button type="submit" variant="secondary" className="shrink-0">
                Join
              </Button>
            </form>
            <div className="mt-8 flex gap-4">
              {[
                { Icon: InstagramIcon, label: 'Instagram' },
                { Icon: FacebookIcon, label: 'Facebook' },
                { Icon: XIcon, label: 'X (Twitter)' },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="rounded-full p-2 text-primary-foreground/70 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          </div>
          {columns.map((column) => (
            <div key={column.heading}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary-foreground/60">
                {column.heading}
              </h3>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 text-xs text-primary-foreground/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Maison Noir. All rights reserved.</p>
          <p>Crafted with care, worn with intention.</p>
        </div>
      </div>
    </footer>
  )
}
