import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { paraglideVitePlugin } from '@inlang/paraglide-js'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

import inlang from './project.inlang/settings.json' with { type: 'json' }
import { SITE } from './src/lib/site'

/**
 * Paths Google should index, without a language prefix, each with the day its content or links last changed (the sitemap's lastmod).
 * Move a date only for a real change to that page. Without one, the sitemap would claim every page changed on the day of the build.
 */
const INDEXED_PAGES = {
  '/': '2026-12-21',
  '/blog/how-to-stop-doomscrolling': '2026-12-23',
  '/blog/stop-scrolling-start-moving': '2026-12-23',
  '/blog/how-to-focus-and-stop-scrolling': '2026-12-23',
  '/blog/stop-scrolling-start-breathing': '2026-12-23',
  '/blog/stop-scrolling-start-reading': '2026-12-23',
  // The "Last updated" date the two legal pages show.
  '/privacy': '2026-12-14',
  '/terms': '2026-12-14',
}

// Paraglide's url strategy, as localizeHref in src/lib/head.ts gives it: English has no prefix, the others start with /ru or /cs.
const localize = (path: string, locale: string) => (locale === inlang.baseLocale ? path : `/${locale}${path}`)

// Each path once per language, each entry with the same hreflang alternates as pageHead's links (itself included).
const sitemapPages = Object.entries(INDEXED_PAGES).flatMap(([path, lastmod]) => {
  const alternateRefs = [
    ...inlang.locales.map((locale) => ({ hreflang: locale, href: SITE.url + localize(path, locale) })),
    { hreflang: 'x-default', href: SITE.url + localize(path, inlang.baseLocale) },
  ]
  return inlang.locales.map((locale) => ({ path: localize(path, locale), sitemap: { lastmod, alternateRefs } }))
})

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    paraglideVitePlugin({
      project: './project.inlang',
      outdir: './src/paraglide',
      strategy: ['url', 'baseLocale'],
    }),
    nitro({
      preset: 'netlify',
      compressPublicAssets: true,
      rollupConfig: { external: [/^@sentry\//] },
    }),
    tailwindcss(),
    // Prerenders these pages into dist, so Netlify serves them from its CDN, and writes dist/sitemap.xml from them.
    // Anything else (unknown URLs, /ru without its slash) still goes to the server function.
    tanstackStart({
      pages: sitemapPages,
      sitemap: { enabled: true, host: SITE.url },
      // privacy.html rather than privacy/index.html: Netlify would redirect /privacy to /privacy/ for the latter.
      prerender: { enabled: true, autoSubfolderIndex: false, autoStaticPathsDiscovery: false, crawlLinks: false, failOnError: true },
    }),
    viteReact(),
  ],
})

export default config
