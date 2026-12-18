import qrcode from 'qrcode-generator'

import { StoreButton } from '#/components/site/store-button'
import { SITE } from '#/lib/site'

/** QR code and button for the App Store. Both follow SITE.appStoreUrl; until it is set, the code opens the website. */
export function StoreQr({ text }: { text: { title: string; scan: string; soon: string; qrStore: string; qrSite: string } }) {
  const qr = qrcode(0, 'M')
  qr.addData(SITE.appStoreUrl || SITE.url)
  qr.make()
  const size = qr.getModuleCount()
  let path = ''
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (qr.isDark(row, col)) path += `M${col} ${row}h1v1h-1z`
    }
  }

  return (
    <aside className="my-12 flex flex-col items-center gap-6 rounded-4xl bg-sky p-8 text-center sm:flex-row sm:text-left">
      <svg
        viewBox={`-2 -2 ${size + 4} ${size + 4}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label={SITE.appStoreUrl ? text.qrStore : text.qrSite}
        className="size-40 shrink-0 rounded-2xl bg-surface text-foreground"
      >
        <path d={path} fill="currentColor" />
      </svg>
      <div className="flex flex-col items-center gap-3 sm:items-start">
        <p className="heading-5">{text.title}</p>
        <p className="body-3 text-muted">{SITE.appStoreUrl ? text.scan : text.soon}</p>
        <StoreButton />
      </div>
    </aside>
  )
}
