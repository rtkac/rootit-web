import { createFileRoute } from '@tanstack/react-router'

import { Legal, type LegalSection } from '#/components/site/legal'
import { pageHead } from '#/lib/head'
import { legalSchema } from '#/lib/schema'
import { SITE } from '#/lib/site'

// Every statement here is checked against the app's code (rootit repo, commit 7466e87) and this website. Evidence, open
// questions, assumptions and the comparison with similar apps' terms are in docs/legal-review-notes.md: update both
// together.
const SECTIONS: LegalSection[] = [
  {
    title: 'The agreement',
    body: [
      `These terms are an agreement between you and DevLabs s.r.o., Iľjušinova 1042/12, 851 01 Bratislava - mestská časť Petržalka, Slovakia, Company ID (IČO): 55 995 560, registered in the Commercial Register of the City Court Bratislava III, Section Sro, Insert No. 175466/B (“we”, “us”). They cover the Rootit iPhone app, the subscription and the website ${SITE.url}.`,
      `By downloading, installing or using Rootit, you accept these terms. If you do not accept them, do not use Rootit. How we handle data is explained in our Privacy Policy at ${SITE.url}/privacy.`,
      'Apple’s Licensed Application End User License Agreement (apple.com/legal/internet-services/itunes/dev/stdeula) also applies to the app, and these terms add to it.',
    ],
  },
  {
    title: 'Who can use Rootit',
    body: [
      'You must be at least 13 years old to use Rootit. If you are under the age of majority where you live, a parent or guardian must agree to these terms for you.',
      'Rootit needs an iPhone with iOS 18 or later, an Apple ID that can make App Store purchases, and your permission for Screen Time access. It is meant for managing your own screen time on your own iPhone.',
      'Rootit may not be available in every country. You are responsible for following the laws that apply where you use it.',
    ],
  },
  {
    title: 'What Rootit does',
    body: [
      'You choose apps, categories or websites in Apple’s Screen Time picker, and Rootit locks them. You earn minutes by running activity timers: each full minute of a timer earns one minute. You spend minutes to unlock the chosen apps for a set time, up to a daily spend limit that you set between 15 minutes and 12 hours. When the time runs out, the apps lock again.',
      'When setup is finished, you can claim a one time welcome gift of 45 minutes. Plans, reminders, Live Activities, insights and a plant that grows with the minutes you earn help you keep the habit.',
      'Timers rely on your honesty: Rootit does not check that you did the activity. If you finish a timer early, only full minutes count. If you end an unlock early, its unused minutes go back to your balance.',
    ],
  },
  {
    title: 'Limits of the lock',
    body: [
      'Locking depends on iOS and Apple’s Screen Time. It can be delayed or fail, it can change with an iOS update, and it works only on the iPhone where you set it up.',
      'You can remove the locks at any time by turning off Rootit’s Screen Time access in iPhone Settings or by deleting the app. Rootit is not a parental control, security or emergency tool. Do not lock anything you may need urgently, such as calls, maps, messages or banking.',
    ],
  },
  {
    title: 'Not medical advice',
    body: [
      'Rootit is a habit tool. It is not medical, psychological or therapeutic advice, diagnosis or treatment. If you are worried about your phone use or your health, talk to a qualified professional. Choose activities that are safe for you.',
      'Figures in the app, such as how many hours a year you could gain, are estimates based on your own answers. They are not promises.',
    ],
  },
  {
    title: 'No account, your data stays with you',
    body: [
      'There is no Rootit account. Your name, plans, activities, minutes and settings are stored on your iPhone, and what you enter stays yours. Apart from what the Privacy Policy describes (usage statistics, crash reports and feedback), we do not keep a copy, so we cannot restore it if you delete the app, use Delete my data or lose your phone. A backup of your iPhone may include it; Apple’s terms apply to backups.',
      'You are responsible for your iPhone, your Apple ID and who can use them.',
    ],
  },
  {
    title: 'Subscriptions and free trial',
    body: [
      'You need a subscription to set up Rootit and to earn and unlock. You can choose a monthly or a yearly plan. Apple sells it through the App Store, and the price, billing period and any free trial are shown in your currency before you confirm. Prices can differ by country.',
      'A free trial, when offered, gives full access for the period shown. Apple decides whether your Apple ID can get one. Unless you cancel at least 24 hours before the trial ends, the paid subscription starts and you are charged when the trial ends. If you allow notifications, the app reminds you the day before the trial ends.',
      'Payment is charged to your Apple ID. The subscription renews automatically for the same period at the current price unless you cancel at least 24 hours before the current period ends. Apple charges the renewal within the 24 hours before the period ends.',
      'If we raise the price, Apple tells you in advance and, where its rules or the law require it, asks for your consent before you pay more.',
      'If your subscription ends, earning and unlocking pause and the locks are lifted. An unlock that was running ends, and its unused minutes go back to your balance. Your minutes, plans, history, plant and chosen apps are kept on your iPhone, and you can subscribe again at any time.',
      'Restore purchases brings back an existing subscription, for example on a new iPhone signed in with the same Apple ID.',
    ],
  },
  {
    title: 'Cancellation and refunds',
    body: [
      'Cancel in your iPhone Settings: tap your name, then Subscriptions, then Rootit. In the app, Manage in the App Store under Settings, Subscription opens the same page. After cancelling, Rootit keeps working until the end of the period you have paid for.',
      'Deleting the app or using Delete my data does not cancel the subscription.',
      'Apple handles payments and refunds. Request a refund at reportaproblem.apple.com; we cannot issue refunds ourselves.',
      'If you are a consumer in the EU or the UK, the law may give you the right to withdraw from the purchase within 14 days without giving a reason. For App Store purchases, Apple handles withdrawals under its terms: use reportaproblem.apple.com or contact Apple. Any other right you have as a consumer to a refund stays in place.',
    ],
  },
  {
    title: 'Complaints',
    body: [
      `If Rootit does not work as described, write to ${SITE.email}. Describe the problem and, if you can, add the order ID from Apple’s receipt. We confirm that we received your complaint and handle it without undue delay, at the latest within 30 days.`,
      'If you are a consumer, you have the legal rights that apply to digital services, including having Rootit brought into conformity, a price reduction or ending the contract. Payments and refunds are handled by Apple, as described above.',
    ],
  },
  {
    title: 'Minutes and in-app items',
    body: [
      'Minutes, the welcome gift, plant levels, pots, tiles, flowers and themes are features of the app. They are unlocked by the minutes you earn and cannot be bought. They have no money value and cannot be sold, exchanged, transferred or cashed out. We may change how they work.',
      'They are stored only on your iPhone and are lost if you delete the app or use Delete my data.',
    ],
  },
  {
    title: 'Your licence and acceptable use',
    body: [
      'We give you a personal, non-exclusive, non-transferable and revocable licence to use the app on Apple devices that you own or control, as the App Store’s Usage Rules allow, for as long as you follow these terms.',
      'You may not:',
      [
        'copy, modify, resell, rent or distribute the app',
        'reverse engineer it, except where the law or an open source licence allows it',
        'get around the subscription or the purchase checks',
        'interfere with the app, the website or the feedback service, for example by sending automated, abusive or unlawful messages',
        'use Rootit in a way that breaks the law',
      ],
    ],
  },
  {
    title: 'Feedback',
    body: [
      'If you send us feedback, ideas or suggestions, in the app or by email, you allow us to use them to improve Rootit, without paying you and without having to use them. Do not send other people’s personal information or anything you are not allowed to share. To prevent abuse, the feedback service limits how often messages can be sent.',
    ],
  },
  {
    title: 'Our intellectual property',
    body: [
      'The app, the website, the Rootit name and logo, the plant and other artwork, and all texts belong to us or our licensors. These terms give you no rights in them other than the licence above. Open source components are used under their own licences.',
    ],
  },
  {
    title: 'Other services',
    body: [
      'Rootit relies on Apple for the App Store, payments, refunds, Screen Time, notifications and backups, and Apple’s terms apply to those. To run Rootit we also use RevenueCat to check your subscription, PostHog and Sentry for usage statistics and crash reports, and Cloudflare and Resend to deliver feedback. On the website, we use Google Analytics only with your consent. The Privacy Policy explains what each one receives.',
      'To the extent the law allows, we are not responsible for services we do not control, for example an App Store outage or a change Apple makes to iOS or Screen Time.',
    ],
  },
  {
    title: 'The website',
    body: [
      'The website describes Rootit and links to the App Store. The app preview on it is a simulation with sample content. The app and its App Store listing show the current features and prices.',
      'The website uses analytics cookies only with your consent, as explained in the Privacy Policy.',
    ],
  },
  {
    title: 'Warranties',
    body: [
      'We provide Rootit with reasonable care and skill. Apart from that, and to the extent the law allows, Rootit is provided as is and as available. We do not promise that it will be uninterrupted or free of errors, that the locks will always apply, or that it will change your habits.',
      'If you are a consumer, you keep your legal rights, including the right to digital content and services that conform to the contract. Nothing in these terms limits them.',
    ],
  },
  {
    title: 'Liability',
    body: [
      'To the extent the law allows, we are not liable for any indirect, incidental or consequential loss, or for loss of profit or data. Our total liability to you for all claims relating to Rootit is limited to the amount you paid for Rootit in the 12 months before the claim.',
      'These limits do not apply where the law does not allow them. Nothing in these terms excludes or limits liability for death or personal injury caused by negligence, for fraud, or for intentional or grossly negligent conduct, or affects your mandatory rights as a consumer.',
    ],
  },
  {
    title: 'Ending the agreement',
    body: [
      'You can stop at any time: cancel your subscription with Apple and delete the app.',
      'There is no account, so we cannot suspend you individually. If you seriously or repeatedly break these terms, your licence ends and you must stop using Rootit. This does not affect any refund you are entitled to under the law or Apple’s rules.',
      'We may stop offering Rootit. If we do, we will give reasonable notice where we can, for example on this website and in the App Store listing, and your rights to a refund under the law and Apple’s rules are not affected.',
      'Parts of these terms that by their nature should continue, such as those on liability, intellectual property and law, stay in force after the agreement ends.',
    ],
  },
  {
    title: 'Changes to Rootit and to these terms',
    body: [
      'We update Rootit through the App Store. Updates may add, change or remove features, for example to fix problems or to follow changes in iOS or the law. If a change makes your paid subscription significantly worse, we will tell you in advance, and your legal rights, including any right to end the contract and get a refund, are not affected.',
      'We may update these terms for changes in Rootit, the law or our business. We will post the new version on this page, with its date, at least 7 days before it takes effect, and mention important changes in the App Store release notes. Changes the law requires may take effect sooner. If you do not agree, cancel your subscription and stop using Rootit before the change takes effect. If you keep using Rootit after that, the new terms apply.',
    ],
  },
  {
    title: 'Apple',
    body: [
      [
        'These terms are between you and us, not Apple. Apple is not responsible for Rootit or its content.',
        'Apple has no obligation to provide maintenance or support for Rootit. For support, contact us.',
        'If Rootit fails to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price, if any. To the extent the law allows, Apple has no other warranty obligation for Rootit.',
        'We, not Apple, are responsible for any claims by you or others relating to Rootit, including product liability claims, claims that it fails to meet legal or regulatory requirements, consumer protection claims, and claims that it infringes someone else’s intellectual property.',
        'You confirm that you are not in a country subject to a United States government embargo or designated by it as a “terrorist supporting” country, and that you are not on any United States government list of prohibited or restricted parties.',
        'You must follow any third party terms that apply when you use Rootit, such as those of your mobile carrier.',
        'Apple and its subsidiaries are third party beneficiaries of these terms and may enforce them against you.',
      ],
    ],
  },
  {
    title: 'Law and disputes',
    body: [
      'These terms are governed by the law of the Slovak Republic, without its conflict of law rules. The United Nations Convention on Contracts for the International Sale of Goods does not apply. If you are a consumer, you keep the protection of the mandatory law of the country where you live, and you can bring a claim in its courts. Otherwise, the courts of the Slovak Republic decide disputes.',
      'Please write to us first, so we can try to solve the problem. If you are a consumer and we reject your request or do not reply within 30 days of you sending it, you can submit a proposal for alternative dispute resolution to the Slovak Trade Inspection (Slovenská obchodná inšpekcia, soi.sk) or another authorised body on the list kept by the Ministry of Economy of the Slovak Republic (mhsr.sk). Consumers elsewhere in the EU can also get help from the European Consumer Centre in their country.',
      'The authority that supervises us for consumer protection is the Slovak Trade Inspection, Inspectorate for the Bratislava Region, Bajkalská 21/A, 827 99 Bratislava, Slovakia.',
    ],
  },
  {
    title: 'General',
    body: [
      'If any part of these terms is found invalid, the rest stays in force. If we do not enforce a right straight away, we do not give it up. You may not transfer your rights under these terms. We may transfer ours to a company that takes over Rootit, as long as your rights are not reduced. These terms, the Privacy Policy and Apple’s terms mentioned above are the whole agreement between you and us about Rootit.',
      'To the extent the law allows, we are not responsible for delays or failures caused by events outside our reasonable control, such as outages of Apple’s or other providers’ services, changes to iOS, power or network failures, or natural disasters.',
      'These terms are written in English. If we provide a translation, the English version applies to the extent the law allows.',
    ],
  },
  {
    title: 'Contact',
    body: [
      `DevLabs s.r.o., Iľjušinova 1042/12, 851 01 Bratislava - mestská časť Petržalka, Slovakia, Company ID (IČO): 55 995 560, registered in the Commercial Register of the City Court Bratislava III, Section Sro, Insert No. 175466/B. VAT ID (IČ DPH): SK2122209628. Email: ${SITE.email}.`,
    ],
  },
]

export const Route = createFileRoute('/terms')({
  head: () => ({
    ...pageHead('/terms', 'Terms of Service | Rootit', 'The terms for using Rootit.'),
    scripts: legalSchema('/terms', 'Terms of Service', 'The terms for using Rootit.'),
  }),
  component: () => <Legal title="Terms of Service" updated="December 14, 2026" sections={SECTIONS} />,
})
