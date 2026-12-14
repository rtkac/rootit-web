import { Link } from '@tanstack/react-router'

import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'
import { Footer } from './footer'
import { Nav } from './nav'

/** A paragraph, or a bulleted list when it is an array. */
export type LegalBlock = string | string[]
/** `id` makes the section linkable, for example /privacy#cookies from the cookie banner. */
export type LegalSection = { id?: string; title: string; body: LegalBlock[] }

export function Legal({ title, updated, sections }: { title: string; updated: string; sections: LegalSection[] }) {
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
          <p className="mt-4 body-6 text-muted">Last updated: {updated}</p>
          {sections.map((s) => (
            <section key={s.title} id={s.id} className="mt-10 scroll-mt-32">
              <h2 className="heading-6">{s.title}</h2>
              {s.body.map((block) =>
                typeof block === 'string' ? (
                  <p key={block} className="mt-3 body-3 text-muted">
                    {block}
                  </p>
                ) : (
                  <ul key={block.join()} className="mt-3 list-disc space-y-2 pl-5 body-3 text-muted marker:text-forest">
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  )
}
