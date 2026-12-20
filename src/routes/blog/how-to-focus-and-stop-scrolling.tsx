import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef } from 'react'

import { ACTIVITIES, MORE_ACTIVITIES } from '#/components/blog/app-clip'
import { ARTICLE } from '#/components/blog/doomscrolling-text'
import { EarnDemo } from '#/components/blog/earn-demo'
import { FOCUS, type FocusArticle } from '#/components/blog/focus-text'
import { MOVING } from '#/components/blog/moving-text'
import { ScrollPlant } from '#/components/blog/scroll-plant'
import { StoreQr } from '#/components/blog/store-qr'
import { icon } from '#/components/demo/data'
import { Footer } from '#/components/site/footer'
import { Nav } from '#/components/site/nav'
import { Tagline } from '#/components/site/tagline'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#/components/ui/accordion'
import { pageHead } from '#/lib/head'
import { useLocale } from '#/lib/locale'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'
import { getLocale, localizeHref, type Locale } from '#/paraglide/runtime'

const PATH = '/blog/how-to-focus-and-stop-scrolling'
const PUBLISHED = '2026-12-20'

/** The demo offers the app's Mind and Learn categories. */
const GROUPS = [
  { category: 'mind' as const, activities: [...ACTIVITIES.slice(8), ...MORE_ACTIVITIES.slice(0, 2)] },
  { category: 'learn' as const, activities: MORE_ACTIVITIES.slice(2) },
]
/** The icons around the ring in the picture under the title, and where each sits. */
const ORBIT = [
  ['reading', 'top-0 left-0'],
  ['study', 'top-0 right-0'],
  ['meditate', 'bottom-0 left-0'],
  ['language', 'right-0 bottom-0'],
]
const STRUGGLES = [
  { art: 'reading', color: 'bg-sky' },
  { art: 'unlock', color: 'bg-peach' },
  { art: 'bell', color: 'bg-butter' },
  { art: 'work', color: 'bg-lilac' },
  { art: 'winddown', color: 'bg-mint' },
]
const SESSION = ['journal', 'lock', 'focus', 'breathe']
const SETTINGS = ['focus', 'bell', 'lock', 'tidy']
const SWAPS = ['sunrise', 'breathe', 'reading', 'walk', 'journal', 'winddown']
const SOURCES = [
  'https://www.universityofcalifornia.edu/news/how-sharpen-your-attention-and-meet-your-goals-2024',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC11834938/',
]

/** Minutes at about 200 words a minute, counted from everything the page shows. */
const readMinutes = (t: FocusArticle) => {
  const words = (value: unknown): number =>
    typeof value === 'string' ? value.split(/\s+/).length : Object.values(value as object).reduce((sum: number, v) => sum + words(v), 0)
  const { description: _, demo, sources: __, ...shown } = t
  return Math.ceil(words([shown, demo.title, demo.lead]) / 200)
}

