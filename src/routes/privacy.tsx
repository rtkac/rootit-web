import { createFileRoute } from '@tanstack/react-router'

import { Legal, type LegalSection } from '#/components/site/legal'
import { pageHead } from '#/lib/head'
import { SITE } from '#/lib/site'

const SECTIONS: LegalSection[] = [
  { title: 'Who is responsible', body: [`Rootit is provided by {{company_name}}, {{company_address}}. Contact us at ${SITE.email}.`] },
  {
    title: 'What stays on your iPhone',
    body: [
      'There is no Rootit account. Your name, goals, plans, earned and spent minutes and settings are stored on your device.',
      'The apps you choose to lock are selected in Apple’s Screen Time picker. Rootit cannot see which apps you chose, and has no access to your Screen Time data.',
    ],
  },
  {
    title: 'What the app sends to us',
    body: [
      'Usage events, processed by PostHog: for example that a timer started or finished, how many minutes it covered, how many apps were selected, which plan started a trial and whether a permission was granted.',
      'Crash reports, errors and performance measurements, processed by Sentry. We do not turn on the collection of personal details or screen recordings.',
      'These services receive technical data such as device model, operating system version and an identifier for the app installation.',
    ],
  },
  { title: 'Purchases', body: ['Subscriptions are sold and billed by Apple. We do not receive your payment card details.'] },
  {
    title: 'This website',
    body: [
      'This website sets no cookies and runs no analytics or advertising trackers. Our hosting provider, {{hosting_provider}}, keeps standard server logs. If you email us, we use your message to answer you.',
    ],
  },
  {
    title: 'Why we process data and for how long',
    body: ['We use the data above to run, fix and improve the app. Legal basis: {{legal_basis}}. Retention period: {{retention_period}}.'],
  },
  {
    title: 'Your rights',
    body: [
      `You can ask to access, correct or delete your data, or object to its use, by writing to ${SITE.email}. You can also complain to your data protection authority. Settings in the app can delete everything stored on your device.`,
    ],
  },
]

export const Route = createFileRoute('/privacy')({
  head: () => {
    const head = pageHead('/privacy', 'Privacy Policy | Rootit', 'How Rootit handles your data.')
    return { ...head, meta: [...head.meta, { name: 'robots', content: 'noindex' }] }
  },
  component: () => <Legal title="Privacy Policy" sections={SECTIONS} />,
})
