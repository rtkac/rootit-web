// Draws the preview pictures in public/og from src/lib/og.ts, one per page and language: bun scripts/og-images.ts
// Needs a Chrome or Chromium; CHROME=/path/to/it if it is not in the usual place.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

import { OG, ogImage } from '../src/lib/og'

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const dataUrl = (file: string, type: string) => `data:${type};base64,${readFileSync(resolve(file)).toString('base64')}`

const fonts = (['latin', 'latin-ext', 'cyrillic'] as const).map((set) => {
  const range = { latin: 'U+0000-00FF,U+2000-206F', 'latin-ext': 'U+0100-02BA', cyrillic: 'U+0301,U+0400-045F,U+0490-0491' }[set]
  const src = dataUrl(`node_modules/@fontsource-variable/manrope/files/manrope-${set}-wght-normal.woff2`, 'font/woff2')
  return `@font-face { font-family: Manrope; font-weight: 200 800; src: url(${src}); unicode-range: ${range} }`
})
const logo = dataUrl('public/img/logo.png', 'image/png')

const page = (title: string, art: string, color: string) => `<!doctype html><meta charset="utf-8"><style>
${fonts.join('\n')}
* { box-sizing: border-box; margin: 0 }
body { width: 1200px; height: 630px; padding: 64px; display: flex; align-items: center; gap: 48px; overflow: hidden;
  background: ${color}; color: #102419; font-family: Manrope; -webkit-font-smoothing: antialiased }
main { flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; justify-content: space-between }
.brand { display: flex; align-items: center; gap: 16px; font-size: 36px; font-weight: 600 }
.brand img { width: 56px; height: 56px; border-radius: 50% }
h1 { font-size: 72px; line-height: 1.1; font-weight: 600; letter-spacing: -0.025em; text-wrap: balance }
p { font-size: 28px; font-weight: 600; color: #0f6b3f }
.art { width: 400px; height: 400px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: #fff }
.art img { width: 256px; height: 256px; object-fit: contain }
</style><main><div class="brand"><img src="${logo}">Rootit</div><h1>${title.replace(/(?<=^|\s)(\p{L}) /gu, '$1&nbsp;')}</h1><p>getrootit.com</p></main>
<div class="art"><img src="${dataUrl(`public/img/icons/${art}.svg`, 'image/svg+xml')}"></div>`

mkdirSync('public/og', { recursive: true })
const temp = mkdtempSync(join(tmpdir(), 'og-'))
for (const [path, { title, art, color }] of Object.entries(OG)) {
  for (const locale of ['en', 'ru', 'cs'] as const) {
    const html = join(temp, 'page.html')
    writeFileSync(html, page(title[locale], art, color))
    const out = resolve(`public${ogImage(path, locale).file}`)
    execFileSync(CHROME, ['--headless', '--hide-scrollbars', '--window-size=1200,630', `--screenshot=${out}`, `file://${html}`], {
      stdio: 'ignore',
    })
    console.log(out)
  }
}
rmSync(temp, { recursive: true })
