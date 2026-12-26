import { Link } from '@tanstack/react-router'

import { icon } from '#/components/demo/data'
import type { Locale } from '#/paraglide/runtime'
import { BREATHING } from './breathing-text'
import { ARTICLE } from './doomscrolling-text'
import { FOCUS } from './focus-text'
import { MOVING } from './moving-text'
import { NIGHT } from './night-text'
import { READING } from './reading-text'

const ALL = [
  { to: '/blog/how-to-stop-doomscrolling', text: ARTICLE, art: 'winddown' },
  { to: '/blog/how-to-focus-and-stop-scrolling', text: FOCUS, art: 'focus' },
  { to: '/blog/stop-scrolling-start-breathing', text: BREATHING, art: 'breathe' },
  { to: '/blog/stop-scrolling-start-reading', text: READING, art: 'reading' },
  { to: '/blog/how-to-stop-scrolling-at-night', text: NIGHT, art: 'nap' },
  { to: '/blog/stop-scrolling-start-moving', text: MOVING, art: 'walk' },
] as const

/** Every other article, under the one being read. */
export function RelatedArticles({
  current,
  locale,
  title,
}: {
  current: (typeof ALL)[number]['to'] | '/earn-screen-time'
  locale: Locale
  title: string
}) {
  return (
    <nav aria-label={title} className="mt-16">
      <h2 className="title-1">{title}</h2>
      <ul className="mt-4 flex flex-col gap-2">
        {ALL.filter(({ to }) => to !== current).map(({ to, text, art }) => (
          <li key={to}>
            <Link
              to={to}
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:bg-raised"
            >
              <img src={icon(art)} alt="" width={56} height={56} loading="lazy" className="size-10 shrink-0" />
              <span className="title-3">{text[locale].title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
