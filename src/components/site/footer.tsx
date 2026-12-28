import { InstagramLogoIcon, TiktokLogoIcon, YoutubeLogoIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'

import { GA_ID, openConsent } from '#/lib/consent'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'
import { LocaleLinks } from './locale-links'

const link = 'body-6 rounded-lg py-2 text-muted transition-colors hover:text-foreground aria-[current=page]:text-forest'

const PROFILES = [
  { name: 'TikTok', href: SITE.profiles.tiktok, Icon: TiktokLogoIcon },
  { name: 'Instagram', href: SITE.profiles.instagram, Icon: InstagramLogoIcon },
  { name: 'YouTube', href: SITE.profiles.youtube, Icon: YoutubeLogoIcon },
]

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-12 text-center">
      <div className="flex flex-wrap items-center justify-center gap-x-6">
        <Link to="/blog" activeOptions={{ exact: true }} className={link}>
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
      <ul className="flex items-center gap-2">
        {PROFILES.map(({ name, href, Icon }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="me noreferrer"
              aria-label={m.footer_profile({ name })}
              className="flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-raised hover:text-foreground"
            >
              <Icon aria-hidden className="size-6" />
            </a>
          </li>
        ))}
      </ul>
      <LocaleLinks />
      <p className="caption-5 text-muted">© 2026 Rootit. {m.footer_rights()}</p>
    </footer>
  )
}
