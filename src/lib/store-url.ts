import { useLocation } from '@tanstack/react-router'

import { SITE } from '#/lib/site'

/** The App Store link with the campaign that App Store Connect counts: "blog" on /blog and in the articles, "website" everywhere else. */
export function useStoreUrl() {
  const inBlog = useLocation({ select: ({ pathname }) => /^\/blog(\/|$)/.test(pathname) })
  if (!SITE.appStoreUrl) return ''
  return `${SITE.appStoreUrl}?pt=${SITE.appStoreProvider}&ct=${inBlog ? 'blog' : 'website'}&mt=8`
}
