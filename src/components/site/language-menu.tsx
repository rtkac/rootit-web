import { CaretDownIcon, GlobeIcon } from '@phosphor-icons/react'
import { Popover } from 'radix-ui'

import { useLocale } from '#/lib/locale'
import { m } from '#/paraglide/messages'
import { LocaleLinks } from './locale-links'

/** The header's language choice: one button showing the current language, with the others in a menu. */
export function LanguageMenu({ className }: { className?: string }) {
  const locale = useLocale()
  return (
    <div className={className}>
      <Popover.Root>
        <Popover.Trigger
          aria-label={`${m.language()}: ${locale.toUpperCase()}`}
          className="flex h-10 items-center gap-1.5 rounded-full px-3 button-sm text-muted uppercase transition-colors hover:bg-raised hover:text-foreground data-[state=open]:bg-raised data-[state=open]:text-foreground [&[data-state=open]>svg:last-child]:rotate-180"
        >
          <GlobeIcon aria-hidden className="size-4" />
          {locale}
          <CaretDownIcon aria-hidden className="size-3 transition-transform" />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            align="end"
            sideOffset={12}
            className="z-50 min-w-36 rounded-2xl border border-line bg-surface p-1 shadow-lg shadow-forest/10 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0"
          >
            <LocaleLinks look="menu" />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  )
}
