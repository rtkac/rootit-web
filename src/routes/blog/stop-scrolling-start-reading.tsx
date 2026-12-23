import { Linked } from '#/components/blog/linked'
import { RelatedArticles } from '#/components/blog/related-articles'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef } from 'react'

import { MORE_ACTIVITIES } from '#/components/blog/app-clip'
import { EarnDemo } from '#/components/blog/earn-demo'
import { READING, type ReadingArticle } from '#/components/blog/reading-text'
import { PageTurner, PlanBuilder, ReadingCalculator, SelfCheck } from '#/components/blog/reading-widgets'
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
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'
import { getLocale, localizeHref } from '#/paraglide/runtime'

const PATH = '/blog/stop-scrolling-start-reading'
const PUBLISHED = '2026-12-23'

/** The demo offers the app's Learn category, which holds Reading. */
const GROUPS = [{ category: 'learn' as const, activities: MORE_ACTIVITIES.slice(2) }]
const APP_ICONS = ['lock', 'reading', 'unlock']
const STEPS = ['reading', 'winddown', 'lock', 'focus', 'check']
const SOURCES = [
  'https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder',
  'https://psycnet.apa.org/record/2007-19538-002',
]

/** Minutes at about 200 words a minute, counted from everything the page shows. */
const readMinutes = (t: ReadingArticle) => {
  const words = (value: unknown): number =>
    typeof value === 'string' ? value.split(/\s+/).length : Object.values(value as object).reduce((sum: number, v) => sum + words(v), 0)
  const { metaTitle: _, description: __, demo, sources: ___, ...shown } = t
  return Math.ceil(words([shown, demo.title, demo.lead]) / 200)
}

export const Route = createFileRoute('/blog/stop-scrolling-start-reading')({
  head: () => {
    const locale = getLocale()
    const t = READING[locale]
    const head = pageHead(PATH, `${t.metaTitle} | Rootit`, t.description)
    const url = SITE.url + localizeHref(PATH, { locale })
    return {
      ...head,
      meta: head.meta.map((tag) => ('property' in tag && tag.property === 'og:type' ? { ...tag, content: 'article' } : tag)),
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BlogPosting',
                headline: t.title,
                description: t.description,
                datePublished: PUBLISHED,
                inLanguage: locale,
                mainEntityOfPage: url,
                image: `${SITE.url}/og.png`,
                author: { '@type': 'Organization', name: 'Rootit', url: SITE.url },
                citation: SOURCES,
              },
              {
                '@type': 'FAQPage',
                mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
              },
            ],
          }),
        },
      ],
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
  const t = READING[locale]
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(PUBLISHED))

  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-[680px] px-6 pt-28 pb-16">
        <article ref={article}>
          {/* Keyed, so the book and the ticks start over in another language. */}
          <PageTurner key={locale} title={t.title} text={t.book} />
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
            <h2 className={h2}>{t.check.title}</h2>
            {paragraphs(t.check.body)}
            <SelfCheck key={locale} text={t.check} />
          </section>

          <section className={section}>
            <h2 className={h2}>{t.plan.title}</h2>
            {paragraphs(t.plan.body)}
            <PlanBuilder key={locale} text={t.plan} />
          </section>

          <section className={section}>
            <h2 className={h2}>{t.steps.title}</h2>
            <p className={p}>{t.steps.lead}</p>
            <ol className="mt-6 flex flex-col gap-2">
              {t.steps.items.map(([title, text], i) => (
                <li key={title} className="flex gap-4 rounded-2xl border border-line bg-surface p-4">
                  <Art name={STEPS[i]} className="size-10 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="title-3">{title}</h3>
                    <p className="mt-1 body-6 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="demo" className={`${section} scroll-mt-28`}>
            <h2 className={h2}>{t.demo.title}</h2>
            <p className={p}>{t.demo.lead}</p>
            <EarnDemo locale={locale} text={t.demo} groups={GROUPS} />
          </section>

          {/* The store card's words are the same in every article. */}
          <StoreQr />

          <section className={section}>
            <h2 className={h2}>{t.calc.title}</h2>
            <p className={p}>{t.calc.lead}</p>
            <ReadingCalculator locale={locale} text={t.calc} />
          </section>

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

        <RelatedArticles current="/blog/stop-scrolling-start-reading" locale={locale} title={t.moreTitle} />
        <Link to="/" className={`mt-10 inline-block ${textLink}`}>
          {m.back_home()}
        </Link>
      </main>
      <Footer />
      <ScrollPlant target={article} label={t.progress} />
    </>
  )
}
