import { useRouter, useRouterState } from '@tanstack/react-router'

import { useLocale } from '#/lib/locale'
import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { locales, localizeHref, type Locale } from '#/paraglide/runtime'

export const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', ru: 'Русский', cs: 'Čeština' }

const looks = {
  // Short codes in a row, for the footer.
  codes: { list: 'flex items-center gap-1', link: 'px-2 py-3 caption-3 uppercase hover:bg-raised aria-current:text-forest' },
  // Full names under each other, for the header's menu.
  menu: {
    list: 'flex flex-col gap-1',
    link: 'px-3 py-2 body-5 hover:bg-raised aria-current:bg-mint aria-current:text-forest',
  },
  // Full names side by side in one control, for the phone menu.
  segmented: {
    list: 'grid grid-cols-3 gap-1 rounded-2xl border border-line bg-surface p-1',
    link: 'rounded-xl py-3 text-center button-sm aria-current:bg-forest aria-current:text-surface',
  },
}

/** Real links, so each language is crawlable. A plain click switches without a reload. */
export function LocaleLinks({ look = 'codes', className }: { look?: keyof typeof looks; className?: string }) {
  const path = useRouterState({ select: (s) => s.location.pathname })
  const router = useRouter()
  const current = useLocale()

  const switchTo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Leave new tab and new window clicks to the browser.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    // The router's own links always keep the current language, so push the other one's URL directly.
    router.history.push(e.currentTarget.pathname)
    // getLocale() reads the address bar, so update it before anything renders.
    router.history.flush()
  }

  return (
    <ul aria-label={m.language()} className={cn(looks[look].list, className)}>
      {locales.map((locale) => (
        <li key={locale}>
          <a
            href={localizeHref(path, { locale })}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === current ? 'true' : undefined}
            onClick={switchTo}
            className={cn('block rounded-lg text-muted transition-colors', looks[look].link)}
          >
            {look === 'codes' ? locale : LANGUAGE_NAMES[locale]}
          </a>
        </li>
      ))}
    </ul>
  )
}
