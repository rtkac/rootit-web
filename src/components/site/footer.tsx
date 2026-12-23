import { Link } from '@tanstack/react-router'

import { GA_ID, openConsent } from '#/lib/consent'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'
import { LocaleLinks } from './locale-links'

const link = 'body-6 rounded-lg py-2 text-muted transition-colors hover:text-foreground aria-[current=page]:text-forest'

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-12 text-center">
      <div className="flex flex-wrap items-center justify-center gap-x-6">
        <Link to="/blog/how-to-stop-doomscrolling" className={link}>
          {m.nav_blog()}
        </Link>
        <Link to="/earn-screen-time" className={link}>
          {m.footer_earn()}
        </Link>
        <Link to="/privacy" className={link}>
          {m.footer_privacy()}
        </Link>
        <Link to="/terms" className={link}>
          {m.footer_terms()}
        </Link>
        {/* Withdrawing consent must be as easy as giving it, so the banner can be reopened from every page. */}
        {GA_ID && (
          <button type="button" onClick={openConsent} className={link}>
            {m.cookie_settings()}
          </button>
        )}
        <a href={`mailto:${SITE.email}`} className={link}>
          {m.footer_contact()}: {SITE.email}
        </a>
      </div>
      <LocaleLinks />
      <p className="caption-5 text-muted">© 2026 Rootit. {m.footer_rights()}</p>
    </footer>
  )
}
