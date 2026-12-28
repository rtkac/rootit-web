import { CaretLeftIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'

import { useLocale } from '#/lib/locale'
import { m } from '#/paraglide/messages'

/** The way back to all articles, above an article's title. */
export function BlogCrumb() {
  return (
    <nav aria-label={m.breadcrumb()} className="mb-2">
      <Link
        to="/blog"
        activeOptions={{ exact: true }}
        className="-ml-1 inline-flex min-h-11 items-center gap-1 rounded-lg pr-2 button-sm text-forest underline-offset-4 hover:underline"
      >
        <CaretLeftIcon weight="bold" aria-hidden />
        {m.nav_blog()}
      </Link>
    </nav>
  )
}

/**
 * The newest date of an article, with its label, and the reading time. `updated` is for a real change to the content.
 * The structured data has both dates.
 */
export function ArticleDate({ published, updated, readTime }: { published: string; updated?: string; readTime: string }) {
  const day = updated ?? published
  const date = new Intl.DateTimeFormat(useLocale(), { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(day))
  return (
    <p className="mt-4 body-6 text-muted">
      <time dateTime={day}>{updated ? m.date_updated({ date }) : m.date_published({ date })}</time> · {readTime}
    </p>
  )
}

/** Who wrote the article. The same words are in its structured data (src/lib/schema.ts). */
export function Byline() {
  return (
    <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
      <p className="title-3">{m.author_line({ name: m.author_name(), role: m.author_role() })}</p>
      <p className="mt-1 body-6 text-muted">{m.author_bio()}</p>
    </div>
  )
}
