import { Link, useRouter } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

import { startAnalytics, trackPage } from '#/lib/analytics'
import { choose, GA_ID, useConsent } from '#/lib/consent'
import { m } from '#/paraglide/messages'

// Both answers look and weigh the same, and closing is not an answer: EU regulators require that declining is as easy
// as allowing. The banner does not block the page; until there is an answer, analytics stays off.
const button =
  'flex-1 rounded-full border border-line bg-surface px-3 py-2 button-sm text-foreground transition-[transform,background-color] hover:bg-raised active:scale-[0.98] sm:flex-none'

/** Starts Google Analytics once it is allowed, counts the current page, then each page the visitor opens after that. */
function useAnalytics(allowed: boolean) {
  const router = useRouter()
  useEffect(() => {
    if (!allowed) return
    startAnalytics(GA_ID)
    trackPage()
    // After the new page has rendered, so its title is in place. Only a new path counts: a jump to #faq is the same page.
    return router.subscribe('onRendered', (e) => {
      if (e.pathChanged) trackPage()
    })
  }, [allowed, router])
}

export function ConsentBanner() {
  const { ready, analytics, open, reopened } = useConsent()
  useAnalytics(ready && analytics)

  // Opened from Cookie settings: move focus into the banner, and give it back to the footer when it closes.
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (!open || !reopened) return
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    heading.current?.focus()
    return () => previous?.focus()
  }, [open, reopened])

  if (!ready || !open) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-4">
      <section
        aria-labelledby="consent-title"
        className="pointer-events-auto w-full max-w-xl animate-in rounded-2xl border border-line bg-surface/90 p-4 shadow-lg shadow-forest/10 backdrop-blur-xl duration-500 ease-out-soft fade-in slide-in-from-bottom-6 motion-reduce:slide-in-from-bottom-0"
      >
        <h2 id="consent-title" ref={heading} tabIndex={-1} className="title-3 text-balance">
          {m.cookie_title()}
        </h2>
        <p className="mt-2 body-6 text-pretty text-muted">
          {m.cookie_body()}{' '}
          <Link to="/privacy" hash="cookies" className="text-forest underline underline-offset-4">
            {m.cookie_more()}
          </Link>
        </p>
        <div className="mt-4 flex gap-2 sm:justify-end">
          <button type="button" className={button} onClick={() => choose(false)}>
            {m.cookie_decline()}
          </button>
          <button type="button" className={button} onClick={() => choose(true)}>
            {m.cookie_accept()}
          </button>
        </div>
      </section>
    </div>
  )
}
