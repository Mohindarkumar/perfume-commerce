import { LegalPageLayout } from '@/components/layout/LegalPageLayout'

export function TermsOfServicePage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      lastUpdated="June 1, 2026"
      sections={[
        {
          heading: 'Acceptance of Terms',
          body: 'By accessing or using the Maison Noir website, you agree to be bound by these Terms of Service and our Privacy Policy.',
        },
        {
          heading: 'Orders and Payment',
          body: 'All orders are subject to acceptance and availability. Prices are listed in USD unless otherwise noted and may change without notice prior to order confirmation.',
        },
        {
          heading: 'Intellectual Property',
          body: 'All content on this site, including composition names, imagery, and branding, is the property of Maison Noir and may not be reproduced without written consent.',
        },
        {
          heading: 'Limitation of Liability',
          body: 'Maison Noir is not liable for indirect, incidental, or consequential damages arising from use of our products or services.',
        },
        {
          heading: 'Governing Law',
          body: 'These terms are governed by the laws of England and Wales.',
        },
      ]}
    />
  )
}
