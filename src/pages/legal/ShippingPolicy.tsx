import { LegalPageLayout } from '@/components/layout/LegalPageLayout'

export function ShippingPolicyPage() {
  return (
    <LegalPageLayout
      title="Shipping Policy"
      lastUpdated="June 1, 2026"
      sections={[
        {
          heading: 'Processing Time',
          body: 'Orders are processed within 1–2 business days. You will receive a confirmation email once your order ships.',
        },
        {
          heading: 'Shipping Rates & Delivery Estimates',
          body: 'Standard shipping (3–5 business days) is free on orders over $150, otherwise a flat $12 fee applies. Expedited (1–2 business days) options are available at checkout.',
        },
        {
          heading: 'International Shipping',
          body: 'We ship to over 38 countries. International orders may be subject to customs duties and taxes, which are the responsibility of the recipient.',
        },
        {
          heading: 'Tracking Your Order',
          body: 'Once shipped, tracking information is available from your account order history or the link in your shipping confirmation email.',
        },
      ]}
    />
  )
}
