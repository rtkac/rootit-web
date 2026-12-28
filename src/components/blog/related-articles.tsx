import { Link } from '@tanstack/react-router'

import { icon } from '#/components/demo/data'
import type { Locale } from '#/paraglide/runtime'
import { ARTICLES, type ArticlePath } from './articles'

/** Every other article, under the one being read. */
export function RelatedArticles({ current, locale, title }: { current: ArticlePath | '/earn-screen-time'; locale: Locale; title: string }) {
  return (
    <nav aria-label={title} className="mt-16">
      <h2 className="title-1">{title}</h2>
      <ul className="mt-4 flex flex-col gap-2">
        {ARTICLES.filter(({ to }) => to !== current).map((article) => (
          <li key={article.to}>
            <Link
              to={article.to}
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:bg-raised"
            >
              <img src={icon(article.art)} alt="" width={56} height={56} loading="lazy" className="size-10 shrink-0" />
              <span className="title-3">{article.title(locale)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
