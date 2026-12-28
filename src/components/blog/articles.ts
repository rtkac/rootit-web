import type { PagePath } from '#/lib/pages'
import type { Locale } from '#/paraglide/runtime'
import { BREATHING } from './breathing-text'
import { ARTICLE } from './doomscrolling-text'
import { FOCUS } from './focus-text'
import { MOVING } from './moving-text'
import { NIGHT } from './night-text'
import { readMinutes } from './read-minutes'
import { READING } from './reading-text'

export type ArticlePath = Extract<PagePath, `/blog/${string}`>
/** Where an article stands on /blog: the first one to read, or the moment it helps with. */
export type Situation = 'start' | 'bed' | 'work' | 'minutes'

type Item = {
  to: ArticlePath
  situation: Situation
  art: string
  color: string
  title: (locale: Locale) => string
  readTime: (locale: Locale) => string
}

/**
 * Every article, for /blog and for "Keep reading". A new one goes here; its sentence for /blog goes in blog-text.ts and its preview picture in
 * src/lib/og.ts, and TypeScript asks for both once its path is in PAGES.
 */
export const ARTICLES: Item[] = [
  {
    to: '/blog/how-to-stop-doomscrolling',
    situation: 'start',
    art: 'winddown',
    color: 'bg-lilac',
    title: (locale) => ARTICLE[locale].title,
    readTime: (locale) => ARTICLE[locale].readTime,
  },
  {
    to: '/blog/how-to-focus-and-stop-scrolling',
    situation: 'work',
    art: 'focus',
    color: 'bg-peach',
    title: (locale) => FOCUS[locale].title,
    readTime: (locale) => `${readMinutes(FOCUS[locale])} ${FOCUS[locale].readTime}`,
  },
  {
    to: '/blog/stop-scrolling-start-breathing',
    situation: 'minutes',
    art: 'breathe',
    color: 'bg-mint',
    title: (locale) => BREATHING[locale].title,
    readTime: (locale) => `${readMinutes(BREATHING[locale])} ${BREATHING[locale].readTime}`,
  },
  {
    to: '/blog/how-to-stop-scrolling-at-night',
    situation: 'bed',
    art: 'nap',
    color: 'bg-lilac',
    title: (locale) => NIGHT[locale].title,
    readTime: (locale) => `${readMinutes(NIGHT[locale])} ${NIGHT[locale].readTime}`,
  },
  {
    to: '/blog/stop-scrolling-start-reading',
    situation: 'bed',
    art: 'reading',
    color: 'bg-sky',
    title: (locale) => READING[locale].title,
    readTime: (locale) => `${readMinutes(READING[locale])} ${READING[locale].readTime}`,
  },
  {
    to: '/blog/stop-scrolling-start-moving',
    situation: 'minutes',
    art: 'walk',
    color: 'bg-butter',
    title: (locale) => MOVING[locale].title,
    readTime: (locale) => MOVING[locale].readTime,
  },
]
