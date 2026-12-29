import qrcode from 'qrcode-generator'

import { SITE } from '#/lib/site'
import { useStoreUrl } from '#/lib/store-url'
import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'

/** QR code for the App Store. Until SITE.appStoreUrl is set, it opens the website. */
export function QrCode({ className }: { className?: string }) {
  const storeUrl = useStoreUrl()
  const qr = qrcode(0, 'M')
  qr.addData(storeUrl || SITE.url)
  qr.make()
  const size = qr.getModuleCount()
  let path = ''
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (qr.isDark(row, col)) path += `M${col} ${row}h1v1h-1z`
    }
  }

  return (
    <svg
      viewBox={`-2 -2 ${size + 4} ${size + 4}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={storeUrl ? m.qr_label_store() : m.qr_label_site()}
      className={cn('shrink-0 rounded-2xl bg-surface text-foreground', className)}
    >
      <path d={path} fill="currentColor" />
    </svg>
  )
}
