import type { ReactNode } from 'react'

export interface LegalSection {
  heading: string
  body: ReactNode
}

export function LegalPageLayout({
  title,
  lastUpdated,
  sections,
}: {
  title: string
  lastUpdated: string
  sections: LegalSection[]
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-3xl text-text">{title}</h1>
      <p className="mt-2 text-sm text-text-muted">Last updated {lastUpdated}</p>

      <div className="mt-10 flex flex-col gap-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-2 font-display text-xl text-text">{section.heading}</h2>
            <div className="text-sm leading-relaxed text-text-muted">{section.body}</div>
          </section>
        ))}
      </div>
    </div>
  )
}
