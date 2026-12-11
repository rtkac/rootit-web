import { useRouterState } from '@tanstack/react-router'

import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { getLocale, locales, localizeHref } from '#/paraglide/runtime'

/** Real links, so each language is crawlable and loads its own page. */
export function LocaleLinks({ className }: { className?: string }) {
  const path = useRouterState({ select: (s) => s.location.pathname })
  return (
    <ul aria-label={m.language()} className={cn('items-center gap-1', className)}>
      {locales.map((locale) => (
        <li key={locale}>
          <a
            href={localizeHref(path, { locale })}
            hrefLang={locale}
            aria-current={locale === getLocale() ? 'true' : undefined}
            className="block rounded-lg px-2 py-3 caption-3 text-muted uppercase transition-colors hover:bg-raised hover:text-foreground aria-current:text-forest"
          >
            {locale}
          </a>
        </li>
      ))}
    </ul>
  )
}
