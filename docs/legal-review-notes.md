# Legal review notes (internal, do not publish)

Draft Privacy Policy (`src/routes/privacy.tsx`) and draft Terms of Service (`src/routes/terms.tsx`), both 2026-12-14.
**Have a qualified attorney review both before publication.** The app links to both pages (Settings, Subscription,
paywall), so whatever is deployed is what users see, including the [bracketed] placeholders. Since 2026-12-14 the pages
no longer show a draft banner, only "Last updated", so fill every bracket before deploying.

The privacy policy was written from an audit of the app repo at commit `7466e87` (clean working tree). Paths starting
with `rootit/` are in that repo. If the app changes any line cited below, re-check the matching policy sentence.

## Evidence for the Privacy Policy

| Policy statement | Source |
|---|---|
| No account; data in on-device key-value storage | `rootit/src/state/persistence.ts:9`, `profile.ts:9`, `economy.tsx:33`, `settings.tsx:14`, `shop.tsx:9`, `active-timer.ts:8,77`, `subscription.ts:10`, `src/i18n/index.ts:31` |
| Name (max 40 chars), goals, setup answers (daily minutes, "tried") | `rootit/src/state/profile.ts:12-26`, `persistence.ts:20-33` |
| History has activity name and start time per entry | `rootit/src/economy/ledger.ts:5-18` |
| Only selection counts are known to JS; token stays native, icons drawn by Apple's label views | `rootit/src/lib/screen-time.tsx:15-18,59-76,89-92`, `rootit/modules/selection-labels/ios/SelectionLabelsModule.swift` |
| Token kept in app group shared with the 3 Screen Time extensions | `rootit/app.json` (appGroup, appExtensions), `screen-time.tsx:265-281` |
| Extensions make no network calls (library's webhook action unused; only `blockSelection`, `sendNotification`) | `rootit/src/lib/screen-time.tsx:216-221,294-302` |
| Local notifications only, no push token requested; reminder may include first name; trial reminder day before end | `rootit/src/lib/reminders.ts:20-23,53-69`, `rootit/src/lib/purchases.ts:76-91`, no `getDevicePushTokenAsync` anywhere |
| Live Activities show activity name and countdown | `rootit/src/lib/live-activity.ts:67-80` |
| PostHog: EU host, lifecycle events, no autocaptured screens or touches, error autocapture, logs | `rootit/.env` `POSTHOG_HOST=https://eu.i.posthog.com`; `src/config/posthog.ts:24-41`; `src/app/_layout.tsx:46` |
| PostHog screen events (pathname, previous screen; no query params) | `rootit/src/app/_layout.tsx:69-72` |
| PostHog custom events and their properties | `add-plan.tsx:242`, `timer.tsx:206,212`, `settings/reminder.tsx:209`, `settings/spend-limit.tsx:188`, `settings/feedback.tsx:215`, `(tabs)/today.tsx:79`, `setup/claim.tsx:103`, `setup/pick-intro.tsx:36`, `setup/picker.tsx:59`, `setup/allow.tsx:24-25,37`, `onboarding/notify.tsx:30`, `components/app/paywall-view.tsx:99`, `earn/how-long-sheet.tsx:104`, `spend/unlock-sheet.tsx:129` |
| PostHog device properties (model via `expo-device` modelName, not the user's device name), locale, time zone, screen size, session id | `rootit/node_modules/posthog-react-native/dist/native-deps.js`, `posthog-rn.js` |
| PostHog GeoIP on, person profiles `identified_only` (never identified), ID stored in a file | `@posthog/core/dist/posthog-core.js` (`disableGeoip ?? false`, `personProfiles ?? 'identified_only'`); `posthog-rn.js` (`persistence ?? 'file'`) |
| Sentry: EU (Germany) ingest, `sendDefaultPii: false`, logs on, 10% traces, no replay | `rootit/src/app/_layout.tsx:29-38`; DSN host `*.ingest.de.sentry.io` in `rootit/.env` |
| Sentry route params and URLs are not sent while PII is off | `@sentry/react-native/dist/js/tracing/reactnavigation.js` (attributes gated by `sendDefaultPii`) |
| Sentry touch breadcrumbs include tapped element's accessibility label or visible text | `Sentry.wrap` at `rootit/src/app/_layout.tsx:176` → `TouchEventBoundary` (`extractTextFromChildren: true` by default, `touchevents.js:217,219-240`) |
| Sentry Logs capture all `console.*` output, incl. RevenueCat SDK log lines | `enableLogs: true` (`_layout.tsx:32`) → `consoleLoggingIntegration` (`integrations/default.js:50-53`); `rootit/src/lib/purchases.ts:31` |
| RevenueCat: anonymous app user ID, no login | `rootit/src/lib/purchases.ts:17-18,32` |
| RevenueCat sends IDFV in `X-Apple-Device-Identifier` header by default | `rootit/ios/Pods/RevenueCat/Sources/Networking/HTTPClient/HTTPClient.swift:146-148` |
| Feedback: kind, message (≤1000), optional email, app/iOS version, language → Cloudflare Worker → Resend → `support@getrootit.com`; worker stores nothing; IP rate limit 5/min | `rootit/src/lib/feedback.ts:16-33`, `rootit/workers/feedback/src/index.ts:30-68`, `wrangler.toml:7-16`, `rootit/eas.json:11` |
| Delete my data: clears kv storage, Screen Time selection and shields, scheduled notifications, Live Activities; not subscription | `rootit/src/lib/wipe.ts:17-33`, `screen-time.tsx:265-281`, `components/app/live-activity-sync.tsx:26-27`, `src/app/settings/delete.tsx` |
| Delete my data does not reset PostHog, Sentry or RevenueCat IDs | PostHog ID is in a file, not kv-store; `purchases.ts:34-37` only refreshes status |
| Revoking Screen Time access lifts the shields | `rootit/src/lib/screen-time.tsx:138-142` |
| No HealthKit, location, contacts, camera, microphone, photos, ATT/IDFA | `rootit/package.json`, `ios/Rootit/Info.plist` (no usage descriptions except dev-only local network), grep of `src/` |
| Legal links open in a Safari view | `rootit/src/lib/links.ts:6-15` |
| Website language is in the URL only, never in a cookie or storage (Paraglide strategy `url`, `baseLocale`) | `vite.config.ts:17-21`, `src/paraglide/runtime.js:42-45` (cookie and localStorage code only runs for those strategies) |
| Website fonts and images self-hosted, no other third-party requests | `src/styles.css:1-3`, `public/` |
| Google Analytics loads only after Allow; nothing from Google before | `src/lib/consent.ts`, `src/lib/analytics.ts` (`startAnalytics`), `src/components/site/consent-banner.tsx` (`useAnalytics`) |
| Consent Mode v2: ad signals always denied, analytics granted on Allow; Google signals and ad personalization off; cookies 13 months; page views without query or hash | `src/lib/analytics.ts` (`gtag('consent', ...)`, `gtag('config', ...)`, `trackPage`) |
| Decline or withdraw: GA opt-out flag set and `_ga*` cookies deleted | `src/lib/analytics.ts` (`stopAnalytics`) |
| Choice kept 6 months in localStorage (`rootit.consent`), then asked again; Allow and Decline identical; Cookie settings in every footer | `src/lib/consent.ts`, `consent-banner.tsx`, `src/components/site/footer.tsx` |
| No banner and no Cookie settings while `VITE_GA_MEASUREMENT_ID` is empty | `src/lib/consent.ts` (`GA_ID`), `footer.tsx` |

## Assumptions and open questions

Each one is a [bracket] on the page, or a sentence that depends on it.

1. **Controller:** DevLabs s.r.o., Iľjušinova 1042/12, 851 01 Bratislava, IČO 55 995 560 (filled in by the owner). Commercial Register: City Court Bratislava III, Section Sro, Insert No. 175466/B (confirmed by the owner).
2. **Privacy contact:** decided 2026-12-14: `support@getrootit.com` is the only mailbox and is used for everything (`src/lib/site.ts`, which the footer, Privacy Policy and Terms all read; the same address receives in-app feedback, `rootit/workers/feedback/wrangler.toml:8`). Make sure someone checks it, because rights requests have to be answered within one month.
3. **Legal basis for analytics and crash reports:** set to legitimate interests on 2026-12-14, like the comparable apps, with a short balancing statement. EU ePrivacy rules (Art. 5(3)) may still require consent for analytics SDKs that store an ID on the device, and there is no consent screen or opt-out in the app. This remains the biggest legal risk; the cheapest fix is app change 3 below.
4. **Retention:** PostHog is on the free plan, which keeps data for 1 year, so the policy says "up to 12 months" (owner, 2026-12-14). If the plan changes (paid plans keep up to 7 years), update this line. Sentry is on the Developer plan; the policy says "up to 90 days", Sentry's longest standard retention, so it stays true on the Developer plan (which keeps data for a shorter time) and after an upgrade to Team or Business. RevenueCat: "while we use RevenueCat, unless you ask us to delete them sooner" (RevenueCat does not delete customers automatically; delete one in the dashboard on request). Feedback and emails: 24 months after the conversation ends (owner, 2026-12-14); delete older threads in the support@ mailbox at least once a year. Google Analytics: "up to 14 months" (owner, 2026-12-14), true whether Event data retention is 2 or 14 months; set it to 14 and keep Reset user data on new activity off. Website server logs: the site is hosted on Netlify (owner, 2026-12-14). Netlify keeps function and server logs "at least 24 hours", 7 days "for certain pricing plans" (docs.netlify.com/functions/logs), and its Observability view shows 24 hours on Free and Personal, 7 days on Pro, 30 days on Enterprise; its privacy statement gives no retention figure and says it is a processor for customer sites. The policy says "up to 7 days"; change it if the plan becomes Enterprise or a log drain is added.
5. **PostHog IP addresses:** the promise that PostHog discards IPs was removed on 2026-12-14 (owner's decision, like Brainrot). The policy now only says PostHog receives the IP and estimates country and city, which holds whatever the project setting is. If "Discard client IP data" is turned on later, the promise can be added back; check that location still works first.
6. **Who receives data, trimmed** on 2026-12-14 (owner's decision): the DPA wording, the [United States] markers for RevenueCat and Resend, Cloudflare's "global network" and the Google entity were removed, as GDPR asks only for recipients and a general statement on transfers (the International transfers section). Unrot and Brainrot give no per provider locations either. PostHog and Sentry keep "EU servers", which the code confirms (`eu.i.posthog.com`, `ingest.de.sentry.io`). The policy no longer mentions DPAs, but GDPR Art. 28 still requires one with every provider: accept PostHog's, Sentry's, RevenueCat's, Cloudflare's, Resend's, Google's (GA Admin, Account settings), the host's and the mail provider's.
7. **Hosting and email providers:** named only by category since 2026-12-14 (GDPR Art. 13(1)(e) allows "categories of recipients"; Brainrot does the same). Hosting is Netlify, Inc. (San Francisco; EU-US DPF certified and SCCs per netlify.com/privacy), covered by the International transfers section. Netlify's DPA was not found online (netlify.com/legal returned 404) and its privacy statement does not say whether it covers Free or Pro plans: ask Netlify support for it. Email provider still unknown.
8. **Cloudflare Worker logs:** `wrangler.toml` does not enable observability. Confirm that Workers Logs are off, or state their retention.
9. **Minimum age 13** (changed from 16 on 2026-12-14, as in Unrot's terms). The app relies on contract and legitimate interests, not consent, so GDPR Art. 8 (16 in Slovakia, 15 in Czechia) does not set the age; the website's GA consent does. A sentence asking under 16s to get a parent's agreement before allowing cookies was removed at the owner's request (Unrot's wording is used instead); counsel may want it back. Under 13 is also the US COPPA line. The app does not check age.
10. **Supervisory authority:** filled in as the Office for Personal Data Protection of the Slovak Republic (Hraničná 12, Bratislava). Data breaches are reported to it within 72 hours (new section).
11. **Google Analytics admin settings** that the policy relies on. Set these before adding the measurement ID:
    - One web data stream for https://getrootit.com only (no app stream: the app does not use GA).
    - Enhanced measurement: uncheck "Page changes based on browser history events" (the site counts pages itself; leaving it on double counts). Keep Scrolls and Outbound clicks (the policy lists both); turn off Site search, Form interactions, Video engagement and File downloads. If Scrolls or Outbound clicks are turned off, remove that bullet from the policy.
    - Data retention (Admin > Data collection and modification > Data retention): match the policy's [14 months], or change both to 2 months. Turn off "Reset user data on new activity", or data of returning visitors is kept longer than the stated period.
    - Google signals off (Admin > Data collection), and no link to Google Ads.
    - Data sharing settings (Admin > Account settings): turn off everything except, if you want it, Technical support.
    - Accept the Data Processing Terms (Admin > Account settings) so Google acts as a processor.
    - Optional: turn off granular location and device data for EU regions (Admin > Data collection), so only country is kept. If you do, change "country and city" in the policy.
    - Check that no page URL ever contains personal data. The site sends only origin plus path, so this holds today.
12. **Cookie section trimmed** on 2026-12-14 (owner's decision): cookie names, the language-in-URL line, the self-hosted fonts line, the "only origin plus path" line, the local storage justification and the in-app Safari view paragraph were removed as not legally required (Unrot and Brainrot list no cookie names either). What stays: consent before loading, what GA records, 13 month cookie lifetime, Google signals and ads off, 6 month choice, how to withdraw. The code still behaves as before (`src/lib/analytics.ts`).
13. **Consent period:** 6 months follows the CNIL's recommendation. Some authorities accept up to 12 or 13 months; change `MAX_AGE_MS` in `src/lib/consent.ts` and the policy together. Raise `VERSION` there whenever the banner starts asking about something new, so everyone is asked again.
14. **US state privacy laws:** a short section was added on 2026-12-14 (rights, categories, no sale or sharing). The thresholds of these laws are probably not met; it is there for transparency. Have counsel confirm.
15. **Notice period for policy changes:** 7 days, as in Unrot's policy (owner's decision, 2026-12-14). App Store release notes are named as a channel, because the app cannot show notices.

## App changes recommended before launch

1. **Sentry touch breadcrumbs** can carry the user's name or custom activity names, which conflicts with the app's copy "Your name and history stay on this phone" (`rootit/src/i18n/locales/en.json:88`). Fix with `Sentry.wrap(RootLayout, { touchEventBoundaryProps: { extractTextFromChildren: false } })`, plus a `beforeBreadcrumb` that drops `data.label` from `touch` breadcrumbs (accessibility labels can contain names too). Then simplify the policy sentences about tapped items.
2. **Sentry Logs** receive every `console.*` line, including RevenueCat SDK logs (`purchases.ts:31`), which can contain the RevenueCat customer ID and transaction details. Limit `consoleLoggingIntegration` levels or filter in `beforeSendLog`.
3. **No analytics or crash-report switch.** Add a Settings toggle (`posthog.optOut()`, Sentry `enabled`), or a consent step if counsel says consent is needed. Then update "Your choices".
4. **Delete my data** should also call `posthog.reset()`, so the analytics ID starts over. The policy says it does not reset it; change the policy if you add this.
5. **"Anonymous" in app copy** (`en.json:81,88,478`, and ru/cs): the data is pseudonymous (installation IDs, IP address), so "anonymous" overstates it. Suggested wording: "usage statistics that are not linked to your name".
6. **App Store privacy label:** the app collects Identifiers (device ID: IDFV through RevenueCat; user ID: install IDs), Purchases, Usage Data (product interaction), Diagnostics (crash, performance, other), and Contact Info (email) and User Content (feedback), all optional and user-provided. Consider Coarse Location, because PostHog derives it from the IP address. None of it is used for tracking.
7. **Privacy manifest:** `NSPrivacyCollectedDataTypes` is empty in the generated `ios/Rootit/PrivacyInfo.xcprivacy`. Declare the data types through `ios.privacyManifests` in `app.json`.

## Terms of Service (2026-12-14 draft): evidence

Written from the same audit (app commit `7466e87`) plus this website. Not found, so no clauses for them: accounts or
login, AI or automated output, content shared between users, in-app currency for sale, ads.

| Terms statement | Source |
|---|---|
| iPhone, iOS 18 or later | `rootit/app.json` (`deploymentTarget` 18.0); website `messages/en.json` `hero_note`, `a9` |
| Screen Time picker, opaque selection, locks; revoking access lifts them | `rootit/src/lib/screen-time.tsx:41-53,59-76,138-142,251-256` |
| Each full minute of a timer earns one; early finish counts full minutes only | `rootit/src/app/timer.tsx:193-205` |
| Daily spend limit 15 min to 12 h, default 2 h | `rootit/src/state/settings.tsx:16-19,24` |
| Unlock re-locks when time runs out, also with the app closed | `rootit/src/lib/screen-time.tsx:283-316` |
| Ending an unlock early returns unused minutes | `rootit/src/app/unlocked.tsx:64` |
| One time welcome gift of 45 minutes | `rootit/src/economy/ledger.ts:20,105`, `src/state/economy.tsx:113,231` |
| Plant levels and shop items unlocked by lifetime minutes, never sold | `rootit/src/economy/shop.ts:5-64` |
| Estimates in onboarding are labelled as such | `rootit/src/i18n/locales/en.json` (`year.readNote` "Estimate.") |
| Hard paywall: setup comes after the paywall; closing it goes back into onboarding | `rootit/src/state/flow.ts:16,27`, `src/components/app/paywall-view.tsx:85-89` |
| Monthly and yearly plans, prices and trial eligibility from the store, never hardcoded | `rootit/src/lib/purchases.ts:115-134`, `CLAUDE.md` (Subscriptions) |
| Purchase, pending (Ask to Buy), restore | `rootit/src/lib/purchases.ts:161-183`, `paywall-view.tsx:94-110` |
| Trial reminder the day before it ends (needs notification permission) | `rootit/src/lib/purchases.ts:76-91` |
| Lapsed: shields lifted, chosen apps kept, earning and unlocking paused, running unlock refunded, Welcome back screen | `rootit/src/lib/blocking.ts:14-23`, `src/state/subscription.ts:59-60`, `src/lib/open-paid.ts:9-11`, `src/components/app/refund-on-lapse.tsx:7-19` |
| Cancel in iPhone Settings; Manage in the App Store link; 24 hour wording | `rootit/src/lib/links.ts:8-20`; `en.json` `subscription.*.fine`, `subscription.manageStore` |
| Delete my data does not cancel the subscription | `rootit/src/lib/wipe.ts:6-7`; `en.json` `delete.apple` |
| No account; data only on the device | see the Privacy Policy evidence above |
| Feedback is sent to us; rate limit 5 a minute per IP, 1000 characters | `rootit/workers/feedback/src/index.ts:30-44`, `wrangler.toml:11-16` |
| Website demo is a view only simulation with sample data | `src/components/demo/*`, `messages/en.json` `demo_*` |
| Website analytics only with consent | `src/lib/consent.ts`, `src/lib/analytics.ts` |

## Terms of Service: assumptions and open questions

1. **Company details:** filled in, with IČO and the Commercial Register entry (City Court Bratislava III, Section Sro, Insert No. 175466/B). Still open: the VAT ID (IČ DPH) if the company is registered for VAT; remove that bracket if it is not.
2. **Governing law and courts:** Slovak law and courts (filled in 2026-12-14, from the company's seat). Consumers keep their home country's mandatory law and courts (Rome I Art. 6, Brussels I bis Art. 18). CISG excluded.
3. **Alternative dispute resolution and supervision:** SOI and the Ministry of Economy list, as Slovak Act 391/2015 requires, with the 30 day rule. The SOI Bratislava inspectorate address is bracketed: check it on soi.sk. The EU ODR platform was shut down on 20 July 2025, so no ODR link is included.
4. **Minimum age 13** (owner's decision, 2026-12-14). Under 18s need a parent or guardian. `rootit/implementation-plan.md:281` still plans an age rating of 16+; Apple's rating describes content, so the questionnaire will likely give a lower rating, which is fine, but do not mark the app as made for kids.
5. **Liability cap:** the amount paid in the 12 months before the claim, as in Unrot's terms (s.13); the EUR 50 floor was dropped on 2026-12-14. For a trial user this cap is zero, and limits on liability toward Slovak and EU consumers are often unenforceable (Slovak Civil Code §53), so the clause relies on its "where the law does not allow" and consumer rights carve outs. Counsel should confirm.
6. **No indemnity clause.** Users cannot publish content to others, so the usual reason for one does not exist, and against EU consumers it is often an unfair term. Add one only if counsel wants it.
7. **No arbitration or class action waiver.** The app is offered worldwide, including the EU, where such clauses do not bind consumers. Decide whether US users need one.
8. **Apple EULA:** the draft keeps Apple's standard EULA and adds these terms on top, and includes Apple's minimum terms. In App Store Connect, either keep the standard EULA or paste these terms as a custom one. Guideline 3.1.2 also needs a link to the terms (Apple calls them Terms of Use) in the app description (for example https://getrootit.com/terms).
9. **Family Sharing** for the subscription is an App Store Connect choice and is not visible in code. If it is turned on, add a sentence.
10. **Trial length:** the terms do not name a length, because the app shows whatever the store offers. The website promises 3 days (`hero_note`, `trial_title`, `a7`). Keep the App Store introductory offer at 3 days free, or update the website.
11. **Language:** the terms are English only; the site tells ru and cs visitors so. Czech consumer law may require a Czech version for Czech consumers. Ask counsel.
12. **EU trader status** (Digital Services Act): App Store Connect asks whether you are a trader. If you are, your address, phone and email are shown on the App Store. Also check the website imprint requirements of the chosen country.
13. **Russia storefront and sanctions** (`rootit/implementation-plan.md:376`): payments do not work there, and the terms say nothing about it.
14. **Changes to paid features** follow the EU Digital Content Directive (notice, and a right to end the contract if a change is significantly negative). The draft promises notice; counsel should check the wording.

15. **Complaints section:** added for Slovak consumer law (Act 108/2024), with a 30 day handling time. Counsel should check whether a fuller complaints procedure (reklamačný poriadok) is needed, given that Apple sells the subscription.
16. **Notice period for changes to the terms:** 7 days, as in Unrot's terms (s.24), owner's decision 2026-12-14; changes required by law may apply sooner. EU law asks for reasonable notice and a way out (cancel before the change); counsel should confirm 7 days is enough.

App copy to align: `subscription.expired.detail` says "Your blocked apps stay as you set them", while the shields are lifted (the selection is kept). Consider "Your chosen apps are kept and unlocked until you subscribe again."

Resolved since the 2026-12-11 notes: the Terms and Privacy links are set and live (`links.ts:6-7`, `paywall-view.tsx:363-364`); purchases and restore work through RevenueCat; shields are lifted when a subscription lapses (`blocking.ts:16-18`); Delete my data now clears the Screen Time selection; the feedback form now sends; the trial reminder exists (`purchases.ts:76-91`), so the website's Day 2 text could promise it again.

## Comparison with similar apps (2026-12-14)

The owner asked to align both pages with Unrot (unrot.com/privacy and /terms, Unrot OÜ, Estonia, July 6, 2026) and
Brainrot (thebrainrotapp.com/privacy.html and /terms.html, Smolworks Inc., October 20, 2026). Their products differ
(accounts, OpenAI photo checks, Firebase, AppsFlyer, Meta and TikTok ads, web payments), so their data practices were
not copied; only clauses that fit Rootit's code were adopted.

Adopted: controller identification with registry number; named supervisory authority; data breach section (Unrot);
statement that random IDs are still personal data (Brainrot); explicit "no tracking permission" line; balancing
statement for legitimate interests; whether giving data is required (GDPR Art. 13(2)(e)); copy of transfer safeguards;
aggregated data kept without limit (Unrot); short US section with no sale or sharing (Unrot's California section);
notice period for changes (Unrot, 7 days); in the terms: EU/UK 14 day withdrawal (Unrot s.16), international use (Unrot
s.22), language clause (Unrot s.21), force majeure (Unrot s.23), notice period and continued use after it (Unrot s.24).

Deliberately not copied, because it is invalid for EU consumers or does not apply: "by using the service you consent"
(Unrot); arbitration and class action waiver (Unrot s.20); termination "for any reason" and unilateral price changes
without notice (Unrot s.1, s.5.3, s.15); credits that expire without notice (Unrot s.4.3); broad indemnity (Unrot
s.14); DMCA notice process (no user content is hosted); minimum age 13 (Slovakia's digital consent age is 16); AI,
photo, account, web payment and advertising clauses (Rootit has none); "no fixed retention period" (Brainrot).
