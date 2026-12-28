/**
 * Paths Google should index, without a language prefix, each with the day its content or links last changed: the sitemap's lastmod and the
 * structured data's dateModified, except in the articles, whose dateModified is the date they show. Move a date only for a real change to that page. Without one, the sitemap would claim every page changed on
 * the day of the build.
 */
export const PAGES = {
  '/': '2026-12-28',
  '/earn-screen-time': '2026-12-28',
  '/blog': '2026-12-28',
  '/blog/how-to-stop-doomscrolling': '2026-12-28',
  '/blog/stop-scrolling-start-moving': '2026-12-26',
  '/blog/how-to-focus-and-stop-scrolling': '2026-12-28',
  '/blog/stop-scrolling-start-breathing': '2026-12-26',
  '/blog/stop-scrolling-start-reading': '2026-12-26',
  '/blog/how-to-stop-scrolling-at-night': '2026-12-28',
  // The "Last updated" date the two legal pages show.
  '/privacy': '2026-12-14',
  '/terms': '2026-12-14',
}

export type PagePath = keyof typeof PAGES