export const Route = createFileRoute('/blog/how-to-focus-and-stop-scrolling')({
  head: () => {
    const locale = getLocale()
    const t = FOCUS[locale]
    const head = pageHead(PATH, `${t.title} | Rootit`, t.description)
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
      {text}
    </p>
  ))

const Art = ({ name, className }: { name: string; className: string }) => (
  <img src={icon(name)} alt="" width={56} height={56} loading="lazy" className={className} />
)

/** A timer ring around the focus icon, with other things to focus on at the corners. */
const HeroPicture = () => (
  <div aria-hidden className="mt-8 flex justify-center rounded-4xl bg-peach px-4 py-8 sm:py-12">
    <div className="relative flex w-full max-w-md items-center justify-center py-4">
      {ORBIT.map(([name, at]) => (
        <span
          key={name}
          className={`absolute flex size-14 items-center justify-center rounded-full bg-surface shadow-lg shadow-forest/10 sm:size-20 ${at}`}
        >
          <Art name={name} className="size-10 sm:size-14" />
        </span>
      ))}
      <div className="relative flex size-44 items-center justify-center rounded-full bg-surface shadow-xl shadow-forest/10 sm:size-64">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="5">
          <circle cx="50" cy="50" r="44" className="stroke-raised" />
          <circle cx="50" cy="50" r="44" className="stroke-leaf" strokeLinecap="round" pathLength="100" strokeDasharray="72 100" />
        </svg>
        <Art name="focus" className="size-20 sm:size-32" />
      </div>
    </div>
  </div>
)

/** The two averages as bars, the second as long as 47 is next to 150. */
const AttentionBars = ({ bars, note }: Pick<FocusArticle['attention'], 'bars' | 'note'>) => (
  <figure className="mt-6 rounded-3xl border border-line bg-surface p-6">
    {bars.map(([label, value], i) => (
      <div key={label} className="mb-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="body-5 text-muted">{label}</span>
          <span className="heading-5 whitespace-nowrap tabular-nums">{value}</span>
        </div>
        <div className="mt-2 h-4 overflow-hidden rounded-full bg-raised">
          <div className={`h-full rounded-full ${i ? 'w-[31%] bg-coral' : 'w-full bg-leaf'}`} />
        </div>
      </div>
    ))}
    <figcaption className="caption-5 text-muted">{note}</figcaption>
  </figure>
)

const related = (locale: Locale) =>
  [
    ['/blog/how-to-stop-doomscrolling', ARTICLE[locale].title, 'winddown'],
    ['/blog/stop-scrolling-start-moving', MOVING[locale].title, 'walk'],
  ] as const

function Page() {
  const article = useRef<HTMLElement>(null)
  const locale = useLocale()
  const t = FOCUS[locale]
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(PUBLISHED))

  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-[680px] px-6 pt-32 pb-16">
        <article ref={article}>
          <h1 className="heading-3 text-balance sm:heading-2">{t.title}</h1>
          <p className="mt-4 body-6 text-muted">
            <time dateTime={PUBLISHED}>{date}</time> · {readMinutes(t)} {t.readTime}
          </p>
          <HeroPicture />
          {paragraphs(t.intro)}

          <section className={section}>
            <h2 className={h2}>{t.attention.title}</h2>
            {paragraphs(t.attention.body)}
            <AttentionBars bars={t.attention.bars} note={t.attention.note} />
            <p className={p}>{t.attention.after}</p>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.struggles.title}</h2>
            <p className={p}>{t.struggles.lead}</p>
            <ul className="mt-6 flex flex-col gap-4">
              {t.struggles.items.map(([quote, text], i) => {
                const { art, color } = STRUGGLES[i]
                return (
                  <li key={quote} className={`flex flex-col gap-4 rounded-3xl p-6 sm:flex-row ${color}`}>
                    <Art name={art} className="size-14 shrink-0" />
                    <div>
                      <h3 className="heading-6 text-balance">{quote}</h3>
                      <p className="mt-3 caption-3 text-forest">{t.struggles.tryLabel}</p>
                      <p className="mt-1 body-3 text-muted">{text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.session.title}</h2>
            <p className={p}>{t.session.lead}</p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.session.steps.map(([when, title, text], i) => (
                <li key={title} className="rounded-3xl border border-line bg-surface p-6">
                  <div className="flex items-center justify-between gap-4">
                    <Art name={SESSION[i]} className="size-12" />
                    <span className="rounded-full bg-butter px-3 py-1 button-sm">{when}</span>
                  </div>
                  <h3 className="mt-4 heading-6">{title}</h3>
                  <p className="mt-2 body-3 text-muted">{text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-3xl bg-mint p-6 body-3">{t.session.note}</p>
          </section>

          <Tagline lines={t.tagline} className="min-h-0 px-0 py-24" />

          <section>
            <h2 className={h2}>{t.settings.title}</h2>
            <p className={p}>{t.settings.lead}</p>
            <ul className="mt-6 flex flex-col gap-2">
              {t.settings.items.map(([title, path, text], i) => (
                <li key={title} className="flex gap-4 rounded-2xl border border-line bg-surface p-4">
                  <Art name={SETTINGS[i]} className="size-10 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="title-3">{title}</h3>
                    <p className="mt-1 caption-4 text-forest">{path}</p>
                    <p className="mt-1 body-6 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.research.title}</h2>
            {paragraphs(t.research.body)}
            <dl className="mt-6 grid gap-2 sm:grid-cols-3">
              {t.research.stats.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse justify-end rounded-3xl bg-lilac p-4 text-center">
                  <dt className="body-6 text-muted">{label}</dt>
                  <dd className="heading-4 tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <p className={p}>{t.research.takeaway}</p>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.swaps.title}</h2>
            <p className={p}>{t.swaps.lead}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.swaps.items.map(([moment, instead], i) => (
                <li key={moment} className="flex flex-col items-center rounded-3xl bg-raised p-6 text-center">
                  <Art name={SWAPS[i]} className="size-14" />
                  <h3 className="mt-3 title-3 text-balance text-muted">{moment}</h3>
                  <p className="mt-3 rounded-full bg-mint px-3 py-1 caption-3">{t.swaps.instead}</p>
                  <p className="mt-2 title-2 text-balance">{instead}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.demo.title}</h2>
            <p className={p}>{t.demo.lead}</p>
            <EarnDemo locale={locale} text={t.demo} groups={GROUPS} />
          </section>

          {/* The store card's words are the same in every article. */}
          <StoreQr />

          <section>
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
          </section>
        </article>

        <nav aria-label={t.moreTitle} className="mt-16">
          <h2 className="title-1">{t.moreTitle}</h2>
          <ul className="mt-4 flex flex-col gap-2">
            {related(locale).map(([to, title, art]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:bg-raised"
                >
                  <Art name={art} className="size-10 shrink-0" />
                  <span className="title-3">{title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/" className={`mt-10 inline-block ${textLink}`}>
          {m.back_home()}
        </Link>
      </main>
      <Footer />
      <ScrollPlant target={article} label={t.progress} />
    </>
  )
}
