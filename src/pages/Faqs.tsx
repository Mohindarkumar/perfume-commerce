import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getFaqs } from '@/mocks/handlers/content'
import { Accordion, AccordionItem } from '@/components/ui/Accordion'
import { SkeletonText } from '@/components/ui/Skeleton'

export function FaqsPage() {
  const { data: faqs, isLoading } = useQuery({ queryKey: ['faqs'], queryFn: getFaqs })

  const grouped = useMemo(() => {
    if (!faqs) return []
    const categories = Array.from(new Set(faqs.map((faq) => faq.category)))
    return categories.map((category) => ({
      category,
      items: faqs.filter((faq) => faq.category === category),
    }))
  }, [faqs])

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">FAQs</p>
        <h1 className="font-display text-4xl text-text">Frequently Asked Questions</h1>
      </div>

      {isLoading ? (
        <SkeletonText lines={8} />
      ) : (
        <div className="flex flex-col gap-10">
          {grouped.map((group) => (
            <div key={group.category}>
              <h2 className="mb-2 font-display text-xl text-text">{group.category}</h2>
              <Accordion type="single">
                {group.items.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id} title={faq.question}>
                    <span id={faq.id}>{faq.answer}</span>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
