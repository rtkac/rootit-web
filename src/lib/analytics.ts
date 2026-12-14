// Google Analytics 4 (gtag.js), loaded only after the visitor allows it in the cookie banner (lib/consent.ts). Before
// that nothing is requested from Google and no cookie is set. The settings below are promised in the Privacy Policy.

type Gtag = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
    [disableFlag: `ga-disable-${string}`]: boolean | undefined
  }
}

/** The _ga cookies live for 13 months at most (GA's default is 2 years), the limit the CNIL accepts for analytics. */
const COOKIE_SECONDS = 13 * 30 * 24 * 60 * 60

let loaded = false

const gtag: Gtag = (...args) => window.gtag?.(...args)

export function startAnalytics(id: string) {
  if (!id) return
  // Google's own switch: true stops gtag.js from sending anything for this ID.
  window[`ga-disable-${id}`] = false
  if (!loaded) {
    loaded = true
    window.dataLayer = window.dataLayer ?? []
    // gtag.js only understands the Arguments object, not an array, so this cannot be a rest parameter.
    window.gtag = function () {
      // oxlint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments)
    }
    // No ads: the ad signals stay denied for good, and only analytics storage is granted (Consent Mode v2).
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' })
    gtag('js', new Date())
    gtag('config', id, {
      // Page views are sent by trackPage, so client side navigation is counted once per page.
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: COOKIE_SECONDS,
    })
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
    document.head.appendChild(script)
  }
  gtag('consent', 'update', { analytics_storage: 'granted' })
}

let lastPath = ''

/**
 * Counts the current page once, even when two callers report it (a language switch remounts the tracker while the
 * router announces the new page). The query string and hash are left out, so nothing typed into a URL reaches Google.
 */
export function trackPage() {
  const path = window.location.pathname
  if (!loaded || path === lastPath) return
  lastPath = path
  // Set for every later event too, so GA's automatic ones (scrolls, outbound clicks) also leave out the query and hash.
  gtag('set', { page_location: window.location.origin + path })
  gtag('event', 'page_view', { page_location: window.location.origin + path, page_title: document.title })
}

/** Withdrawn or declined consent: stops sending and deletes the cookies Google Analytics set. */
export function stopAnalytics(id: string) {
  if (!id) return
  window[`ga-disable-${id}`] = true
  lastPath = ''
  if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' })
  deleteAnalyticsCookies()
}

function deleteAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0]?.trim() ?? '')
    .filter((name) => name === '_ga' || name.startsWith('_ga_') || name === '_gid')
  if (names.length === 0) return
  // GA sets its cookies on the widest domain it can (".getrootit.com"), and a cookie is only removed with its own
  // domain, so try the host and each parent domain.
  const parts = window.location.hostname.split('.')
  const domains = ['', ...parts.slice(0, -1).map((_, i) => `; domain=.${parts.slice(i).join('.')}`)]
  for (const name of names) {
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain}`
  }
}
