import { Link } from '@tanstack/react-router'

import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'
import { Footer } from './footer'
import { Nav } from './nav'

export type LegalSection = { title: string; body: string[] }

export function Legal({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-[680px] px-6 pt-32 pb-16">
        <Link to="/" className="button-sm text-forest underline underline-offset-4">
          {m.back_home()}
        </Link>
        {getLocale() !== 'en' && <p className="mt-6 body-6 text-muted">{m.legal_english()}</p>}
        <article lang="en" className="mt-6">
          <h1 className="heading-3">{title}</h1>
          <p className="mt-4 rounded-2xl border border-amber p-4 body-5 text-ember">
            Draft, last updated December 9, 2026. Have it reviewed and fill in the marked fields before publishing.
          </p>
          {sections.map((s) => (
            <section key={s.title} className="mt-10">
              <h2 className="heading-6">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 body-3 text-muted">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  )
}
