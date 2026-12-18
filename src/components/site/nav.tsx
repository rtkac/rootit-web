import { GlobeIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { LanguageMenu } from './language-menu'
import { LocaleLinks } from './locale-links'
import { StoreButton } from './store-button'
import { useActiveLink } from './use-active-link'

export function Nav() {
  const [open, setOpen] = useState(false)
  const active = useActiveLink()
  const links = [
    { id: 'how', to: '/', hash: 'how', label: m.nav_how() },
    { id: 'demo', to: '/', hash: 'demo', label: m.nav_demo() },
    { id: 'faq', to: '/', hash: 'faq', label: m.nav_faq() },
    { id: 'blog', to: '/blog/how-to-stop-doomscrolling', hash: undefined, label: m.nav_blog() },
  ] as const

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-4">
        <nav
          aria-label={m.nav_label()}
          className="flex w-full max-w-5xl items-center gap-2 rounded-full border border-line bg-surface/90 p-2 shadow-lg shadow-forest/5 backdrop-blur-xl"
        >
          {/* Logo and actions take equal room on wide screens, which keeps the links in the middle. */}
          <div className="mr-auto flex lg:mr-0 lg:flex-1">
            <Link to="/" activeOptions={{ includeHash: true }} className="flex items-center gap-2 rounded-full pr-2 button-md">
              <img src="/img/logo.png" alt="" width={32} height={32} className="size-8 rounded-full sm:size-10" />
              {/* On the narrowest phones the logo stands alone, so the name is never cut off. */}
              <span className="max-[359px]:sr-only">Rootit</span>
            </Link>
          </div>
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <Link
                  to={l.to}
                  hash={l.hash}
                  activeOptions={{ includeHash: true }}
                  aria-current={active === l.id ? 'true' : undefined}
                  className="block rounded-full px-4 py-2 button-sm whitespace-nowrap text-muted transition-colors hover:bg-raised hover:text-foreground aria-[current]:bg-mint aria-[current]:text-forest"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-end gap-2 lg:flex-1">
            <LanguageMenu className="hidden lg:block" />
            <StoreButton compact />
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? m.menu_close() : m.menu_open()}
            onClick={() => setOpen(!open)}
            className="relative size-10 shrink-0 rounded-full transition-colors hover:bg-raised active:scale-[0.98] lg:hidden"
          >
            {[-1, 1].map((side) => (
              <span
                key={side}
                className="absolute top-1/2 left-1/2 -mt-px -ml-2.5 h-0.5 w-5 rounded-full bg-foreground transition-transform duration-500"
                style={{ transform: open ? `rotate(${side * 45}deg)` : `translateY(${side * 4}px)` }}
              />
            ))}
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          'fixed inset-0 z-40 flex flex-col gap-1 overflow-y-auto bg-background/95 px-4 pt-24 pb-8 backdrop-blur-2xl transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        {links.map((l, i) => (
          <Link
            key={l.id}
            to={l.to}
            hash={l.hash}
            activeOptions={{ includeHash: true }}
            aria-current={active === l.id ? 'true' : undefined}
            onClick={() => setOpen(false)}
            className={cn(
              'rounded-2xl px-4 py-3 heading-5 transition-[opacity,translate] duration-500 aria-[current]:bg-mint aria-[current]:text-forest',
              !open && 'translate-y-6 opacity-0 motion-reduce:translate-y-0',
            )}
            style={{ transitionDelay: open ? `${i * 60}ms` : '0ms' }}
          >
            {l.label}
          </Link>
        ))}
        {/* Right under the links, where the cookie banner and the browser's toolbar do not cover it. */}
        <div className="mt-4 border-t border-line pt-4">
          <p className="mb-2 flex items-center gap-2 px-1 button-sm text-muted">
            <GlobeIcon aria-hidden className="size-4" />
            {m.language()}
          </p>
          <LocaleLinks look="segmented" />
        </div>
      </div>
    </>
  )
}
