import { createFileRoute, Link } from '@tanstack/react-router'

import { ARTICLES, type Situation } from '#/components/blog/articles'
import { BLOG } from '#/components/blog/blog-text'
import { Linked } from '#/components/blog/linked'
import { StoreQr } from '#/components/blog/store-qr'
import { icon } from '#/components/demo/data'
import { Footer } from '#/components/site/footer'
import { Nav } from '#/components/site/nav'
import { pageHead } from '#/lib/head'
import { useLocale } from '#/lib/locale'
import { blogSchema } from '#/lib/schema'
import { cn } from '#/lib/utils'
import { getLocale } from '#/paraglide/runtime'

const PATH = '/blog'
/** In the order of the page. On wide screens "In bed" and "At work" share a row, as they hold three articles together. */
const SITUATIONS: Situation[] = ['start', 'bed', 'work', 'minutes']
const SPAN: Record<Situation, string> = { start: 'lg:col-span-3', bed: 'lg:col-span-2', work: '', minutes: 'lg:col-span-3' }

/** The articles in the order the page shows them. */
const listed = SITUATIONS.flatMap((situation) => ARTICLES.filter((article) => article.situation === situation))

export const Route = createFileRoute('/blog/')({
  head: () => {
    const locale = getLocale()
    const t = BLOG[locale]
    return {
      ...pageHead(PATH, t.metaTitle, t.description),
      scripts: blogSchema(
        t.title,
        t.description,
        listed.map(({ to, title }) => [title(locale), to]),
      ),
    }
  },
  component: Page,
})

function Page() {
  const locale = useLocale()
  const t = BLOG[locale]

  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-5xl px-6 pt-32 pb-16">
        <h1 className="heading-3 sm:heading-2">{t.title}</h1>
        <p className="mt-4 max-w-[680px] title-2 font-normal text-muted">{t.intro}</p>

        <div className="mt-12 grid gap-x-4 gap-y-12 lg:grid-cols-3">
          {SITUATIONS.map((situation) => {
            const first = situation === 'start'
            return (
              <section key={situation} aria-labelledby={situation} className={cn('flex flex-col', SPAN[situation])}>
                <h2 id={situation} className="heading-5">
                  {t.situations[situation]}
                </h2>
                <ul className={cn('mt-4 grid flex-1 gap-4', (situation === 'bed' || situation === 'minutes') && 'sm:grid-cols-2')}>
                  {listed
                    .filter((article) => article.situation === situation)
                    .map((article) => (
                      <li
                        key={article.to}
                        className={cn(
                          'relative flex flex-col gap-4 rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 active:translate-y-0 motion-reduce:hover:translate-y-0',
                          article.color,
                          first && 'sm:flex-row sm:items-center sm:gap-6',
                        )}
                      >
                        <img
                          src={icon(article.art)}
                          alt=""
                          width={80}
                          height={80}
                          className={cn('shrink-0', first ? 'size-20' : 'size-14')}
                        />
                        <div className="flex flex-1 flex-col items-start">
                          <h3 className={first ? 'heading-5' : 'heading-6'}>
                            {/* Stretched over the card, so a click anywhere on it opens the article. */}
                            <Link to={article.to} className="after:absolute after:inset-0 after:rounded-3xl">
                              {article.title(locale)}
                            </Link>
                          </h3>
                          <p className="mt-2 mb-4 max-w-[560px] body-3 text-muted">{t.gets[article.to]}</p>
                          <p className="mt-auto caption-4 text-forest">{article.readTime(locale)}</p>
                        </div>
                      </li>
                    ))}
                </ul>
              </section>
            )
          })}
        </div>

        <p className="mt-12 title-2 font-normal text-muted">
          <Linked text={t.more} />
        </p>
        <div className="mx-auto max-w-[680px]">
          <StoreQr />
        </div>
      </main>
      <Footer />
    </>
  )
}
