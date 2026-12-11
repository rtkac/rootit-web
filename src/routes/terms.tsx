import { createFileRoute } from '@tanstack/react-router'

import { Legal, type LegalSection } from '#/components/site/legal'
import { pageHead } from '#/lib/head'
import { SITE } from '#/lib/site'

const SECTIONS: LegalSection[] = [
  {
    title: 'The agreement',
    body: [
      'These terms apply to the Rootit app and this website, provided by {{company_name}}, {{company_address}}. The app is also subject to Apple’s standard end user licence agreement.',
    ],
  },
  {
    title: 'What Rootit does',
    body: [
      'Rootit locks apps you choose using Apple’s Screen Time system and unlocks them for minutes you earn with timed activities. It is a habit tool, not medical advice or treatment, and not a security or parental control guarantee.',
    ],
  },
  {
    title: 'Subscriptions and trial',
    body: [
      'Using Rootit needs a subscription, monthly or yearly, with a 3 day free trial. The price for your country is shown before you subscribe.',
      'Apple charges your account when the trial ends. The subscription renews automatically unless you cancel at least 24 hours before the period ends, in your iPhone Settings under Subscriptions. Deleting the app does not cancel it.',
    ],
  },
  { title: 'Refunds', body: ['Apple handles refunds for App Store purchases. You can request one at reportaproblem.apple.com.'] },
  { title: 'Fair use', body: ['Do not copy, resell or interfere with the app or the website.'] },
  {
    title: 'Liability and law',
    body: [
      'Rootit is provided as is, to the extent the law allows. Your consumer rights are not affected. Governing law: {{governing_law}}.',
    ],
  },
  { title: 'Contact', body: [`Questions about these terms: ${SITE.email}.`] },
]

export const Route = createFileRoute('/terms')({
  head: () => {
    const head = pageHead('/terms', 'Terms of Use | Rootit', 'The terms for using Rootit.')
    return { ...head, meta: [...head.meta, { name: 'robots', content: 'noindex' }] }
  },
  component: () => <Legal title="Terms of Use" sections={SECTIONS} />,
})
