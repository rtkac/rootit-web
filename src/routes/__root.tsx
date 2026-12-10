import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#fbf8f1' },
      { title: m.meta_title() },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang={getLocale()}>
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main"
          className="button-sm fixed top-2 left-2 z-[60] -translate-y-24 rounded-lg bg-amber px-3 py-2 text-ink transition-transform focus:translate-y-0"
        >
          {m.skip()}
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
