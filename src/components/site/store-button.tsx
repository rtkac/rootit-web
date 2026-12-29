import { AppleLogoIcon } from '@phosphor-icons/react'

import { useStoreUrl } from '#/lib/store-url'
import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-br from-amber to-coral px-3 py-2 text-ink shadow-lg shadow-coral/30 transition-[transform,opacity] hover:opacity-90 active:scale-[0.98]'

/** The one primary action of the page. Until SITE.appStoreUrl is set, it is a plain "Coming soon" label, not a button. */
export function StoreButton({ compact, className }: { compact?: boolean; className?: string }) {
  const storeUrl = useStoreUrl()
  const label = compact ? m.download_short() : m.download()
  const classes = cn(base, compact ? 'button-sm whitespace-nowrap' : 'button-md', className)
  const content = (
    <>
      <AppleLogoIcon weight="fill" aria-hidden className="size-4" />
      {label}
    </>
  )

  if (storeUrl) {
    return (
      <a href={storeUrl} className={classes}>
        {content}
      </a>
    )
  }
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-3 py-2 text-ink',
        compact ? 'title-4 whitespace-nowrap' : 'title-3',
        className,
      )}
    >
      <AppleLogoIcon weight="fill" aria-hidden className="size-4" />
      {compact ? m.store_soon_short() : m.store_soon()}
    </span>
  )
}
