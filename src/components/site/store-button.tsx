import { AppleLogoIcon } from '@phosphor-icons/react'
import { useState } from 'react'

import { SITE } from '#/lib/site'
import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-br from-amber to-coral px-3 py-2 text-ink shadow-lg shadow-coral/30 transition-[transform,opacity] hover:opacity-90 active:scale-[0.98]'

/** The one primary action of the page. */
export function StoreButton({ compact, className }: { compact?: boolean; className?: string }) {
  const [asked, setAsked] = useState(false)
  const label = compact ? m.download_short() : m.download()
  const classes = cn(base, compact ? 'button-sm' : 'button-md', className)
  const content = (
    <>
      <AppleLogoIcon weight="fill" aria-hidden className="size-4" />
      {label}
    </>
  )

  if (SITE.appStoreUrl) {
    return (
      <a href={SITE.appStoreUrl} className={classes}>
        {content}
      </a>
    )
  }
  return (
    <span className="inline-flex flex-col items-center gap-2">
      <button type="button" className={classes} onClick={() => setAsked(true)}>
        {content}
      </button>
      {!compact && (
        <span role="status" className="caption-5 text-muted empty:hidden">
          {asked ? m.store_soon() : ''}
        </span>
      )}
    </span>
  )
}
