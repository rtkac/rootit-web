import { m } from '#/paraglide/messages'
import { getLocale, locales, localizeHref } from '#/paraglide/runtime'
import { ogImage } from './og'
import { PAGES, type PagePath } from './pages'
import { SITE } from './site'

// Structured data (JSON-LD) for every indexed page. It only says what the page itself shows: no ratings, reviews or prices.

const absolute = (path: string, locale = getLocale()) => SITE.url + localizeHref(path, { locale })

const ORGANIZATION = `${SITE.url}/#organization`
const WEBSITE = `${SITE.url}/#website`
const AUTHOR = `${SITE.url}/#author`
const APP = `${SITE.url}/#app`

/** Who publishes the site, and the site itself. The same on every page. */
const site = () => [
  {
    '@type': 'Organization',
    '@id': ORGANIZATION,
    name: 'Rootit',
    url: SITE.url,
    logo: { '@type': 'ImageObject', url: `${SITE.url}/apple-touch-icon.png`, width: 180, height: 180 },
    email: SITE.email,
    sameAs: Object.values(SITE.profiles),
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: SITE.email },
  },
  { '@type': 'WebSite', '@id': WEBSITE, name: 'Rootit', url: SITE.url, inLanguage: locales, publisher: { '@id': ORGANIZATION } },
]

/** Who writes the articles, in the words of the byline (src/components/blog/article-parts.tsx). */
const author = () => ({ '@type': 'Person', '@id': AUTHOR, name: m.author_name(), jobTitle: m.author_role(), description: m.author_bio() })

const app = () => ({
  '@type': 'MobileApplication',
  '@id': APP,
  name: 'Rootit',
  description: m.meta_description(),
  url: absolute('/'),
  operatingSystem: 'iOS 18 or later',
  applicationCategory: 'LifestyleApplication',
  image: `${SITE.url}/img/logo.png`,
  screenshot: `${SITE.url}/img/hero-${getLocale()}-1536.webp`,
  author: { '@id': ORGANIZATION },
  publisher: { '@id': ORGANIZATION },
  ...(SITE.appStoreUrl && { installUrl: SITE.appStoreUrl, downloadUrl: SITE.appStoreUrl, sameAs: SITE.appStoreUrl }),
})

/** A step on the way to a page: its name and path. */
type Crumb = [name: string, path: PagePath]

const breadcrumb = (url: string, trail: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
})

const webPage = (path: PagePath, name: string, description: string, language: string = getLocale(), modified: string = PAGES[path]) => ({
  '@type': 'WebPage',
  '@id': `${absolute(path)}#webpage`,
  url: absolute(path),
  name,
  description,
  inLanguage: language,
  dateModified: modified,
  isPartOf: { '@id': WEBSITE },
})

const faqPage = (url: string, faq: readonly (readonly [string, string])[]) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  inLanguage: getLocale(),
  isPartOf: { '@id': `${url}#webpage` },
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

const itemList = (id: string, items: Crumb[]) => ({
  '@type': 'ItemList',
  '@id': id,
  itemListElement: items.map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, url: absolute(to) })),
})

const scripts = (graph: object[]) => [
  { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) },
]

export function homeSchema(faq: readonly (readonly [string, string])[]) {
  const url = absolute('/')
  return scripts([
    ...site(),
    { ...webPage('/', m.meta_title(), m.meta_description()), about: { '@id': APP }, primaryImageOfPage: `${SITE.url}/og.png` },
    { ...app(), featureList: [m.s1_title(), m.s2_title(), m.s3_title()] },
    faqPage(url, faq),
  ])
}

export function articleSchema({
  path,
  title,
  description,
  published,
  updated,
  faq,
  sources,
  guides,
}: {
  path: PagePath
  title: string
  description: string
  published: string
  /** The day the content last really changed, as the article shows it. */
  updated?: string
  faq: readonly (readonly [string, string])[]
  sources?: string[]
  /** The articles this one lists, for the main guide. */
  guides?: Crumb[]
}) {
  const url = absolute(path)
  // The blog's articles have a byline and the link back to the blog; /earn-screen-time is a page of the site itself.
  const inBlog = path.startsWith('/blog/')
  // An article shows its newest date, so this is the same one.
  const modified = updated ?? (inBlog ? published : PAGES[path])
  const trail: Crumb[] = inBlog ? [[m.nav_blog(), '/blog']] : []
  return scripts([
    ...site(),
    ...(inBlog ? [author()] : []),
    { ...webPage(path, title, description, getLocale(), modified), breadcrumb: { '@id': `${url}#breadcrumb` } },
    breadcrumb(url, [['Rootit', '/'], ...trail, [title, path]]),
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: title,
      description,
      image: { '@type': 'ImageObject', url: SITE.url + ogImage(path, getLocale()).file, width: 1200, height: 630 },
      datePublished: published,
      dateModified: modified,
      inLanguage: getLocale(),
      isAccessibleForFree: true,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      isPartOf: { '@id': `${url}#webpage` },
      author: { '@id': inBlog ? AUTHOR : ORGANIZATION },
      publisher: { '@id': ORGANIZATION },
      mentions: { '@id': APP },
      ...(sources && { citation: sources }),
    },
    app(),
    faqPage(url, faq),
    ...(guides ? [itemList(`${url}#guides`, guides)] : []),
  ])
}

/** The list of articles at /blog. */
export function blogSchema(title: string, description: string, articles: Crumb[]) {
  const url = absolute('/blog')
  return scripts([
    ...site(),
    {
      ...webPage('/blog', title, description),
      '@type': 'CollectionPage',
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@id': `${url}#articles` },
    },
    breadcrumb(url, [
      ['Rootit', '/'],
      [m.nav_blog(), '/blog'],
    ]),
    itemList(`${url}#articles`, articles),
  ])
}

/** Privacy and terms: written in English on every language's address. */
export function legalSchema(path: PagePath, title: string, description: string) {
  const url = absolute(path)
  return scripts([
    ...site(),
    { ...webPage(path, title, description, 'en'), breadcrumb: { '@id': `${url}#breadcrumb` } },
    breadcrumb(url, [
      ['Rootit', '/'],
      [title, path],
    ]),
  ])
}
