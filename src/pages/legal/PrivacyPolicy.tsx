import { LegalPageLayout } from '@/components/layout/LegalPageLayout'

export function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="June 1, 2026"
      sections={[
        {
          heading: 'Information We Collect',
          body: 'We collect information you provide directly (name, email, shipping address, payment details) and information collected automatically (browsing behavior, device information, cookies).',
        },
        {
          heading: 'How We Use Your Information',
          body: 'We use your information to fulfill orders, personalize your experience, communicate with you about your account, and improve our products and services.',
        },
        {
          heading: 'Sharing Your Information',
          body: 'We do not sell your personal information. We share data only with service providers necessary to fulfill your order (payment processors, shipping carriers) under strict confidentiality agreements.',
        },
        {
          heading: 'Your Rights',
          body: 'You may request access to, correction of, or deletion of your personal data at any time from your account security settings or by contacting our support team.',
        },
        {
          heading: 'Contact Us',
          body: 'Questions about this policy can be directed to privacy@maisonnoir.example.',
        },
      ]}
    />
  )
}
