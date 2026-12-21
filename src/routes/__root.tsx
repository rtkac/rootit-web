import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Fragment } from 'react'

import { ConsentBanner } from '#/components/site/consent-banner'
import { useLocale } from '#/lib/locale'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'
import appCss from '../styles.css?url'

// Safari on iPhone shows its "Get Rootit" banner at the top of every page; no banner until the App Store link is set.
const appStoreId = SITE.appStoreUrl.match(/\/id(\d+)/)?.[1]

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#fbf8f1' },
      { title: m.meta_title() },
      ...(appStoreId ? [{ name: 'apple-itunes-app', content: `app-id=${appStoreId}` }] : []),
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  shellComponent: RootDocument,
  component: Root,
})

// A new language remounts the page, so every message is read again.
function Root() {
  return (
    <Fragment key={useLocale()}>
      <Outlet />
      <ConsentBanner />
    </Fragment>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang={useLocale()}>
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-2 left-2 z-[60] -translate-y-24 rounded-lg bg-amber px-3 py-2 button-sm text-ink transition-transform focus:translate-y-0"
        >
          {m.skip()}
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
