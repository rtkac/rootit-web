import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { LocaleLinks } from './locale-links'
import { StoreButton } from './store-button'

export function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    { hash: 'how', label: m.nav_how() },
    { hash: 'demo', label: m.nav_demo() },
    { hash: 'faq', label: m.nav_faq() },
  ]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 48rem)')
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
          className="flex w-full items-center gap-2 rounded-2xl border border-line bg-surface/80 p-2 shadow-lg shadow-forest/5 backdrop-blur-xl md:w-auto md:gap-4"
        >
          <Link to="/" activeOptions={{ includeHash: true }} className="mr-auto flex items-center gap-2 rounded-lg pr-2 button-md">
            <img src="/img/logo.png" alt="" width={32} height={32} className="size-8 rounded-lg bg-white" />
            Rootit
          </Link>
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.hash}>
                <Link
                  to="/"
                  hash={l.hash}
                  activeOptions={{ includeHash: true }}
                  className="block rounded-lg px-3 py-2 body-5 text-muted transition-colors hover:bg-raised hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <LocaleLinks className="hidden md:flex" />
          <StoreButton compact />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? m.menu_close() : m.menu_open()}
            onClick={() => setOpen(!open)}
            className="relative size-10 rounded-lg transition-colors hover:bg-raised active:scale-[0.98] md:hidden"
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
          'fixed inset-0 z-40 flex flex-col gap-2 bg-background/90 px-6 pt-24 pb-8 backdrop-blur-2xl transition-opacity md:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        {links.map((l, i) => (
          <Link
            key={l.hash}
            to="/"
            hash={l.hash}
            activeOptions={{ includeHash: true }}
            onClick={() => setOpen(false)}
            className={cn(
              'rounded-lg py-3 heading-4 transition-[opacity,transform] duration-500',
              !open && 'translate-y-6 opacity-0 motion-reduce:translate-y-0',
            )}
            style={{ transitionDelay: open ? `${i * 60}ms` : '0ms' }}
          >
            {l.label}
          </Link>
        ))}
        <LocaleLinks className="mt-auto flex" />
      </div>
    </>
  )
}
