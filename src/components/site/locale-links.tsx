import { useRouter, useRouterState } from '@tanstack/react-router'

import { useLocale } from '#/lib/locale'
import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { locales, localizeHref } from '#/paraglide/runtime'

/** Real links, so each language is crawlable. A plain click switches without a reload. */
export function LocaleLinks({ className }: { className?: string }) {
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
    <ul aria-label={m.language()} className={cn('items-center gap-1', className)}>
      {locales.map((locale) => (
        <li key={locale}>
          <a
            href={localizeHref(path, { locale })}
            hrefLang={locale}
            aria-current={locale === current ? 'true' : undefined}
            onClick={switchTo}
            className="block rounded-lg px-2 py-3 caption-3 text-muted uppercase transition-colors hover:bg-raised hover:text-foreground aria-current:text-forest"
          >
            {locale}
          </a>
        </li>
      ))}
    </ul>
  )
}
