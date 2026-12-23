import { createFileRoute } from '@tanstack/react-router'

import { Legal, type LegalSection } from '#/components/site/legal'
import { pageHead } from '#/lib/head'
import { legalSchema } from '#/lib/schema'
import { SITE } from '#/lib/site'

// Every statement here is checked against the app's code (rootit repo, commit 7466e87). Evidence, open questions, the
// comparison with similar apps' policies and app changes that would make a statement untrue are in
// docs/legal-review-notes.md: update both together.
const SECTIONS: LegalSection[] = [
  {
    title: 'Who we are',
    body: [
      `DevLabs s.r.o., Iľjušinova 1042/12, 851 01 Bratislava - mestská časť Petržalka, Slovakia, Company ID (IČO): 55 995 560, registered in the Commercial Register of the City Court Bratislava III, Section Sro, Insert No. 175466/B (“we”, “us”) is the controller responsible for the personal data described in this policy. Contact us about privacy at ${SITE.email}.`,
      `This policy covers the Rootit iPhone app and the website ${SITE.url}.`,
    ],
  },
  {
    title: 'What stays on your iPhone',
    body: [
      'There is no Rootit account, and we do not keep your app data on our servers, except as described below. The app stores the following only on your iPhone, in its own private storage:',
      [
        'Your name, if you give one, and the goals you pick during setup',
        'Your setup answers, such as your estimate of daily phone time and what you have tried before',
        'Your plans and the activities you create, with their names, times and lengths',
        'Your history of earned and spent minutes, with the activity and time of each',
        'Your plant, level, themes and other items',
        'Your settings: daily spend limit, reminder times and language',
        'The last subscription status reported by Apple and RevenueCat, so the app also works offline',
        'How many apps, categories and websites you chose to lock (only the numbers)',
      ],
      'We do not receive this data, with two exceptions: usage analytics include some of the numbers, times and lengths, as listed under “Usage analytics”, and crash reports can include text shown on items you tapped, as explained under “Crash reports and diagnostics”. Anything you write in a feedback message also reaches us.',
      'If you back up your iPhone to iCloud or a computer, the backup can include this data. Apple’s settings and terms apply to backups.',
    ],
  },
  {
    title: 'Screen Time',
    body: [
      'Rootit uses Apple’s Screen Time framework to lock the apps you choose. You pick them in Apple’s own picker, and iOS gives Rootit a token that stands for your choice without revealing it. Rootit cannot read which apps, categories or websites you picked, and has no access to your Screen Time usage data. Where the app shows your chosen apps, iOS draws their icons and our code never sees them.',
      'The token stays on your iPhone, in storage shared only with Rootit’s own Screen Time extensions, so the lock keeps working while the app is closed. iOS checks your Face ID or passcode when you allow Screen Time access; Rootit does not receive it.',
    ],
  },
  {
    title: 'Notifications, Lock Screen and Live Activities',
    body: [
      'Reminders are scheduled on your iPhone. We do not use a push notification service, so no notification token is sent to us.',
      'Rootit can remind you of today’s plan in the morning and tomorrow’s plan in the evening, and, during a free trial, the day before the trial ends. The morning reminder can include your name. Running timers and unlocks can appear on the Lock Screen and in the Dynamic Island with the activity name and the time left. Anyone who can see your screen can see them. You can turn reminders off in Rootit’s Settings, and notifications and Live Activities in iOS Settings.',
    ],
  },
  {
    title: 'Usage analytics (PostHog)',
    body: [
      'To understand how Rootit is used and improve it, the app sends usage events to PostHog, our analytics provider. They are linked to a random ID that PostHog’s software creates on your iPhone, not to your name or Apple ID. Such an ID does not tell us who you are, but data linked to it is still personal data. The events are:',
      [
        'The app was installed, updated, opened or sent to the background',
        'Which screen you opened, and the one before it',
        'Whether you allowed notifications and Screen Time access, or skipped it',
        'How many apps you chose to lock',
        'Plans you save: for today or tomorrow, the start time and the length',
        'Timers and unlocks: the minutes requested, done and credited, and how a timer ended',
        'Changes to a reminder (which one) or to your daily spend limit (in minutes)',
        'Claiming the welcome gift, starting a trial or subscription (monthly or yearly), and sending feedback (its type, not its content)',
      ],
      'The app also sends PostHog reports of errors it could not handle, and short log entries when a timer ends or Screen Time access is answered, with the same kind of details.',
      'With each event PostHog receives technical details: device model and maker, iOS version, app version, language, region and time zone settings, screen size and a session ID. It also receives your IP address and uses it to estimate your country and city.',
      'PostHog processes this data for us on servers in the European Union.',
    ],
  },
  {
    title: 'Crash reports and diagnostics (Sentry)',
    body: [
      'When the app crashes or hits an error, it sends a report to Sentry, our error-monitoring provider. A report says what went wrong and where in the code, and the steps that led to it, such as the screens opened and the buttons and other items tapped. For a tapped item it can include the text shown on it, which may be your name or the name of an activity. A report also includes technical details such as app version, device model, iOS version, memory and similar device state.',
      'Sentry also receives performance measurements for a sample of app starts and screen changes, diagnostic log messages from the app and the software it uses, and a record of each app session for stability statistics. This data is linked to a random installation ID.',
      'We have turned off Sentry’s collection of personal details, and we do not use its screen recording. Sentry processes this data for us on servers in the European Union (Germany).',
    ],
  },
  {
    title: 'Subscriptions (Apple and RevenueCat)',
    body: [
      'Apple sells Rootit subscriptions and handles payment under its own privacy policy. We never receive your card details, and Apple does not tell us who you are. Apple gives us sales and subscription reports.',
      'The app uses RevenueCat, our subscription provider, to check whether you have an active trial or subscription, to show prices for your country and to restore purchases. For this RevenueCat receives: a random customer ID it creates for your installation of Rootit; your purchase details from the App Store, such as the product, dates, trial status, price, currency and country; the identifier Apple gives Rootit on your device (identifier for vendor); and technical details such as app and iOS version, language and IP address.',
      'When you tap Restore purchases, the Rootit purchases made with your Apple ID are linked to that random customer ID.',
    ],
  },
  {
    title: 'Feedback',
    body: [
      'If you use Give feedback in Settings, the app sends the type you choose, your message, your email address if you enter one, and the app version, iOS version and app language. Nothing about your apps, timers or Screen Time is added.',
      'The message passes through a small relay we run on Cloudflare, and Resend, an email delivery service, delivers it to our mailbox. The relay does not store messages. Cloudflare uses your IP address to limit how many messages can be sent per minute.',
      'We use what you send to answer you and to improve Rootit. Give your email address only if you would like a reply.',
    ],
  },
  {
    id: 'cookies',
    title: 'This website, cookies and email',
    body: [
      'Our hosting provider processes technical data such as IP address, time, requested page and browser type to deliver the site and protect it from abuse.',
      'Google Analytics runs only if you choose Allow in the cookie banner. Until then nothing is loaded from Google and no analytics cookies are set. If you allow it, Google Analytics sets its cookies, which expire after 13 months, and records:',
      [
        'Which pages you open on this site, and when',
        'How far you scroll down a page, and which links to other websites you click, such as the App Store',
        'How you arrived, such as from a search engine or a link',
        'Your device type, browser, operating system, screen size and language',
        'An approximate location (country and city), which Google works out from your IP address. Google states that Google Analytics does not store IP addresses.',
        'A random ID kept in the cookies, so that later visits from the same browser can be counted together',
      ],
      'We have turned off Google signals and ad personalization, so this data is not linked to your Google account or used for ads.',
      'Your choice is saved in your browser for 6 months. You can change it at any time with Cookie settings at the bottom of every page. If you withdraw consent, analytics stops and its cookies are deleted.',
      'If you email us, we receive your email address and message and use them to answer you. Our email provider stores them for us.',
    ],
  },
  {
    title: 'What we do not do',
    body: [
      [
        'We do not show ads, use advertising identifiers (IDFA) or track you across other companies’ apps or websites, so Rootit never asks for permission to track you.',
        'We do not sell or rent your personal data, or share it for advertising.',
        'We do not use Apple Health, your location (GPS), contacts, photos, camera or microphone.',
        'We do not make decisions about you that are based only on automated processing and have legal or similarly significant effects.',
      ],
    ],
  },
  {
    title: 'Why we use data',
    body: [
      'Where the EU or UK General Data Protection Regulation applies, our legal bases are:',
      [
        'Checking your subscription, showing prices and restoring purchases: performance of our agreement with you.',
        'Finding and fixing crashes and errors: our legitimate interest in keeping Rootit working and secure.',
        'Usage analytics: our legitimate interest in understanding how Rootit is used and improving it.',
        'Answering feedback and emails: our legitimate interest in replying to you and improving Rootit.',
        'Website analytics (Google Analytics): your consent, which you can withdraw at any time with Cookie settings.',
        'Running and protecting the website and the feedback relay: our legitimate interest in security.',
        'Keeping purchase and accounting records: legal obligation.',
        'Handling requests about your rights, and establishing or defending legal claims: legal obligation and our legitimate interest.',
      ],
      'Where we rely on legitimate interests, we have weighed them against your interests: the data is limited to what we need, linked only to random IDs, and never includes which apps you lock. Of your app data, it includes only what “Usage analytics” and “Crash reports and diagnostics” describe. You can object, as described under “Your rights”.',
      'You are not required by law to give us personal data. The subscription check is needed to use Rootit. Feedback, your email address and website analytics are optional.',
    ],
  },
  {
    title: 'Who receives data',
    body: [
      'We use these service providers. They process data only on our instructions and for the purposes in this policy:',
      [
        'PostHog: usage analytics and error reports (EU servers)',
        'Sentry: crash reports and diagnostics (EU servers, Germany)',
        'RevenueCat: subscription status',
        'Cloudflare: runs the feedback relay',
        'Resend: delivers feedback to our mailbox',
        'Google: website analytics, only if you allow it',
        'Our website hosting provider: delivers this website',
        'Our email provider: hosts our mailbox',
      ],
      'Apple is responsible for its own processing for the App Store, payments, Screen Time, notifications and iCloud, under Apple’s privacy policy.',
      'We may also disclose data when the law requires it.',
    ],
  },
  {
    title: 'International transfers',
    body: [
      'Some of our providers are based in the United States or may access data from outside the European Economic Area. When data is transferred there, we rely on the EU-US Data Privacy Framework where the provider is certified under it, and otherwise on the European Commission’s Standard Contractual Clauses. You can ask us for a copy of these safeguards.',
    ],
  },
  {
    title: 'How long we keep data',
    body: [
      [
        'On your iPhone: until you use Delete my data or delete the app',
        'Usage analytics, error reports and logs in PostHog: up to 12 months',
        'Crash reports, diagnostics and logs in Sentry: up to 90 days',
        'Subscription records at RevenueCat: while we use RevenueCat, unless you ask us to delete them sooner',
        'Feedback and emails: 24 months after the conversation ends',
        'Website server logs: up to 7 days at our hosting provider',
        'Website analytics: up to 14 months in Google Analytics; the cookies in your browser expire after 13 months',
        'Your cookie choice: 6 months, in your browser',
      ],
      'We may keep data longer where the law requires it or to establish or defend legal claims. Statistics that have been aggregated so they no longer relate to you may be kept without limit.',
    ],
  },
  {
    title: 'Security',
    body: [
      'Data in the app is kept in Rootit’s private storage on your iPhone, which iOS protects with its built-in sandboxing and encryption. The app sends data only over encrypted connections (HTTPS). The key for our email service is kept in the relay, not in the app, and the relay limits how often messages can be sent. No method of storage or transmission is completely secure, but we work to protect your data.',
    ],
  },
  {
    title: 'Data breaches',
    body: [
      'If a personal data breach puts your rights at risk, we report it to the Office for Personal Data Protection of the Slovak Republic within 72 hours of becoming aware of it, as the law requires. If the risk to you is high, we also tell you without undue delay. Because there is no account and we usually do not know who you are, we do this with a notice on this website.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      [
        'Delete my data (in Settings) erases everything listed under “What stays on your iPhone”, unlocks your apps, forgets which ones you chose and cancels scheduled reminders. You confirm by typing a word, and it cannot be undone.',
        'Delete my data does not cancel your subscription, which belongs to your Apple ID. It does not delete data already sent to our providers or reset the random IDs that PostHog, Sentry and RevenueCat use. Rootit keeps its Screen Time permission until you turn it off in iOS Settings.',
        'Deleting the app removes it and its data from your iPhone, except copies in existing backups.',
        'You can turn off Screen Time access for Rootit in iOS Settings at any time. Your apps are then unlocked.',
        'There is currently no switch in the app to turn off analytics or crash reports. Deleting the app stops all sending. You can also object by writing to us.',
        'On this website, Cookie settings at the bottom of every page lets you allow or decline Google Analytics, or withdraw your consent, at any time.',
      ],
    ],
  },
  {
    title: 'Your rights',
    body: [
      'Depending on where you live, including in the EU and the UK, you have the right to access your personal data, have it corrected or deleted, restrict its use, object to its use, and receive it in a portable format. Where we rely on your consent, you can withdraw it at any time, without affecting what was done before.',
      'Most Rootit data is only on your iPhone, where you can see, change and delete it yourself, for example your name and settings in Settings. Because there is no account, we usually cannot tell which analytics, error or subscription records are yours. If you want us to look, write to us and we will tell you what could help us find them, such as the order ID on Apple’s receipt for your subscription.',
      `Write to ${SITE.email}. We may ask for information to confirm that a request is yours. We reply within one month; for complex requests we can extend this by up to two more months, and we tell you if we do.`,
      'You can also complain to a data protection authority, in particular where you live or work. Ours is the Office for Personal Data Protection of the Slovak Republic (Úrad na ochranu osobných údajov Slovenskej republiky), Hraničná 12, 820 07 Bratislava 27, Slovakia, dataprotection.gov.sk.',
    ],
  },
  {
    title: 'Additional information for US residents',
    body: [
      'If you live in a US state with a consumer privacy law, such as California, you may have the right to know what personal information we collect and how we use it, to access, correct and delete it, and to opt out of its sale or sharing. We will not treat you differently for using these rights. To use them, write to us. You can also ask an authorized agent to do it for you; we may then need to confirm the request with you.',
      'In the past 12 months we have collected these categories, as described above: identifiers (random IDs, the identifier for vendor and IP address), internet or other electronic network activity (usage events and crash reports), approximate location (country and city), commercial information (subscription and purchase details) and, if you send feedback, your message and email address. We disclose them only to the service providers listed under “Who receives data”, for the purposes under “Why we use data”.',
      'We do not sell your personal information or share it for cross-context behavioral advertising, and we do not use sensitive personal information to infer characteristics about you.',
    ],
  },
  {
    title: 'Children',
    body: [
      'Rootit is not directed at children under 13. If we learn that a user is under 13, we will delete any personal data of theirs that we hold, such as a feedback message. There is no account to close, and the app does not ask for your age.',
    ],
  },
  {
    title: 'Changes to this policy',
    body: [
      'We will publish changes here with a new date. If a change is important, we will tell you at least 7 days before it takes effect, on this website and in the App Store release notes. If a change needs your consent, for example to use your data for a new purpose, we will ask for it.',
    ],
  },
  {
    title: 'Contact',
    body: [
      `DevLabs s.r.o., Iľjušinova 1042/12, 851 01 Bratislava - mestská časť Petržalka, Slovakia, Company ID (IČO): 55 995 560, registered in the Commercial Register of the City Court Bratislava III, Section Sro, Insert No. 175466/B. Email: ${SITE.email}.`,
    ],
  },
]

export const Route = createFileRoute('/privacy')({
  head: () => ({
    ...pageHead('/privacy', 'Privacy Policy | Rootit', 'How Rootit handles your data.'),
    scripts: legalSchema('/privacy', 'Privacy Policy', 'How Rootit handles your data.'),
  }),
  component: () => <Legal title="Privacy Policy" updated="December 14, 2026" sections={SECTIONS} />,
})
