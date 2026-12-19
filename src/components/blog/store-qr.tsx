import { QrCode } from '#/components/site/qr-code'
import { StoreButton } from '#/components/site/store-button'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'

/** QR code and button for the App Store, inside an article. */
export function StoreQr() {
  return (
    <aside className="my-12 flex flex-col items-center gap-6 rounded-4xl bg-sky p-8 text-center sm:flex-row sm:text-left">
      <QrCode className="size-40" />
      <div className="flex flex-col items-center gap-3 sm:items-start">
        <p className="heading-5">{m.qr_title()}</p>
        <p className="body-3 text-muted">{SITE.appStoreUrl ? m.qr_scan() : m.qr_soon()}</p>
        <StoreButton />
      </div>
    </aside>
  )
}
