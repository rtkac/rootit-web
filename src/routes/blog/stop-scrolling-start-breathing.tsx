import { PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef, useState } from 'react'

import { ACTIVITIES, MORE_ACTIVITIES, REST_ACTIVITIES } from '#/components/blog/app-clip'
import { BREATHING, type BreathingArticle } from '#/components/blog/breathing-text'
import { ARTICLE } from '#/components/blog/doomscrolling-text'
import { EarnDemo } from '#/components/blog/earn-demo'
import { FOCUS } from '#/components/blog/focus-text'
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
import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { getLocale, localizeHref, type Locale } from '#/paraglide/runtime'

const PATH = '/blog/stop-scrolling-start-breathing'
const PUBLISHED = '2026-12-21'

/** The demo offers the app's Mind and Rest categories. */
const GROUPS = [
  { category: 'mind' as const, activities: [...ACTIVITIES.slice(8), ...MORE_ACTIVITIES.slice(0, 2)] },
  { category: 'rest' as const, activities: REST_ACTIVITIES },
]
const STEPS = ['bg-mint', 'bg-sky', 'bg-lilac', 'bg-butter']
const SIGH = ['size-12', 'size-16', 'size-8']
const MOMENTS = ['sunrise', 'walk', 'work', 'bell', 'unlock', 'winddown']
const SOURCES = [
  'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/',
  'https://med.stanford.edu/news/insights/2023/02/cyclic-sighing-can-help-breathe-away-anxiety.html',
]

/** Minutes at about 200 words a minute, counted from everything the page shows. */
const readMinutes = (t: BreathingArticle) => {
  const words = (value: unknown): number =>
    typeof value === 'string' ? value.split(/\s+/).length : Object.values(value as object).reduce((sum: number, v) => sum + words(v), 0)
  const { metaTitle: _, description: __, demo, sources: ___, ...shown } = t
  return Math.ceil(words([shown, demo.title, demo.lead]) / 200)
}

export const Route = createFileRoute('/blog/stop-scrolling-start-breathing')({
  head: () => {
    const locale = getLocale()
    const t = BREATHING[locale]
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

/** The title over a circle that grows for five seconds and shrinks for five, to breathe along with. */
function Banner({ title, text }: { title: string; text: BreathingArticle['banner'] }) {
  const [paused, setPaused] = useState(false)
  return (
    <header
      className={cn('relative overflow-hidden rounded-4xl bg-foreground px-6 pt-10 pb-8 text-center text-surface', paused && 'orb-paused')}
    >
      <h1 className="mx-auto max-w-md heading-3 text-balance sm:heading-2">{title}</h1>
      <p className="mx-auto mt-4 max-w-sm title-3 text-balance text-mint">{text.lead}</p>
      <div aria-hidden className="relative mx-auto mt-8 flex size-64 items-center justify-center sm:size-80">
        <div className="absolute inset-0 rounded-full border border-surface/15" />
        <div className="orb absolute inset-0 rounded-full bg-leaf/25" />
        <div className="orb absolute inset-8 rounded-full bg-leaf/40" />
        <div className="relative flex size-32 items-center justify-center rounded-full bg-surface sm:size-40">
          <Art name="breathe" className="size-20 sm:size-24" />
        </div>
      </div>
      <p aria-hidden className="mt-6 grid heading-5">
        <span className="orb-in col-start-1 row-start-1">{text.in}</span>
        <span className="orb-out col-start-1 row-start-1">{text.out}</span>
      </p>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? text.play : text.pause}
        className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full bg-surface/15 transition-transform active:scale-[0.98] motion-reduce:hidden"
      >
        {paused ? <PlayIcon weight="fill" aria-hidden /> : <PauseIcon weight="fill" aria-hidden />}
      </button>
    </header>
  )
}

const related = (locale: Locale) =>
  [
    ['/blog/how-to-stop-doomscrolling', ARTICLE[locale].title, 'winddown'],
    ['/blog/how-to-focus-and-stop-scrolling', FOCUS[locale].title, 'focus'],
    ['/blog/stop-scrolling-start-moving', MOVING[locale].title, 'walk'],
  ] as const

function Page() {
  const article = useRef<HTMLElement>(null)
  const locale = useLocale()
  const t = BREATHING[locale]
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(PUBLISHED))

  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-[680px] px-6 pt-28 pb-16">
        <article ref={article}>
          <Banner title={t.title} text={t.banner} />
          <p className="mt-4 body-6 text-muted">
            <time dateTime={PUBLISHED}>{date}</time> · {readMinutes(t)} {t.readTime}
          </p>
          {paragraphs(t.intro)}

          <section className={section}>
            <h2 className={h2}>{t.why.title}</h2>
            {paragraphs(t.why.body)}
          </section>

          <section className={section}>
            <h2 className={h2}>{t.how.title}</h2>
            <p className={p}>{t.how.lead}</p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.how.steps.map(([title, text], i) => (
                <li key={title} className={`rounded-3xl p-6 ${STEPS[i]}`}>
                  <span className="flex size-10 items-center justify-center rounded-full bg-surface button-md tabular-nums">{i + 1}</span>
                  <h3 className="mt-4 heading-6">{title}</h3>
                  <p className="mt-2 body-3 text-muted">{text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-3xl border border-line bg-surface p-6 body-3">{t.how.note}</p>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.sigh.title}</h2>
            <p className={p}>{t.sigh.lead}</p>
            {/* The circle of each step is as big as the breath it stands for. */}
            <ol className="mt-6 grid gap-4 rounded-3xl bg-raised p-6 sm:grid-cols-3">
              {t.sigh.steps.map(([title, text], i) => (
                <li key={title} className="flex flex-col items-center text-center">
                  <span aria-hidden className="flex size-16 items-center justify-center">
                    <span className={`rounded-full bg-leaf ${SIGH[i]}`} />
                  </span>
                  <h3 className="mt-3 title-3">{title}</h3>
                  <p className="mt-1 body-6 text-muted">{text}</p>
                </li>
              ))}
            </ol>
            <p className={p}>{t.sigh.after}</p>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.plan.title}</h2>
            <p className={p}>{t.plan.lead}</p>
            <ol className="mt-6 flex flex-col gap-2">
              {t.plan.steps.map(([when, title, text]) => (
                <li key={when} className="flex flex-col items-start gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row">
                  <span className="rounded-full bg-butter px-3 py-1 button-sm whitespace-nowrap tabular-nums">{when}</span>
                  <div>
                    <h3 className="title-3">{title}</h3>
                    <p className="mt-1 body-6 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-3xl bg-mint p-6 body-3">{t.plan.note}</p>
          </section>

          <Tagline lines={t.tagline} className="min-h-0 px-0 py-24" />

          <section>
            <h2 className={h2}>{t.moments.title}</h2>
            <p className={p}>{t.moments.lead}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.moments.items.map(([moment, instead], i) => (
                <li key={moment} className="flex flex-col items-center rounded-3xl bg-raised p-6 text-center">
                  <Art name={MOMENTS[i]} className="size-14" />
                  <h3 className="mt-3 title-3 text-balance text-muted">{moment}</h3>
                  <p className="mt-3 rounded-full bg-mint px-3 py-1 caption-3">{t.moments.instead}</p>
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
            <p className="mt-4 body-6 text-muted">{t.disclaimer}</p>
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
