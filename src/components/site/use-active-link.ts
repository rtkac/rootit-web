import { useRouterState } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

const SECTIONS = ['how', 'demo', 'faq']

/** The menu item for where the visitor is: the blog, or the home page section that is being read. */
export function useActiveLink() {
  const path = useRouterState({ select: (s) => s.location.pathname })
  const [section, setSection] = useState<string>()

  useEffect(() => {
    if (path !== '/') return
    const update = () => {
      // A section counts once its top passes the upper part of the window, and until its bottom does.
      const line = window.innerHeight * 0.4
      setSection(
        SECTIONS.find((id) => {
          const box = document.getElementById(id)?.getBoundingClientRect()
          return box && box.top <= line && box.bottom > line
        }),
      )
    }
    const first = requestAnimationFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(first)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [path])

  if (path.includes('/blog/')) return 'blog'
  return path === '/' ? section : undefined
}
