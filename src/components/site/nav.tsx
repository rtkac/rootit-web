import { GlobeIcon } from '@phosphor-icons/react'
import { Link, useRouterState } from '@tanstack/react-router'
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
  const onHome = useRouterState({ select: (s) => s.location.pathname === '/' && !s.location.hash })
  // On the home page itself, a link to it goes back to the top. The router would open the same address and restore the old scroll position.
  const toTop = (e: React.MouseEvent) => {
    if (!onHome || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    window.scrollTo({ top: 0 })
  }
  const links = [
    { id: 'home', to: '/', hash: undefined, label: m.nav_home() },
    { id: 'how', to: '/', hash: 'how', label: m.nav_how() },
    { id: 'faq', to: '/', hash: 'faq', label: m.nav_faq() },
    { id: 'blog', to: '/blog', hash: undefined, label: m.nav_blog() },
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
            <Link
              to="/"
              activeOptions={{ includeHash: true }}
              onClick={toTop}
              className="flex items-center gap-2 rounded-full pr-2 button-md"
            >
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
                  activeOptions={{ includeHash: true, exact: true }}
                  aria-current={active === l.id ? 'true' : undefined}
                  // The highlight has its own attribute: the router marks every link to the current address with aria-current.
                  data-active={active === l.id || undefined}
                  onClick={l.id === 'home' ? toTop : undefined}
                  className="block rounded-full px-4 py-2 button-sm whitespace-nowrap text-muted transition-colors hover:bg-raised hover:text-foreground data-active:bg-mint data-active:text-forest"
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
            activeOptions={{ includeHash: true, exact: true }}
            aria-current={active === l.id ? 'true' : undefined}
            data-active={active === l.id || undefined}
            onClick={(e) => {
              setOpen(false)
              if (l.id === 'home') toTop(e)
            }}
            className={cn(
              'rounded-2xl px-4 py-3 heading-5 transition-[opacity,translate] duration-500 data-active:bg-mint data-active:text-forest',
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
