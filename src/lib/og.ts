import type { Locale } from '#/paraglide/runtime'
import type { PagePath } from './pages'

type Picture = { title: Record<Locale, string>; art: string; color: string }

/**
 * The preview picture of a page: its short title, also the picture's alt text, its icon (public/img/icons) and its background.
 * After a change here, or for a new page, draw the files in public/og again: bun scripts/og-images.ts
 */
export const OG: Record<Extract<PagePath, `/blog${string}` | '/earn-screen-time'>, Picture> = {
  '/blog': {
    title: { en: 'What to do instead of scrolling', ru: 'Чем заняться вместо ленты', cs: 'Co dělat místo scrollování' },
    art: 'sunrise',
    color: '#d8f3e3',
  },
  '/earn-screen-time': {
    title: { en: 'Earn your screen time', ru: 'Заработай экранное время', cs: 'Vydělej si čas u obrazovky' },
    art: 'coin',
    color: '#fff0c2',
  },
  '/blog/how-to-stop-doomscrolling': {
    title: { en: 'How to stop doomscrolling', ru: 'Как перестать думскроллить', cs: 'Jak přestat s doomscrollingem' },
    art: 'winddown',
    color: '#e9e3fd',
  },
  '/blog/stop-scrolling-start-moving': {
    title: { en: 'Stop scrolling, start moving', ru: 'Хватит листать, пора двигаться', cs: 'Přestaň scrollovat, začni se hýbat' },
    art: 'walk',
    color: '#fff0c2',
  },
  '/blog/how-to-focus-and-stop-scrolling': {
    title: { en: 'How to focus again', ru: 'Как снова сосредоточиться', cs: 'Jak se zase soustředit' },
    art: 'focus',
    color: '#ffe4d3',
  },
  '/blog/stop-scrolling-start-breathing': {
    title: { en: 'Still scrolling? Take a breath', ru: 'Всё ещё листаешь? Сделай вдох', cs: 'Pořád scrolluješ? Nadechni se' },
    art: 'breathe',
    color: '#d8f3e3',
  },
  '/blog/stop-scrolling-start-reading': {
    title: {
      en: 'Can’t stop scrolling? Start reading',
      ru: 'Не можешь перестать листать? Начни читать',
      cs: 'Nejde přestat scrollovat? Začni číst',
    },
    art: 'reading',
    color: '#d8eefc',
  },
  '/blog/how-to-stop-scrolling-at-night': {
    title: { en: 'How to stop scrolling at night', ru: 'Как не сидеть в телефоне перед сном', cs: 'Jak přestat scrollovat v posteli' },
    art: 'nap',
    color: '#e9e3fd',
  },
}

/** The picture's address on the site and its alt text; the shared one for pages without their own. */
export function ogImage(path: string, locale: Locale) {
  const own = path in OG ? OG[path as keyof typeof OG] : undefined
  return own ? { file: `/og/${path.split('/').at(-1)}-${locale}.png`, alt: own.title[locale] } : { file: '/og.png', alt: 'Rootit' }
}
