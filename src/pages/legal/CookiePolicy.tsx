import { LegalPageLayout } from '@/components/layout/LegalPageLayout'

export function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      lastUpdated="June 1, 2026"
      sections={[
        {
          heading: 'What Are Cookies',
          body: 'Cookies are small text files stored on your device that help us remember your preferences and understand how you use our site.',
        },
        {
          heading: 'Types of Cookies We Use',
          body: 'Essential cookies (required for cart and checkout functionality), analytics cookies (to understand site usage), and preference cookies (to remember your theme and settings).',
        },
        {
          heading: 'Managing Cookies',
          body: 'Most browsers allow you to control cookies through their settings. Disabling essential cookies may affect site functionality such as your shopping bag.',
        },
      ]}
    />
  )
}
