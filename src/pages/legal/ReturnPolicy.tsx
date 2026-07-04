import { LegalPageLayout } from '@/components/layout/LegalPageLayout'

export function ReturnPolicyPage() {
  return (
    <LegalPageLayout
      title="Return Policy"
      lastUpdated="June 1, 2026"
      sections={[
        {
          heading: 'Unopened Bottles',
          body: 'Unopened bottles may be returned within 30 days of delivery for a full refund to your original payment method.',
        },
        {
          heading: 'Opened Bottles',
          body: 'Opened bottles are eligible for store credit if returned within 14 days, provided at least 80% of the product remains.',
        },
        {
          heading: 'Final Sale Items',
          body: 'Limited and rare releases marked "Final Sale" are not eligible for return or exchange due to their extremely limited batch sizes.',
        },
        {
          heading: 'How to Start a Return',
          body: 'Initiate a return from your account order history, or contact our support team for assistance.',
        },
      ]}
    />
  )
}
