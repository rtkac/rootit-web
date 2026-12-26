import { articleSchema } from '#/lib/schema'
import { ARTICLE } from '#/components/blog/doomscrolling-text'
import { Linked } from '#/components/blog/linked'
import { RelatedArticles } from '#/components/blog/related-articles'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef } from 'react'

import { REST_ACTIVITIES } from '#/components/blog/app-clip'
import { BREATHING } from '#/components/blog/breathing-text'
import { EarnDemo } from '#/components/blog/earn-demo'
import { NIGHT, type NightArticle } from '#/components/blog/night-text'
import { NightCost, NightPlan } from '#/components/blog/night-widgets'
import { ScrollPlant } from '#/components/blog/scroll-plant'
import { StoreQr } from '#/components/blog/store-qr'
import { StoreButton } from '#/components/site/store-button'
import { icon } from '#/components/demo/data'
import { Footer } from '#/components/site/footer'
import { Nav } from '#/components/site/nav'
import { Tagline } from '#/components/site/tagline'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#/components/ui/accordion'
import { pageHead } from '#/lib/head'
import { useLocale } from '#/lib/locale'
import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'

const PATH = '/blog/how-to-stop-scrolling-at-night'
const PUBLISHED = '2026-12-26'

/** The demo offers the app's Rest category, which opens with Wind down. */
const GROUPS = [{ category: 'rest' as const, activities: REST_ACTIVITIES }]
const APP_ICONS = ['lock', 'winddown', 'coin']
const SWAPS = ['journal', 'breathe', 'reading', 'music', 'call']
const SOURCES = [
  'https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1548273/full',
  'https://aasm.org/americans-are-doomscrolling-at-bedtime-prioritizing-screen-time-over-sleep/',
]

/** Minutes at about 200 words a minute, counted from everything the page shows. */
const readMinutes = (t: NightArticle) => {
  const words = (value: unknown): number =>
    typeof value === 'string' ? value.split(/\s+/).length : Object.values(value as object).reduce((sum: number, v) => sum + words(v), 0)
  const { metaTitle: _, description: __, demo, sources: ___, ...shown } = t
  return Math.ceil(words([shown, demo.title, demo.lead]) / 200)
}

export const Route = createFileRoute('/blog/how-to-stop-scrolling-at-night')({
  head: () => {
    const locale = getLocale()
    const t = NIGHT[locale]
    const head = pageHead(PATH, `${t.metaTitle} | Rootit`, t.description)
    return {
      ...head,
      meta: head.meta.map((tag) => ('property' in tag && tag.property === 'og:type' ? { ...tag, content: 'article' } : tag)),
      scripts: articleSchema({
        path: PATH,
        title: t.title,
        description: t.description,
        published: PUBLISHED,
        faq: t.faq,
        sources: SOURCES,
        trail: [[ARTICLE[locale].title, '/blog/how-to-stop-doomscrolling']],
      }),
    }
  },
  component: Page,
})

const h2 = 'heading-4 text-balance'
const p = 'mt-4 title-2 font-normal text-pretty text-muted'
const section = 'mt-16'
const textLink = 'button-sm text-forest underline underline-offset-4'

const paragraphs = (body: string[]) =>
  body.map((text) => (
    <p key={text} className={p}>
      <Linked text={text} />
    </p>
  ))

const Art = ({ name, className }: { name: string; className: string }) => (
  <img src={icon(name)} alt="" width={56} height={56} loading="lazy" className={className} />
)

function Page() {
  const article = useRef<HTMLElement>(null)
  const locale = useLocale()
  const t = NIGHT[locale]
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(PUBLISHED))

  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-[680px] px-6 pt-28 pb-16">
        <article ref={article}>
          <NightCost locale={locale} title={t.title} text={t.cost} />
          <p className="mt-4 body-6 text-muted">
            <time dateTime={PUBLISHED}>{date}</time> · {readMinutes(t)} {t.readTime}
          </p>
          {paragraphs(t.intro)}

          {/* What the app does, before the long read starts. */}
          <aside className="mt-8 rounded-4xl bg-mint p-6">
            <h2 className="heading-6">{t.app.title}</h2>
            <ol className="mt-4 flex flex-col gap-3">
              {t.app.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-3 body-3">
                  <Art name={APP_ICONS[i]} className="size-10 shrink-0" />
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <StoreButton />
              <a href="#demo" className={`inline-flex min-h-11 items-center ${textLink}`}>
                {t.app.demo}
              </a>
            </div>
          </aside>

          <section className={section}>
            <h2 className={h2}>{t.why.title}</h2>
            {paragraphs(t.why.body)}
          </section>

          <section className={section}>
            <h2 className={h2}>{t.revenge.title}</h2>
            {paragraphs(t.revenge.body)}
          </section>

          <section className={section}>
            <h2 className={h2}>{t.sleep.title}</h2>
            <p className={p}>{t.sleep.lead}</p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.sleep.stats.map(([value, label]) => (
                <div key={value} className="flex flex-col-reverse justify-end rounded-3xl bg-peach p-6">
                  <dt className="mt-2 body-3">{label}</dt>
                  <dd className="heading-2 tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <p className={p}>{t.sleep.after}</p>
          </section>

          <section id="plan" className={`${section} scroll-mt-28`}>
            <h2 className={h2}>{t.plan.title}</h2>
            <p className={p}>{t.plan.lead}</p>
            <NightPlan key={locale} locale={locale} text={t.plan} />
            <p className={p}>{t.plan.note}</p>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.swaps.title}</h2>
            <p className={p}>{t.swaps.lead}</p>
            <ul className="mt-6 flex flex-col gap-2">
              {t.swaps.items.map(([state, title, text], i) => (
                <li key={state} className="flex gap-4 rounded-2xl border border-line bg-surface p-4">
                  <Art name={SWAPS[i]} className="size-10 shrink-0" />
                  <div className="min-w-0">
                    <p className="body-5 text-forest">{state}</p>
                    <h3 className="mt-1 title-2">{title}</h3>
                    <p className="mt-1 body-3 text-muted">
                      <Linked text={text} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="demo" className={`${section} scroll-mt-28`}>
            <h2 className={h2}>{t.demo.title}</h2>
            <p className={p}>{t.demo.lead}</p>
            <EarnDemo locale={locale} text={{ ...t.demo, questions: BREATHING[locale].demo.questions }} groups={GROUPS} />
          </section>

          {/* The store card's words are the same in every article. */}
          <StoreQr />

          <Tagline lines={t.tagline} className="min-h-0 px-0 pt-24 pb-6" />
          <p className="mx-auto max-w-md text-center title-2 font-normal text-balance text-muted">{t.ending}</p>

          <section className={section}>
            <h2 className={h2}>{t.faqTitle}</h2>
            <Accordion type="single" collapsible className="mt-6 flex flex-col gap-2">
              {t.faq.map(([q, a]) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger>{q}</AccordionTrigger>
                  <AccordionContent>{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section className={section}>
            <h2 className="title-1">{t.sourcesTitle}</h2>
            <ul className="mt-3 flex flex-col items-start gap-2">
              {SOURCES.map((href, i) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noreferrer" className={textLink}>
                    {t.sources[i]}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 body-6 text-muted">{t.disclaimer}</p>
          </section>
        </article>

        <RelatedArticles current="/blog/how-to-stop-scrolling-at-night" locale={locale} title={t.moreTitle} />
        <Link to="/" className={`mt-10 inline-block ${textLink}`}>
          {m.back_home()}
        </Link>
      </main>
      <Footer />
      <ScrollPlant target={article} label={t.progress} />
    </>
  )
}
