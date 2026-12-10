import { m } from '#/paraglide/messages'
import { getLocale, locales, localizeHref } from '#/paraglide/runtime'
import { SITE } from './site'

const absolute = (path: string, locale = getLocale()) => SITE.url + localizeHref(path, { locale })

/** Title, social tags, canonical and language alternates for one page. */
export function pageHead(path: string, title: string = m.meta_title(), description: string = m.meta_description()) {
  const url = absolute(path)
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Rootit' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:locale', content: getLocale() },
      { property: 'og:image', content: `${SITE.url}/og.png` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Rootit' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'canonical', href: url },
      ...locales.map((locale) => ({ rel: 'alternate', hrefLang: locale, href: absolute(path, locale) })),
      { rel: 'alternate', hrefLang: 'x-default', href: absolute(path, 'en') },
    ],
  }
}
