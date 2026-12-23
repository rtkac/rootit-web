import { Linked } from '#/components/blog/linked'
import { RelatedArticles } from '#/components/blog/related-articles'
import { BREATHING } from '#/components/blog/breathing-text'
import { BrainIcon, ClockIcon, MoonIcon, SmileyIcon, WindIcon } from '@phosphor-icons/react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef } from 'react'

import { ACTIVITIES } from '#/components/blog/app-clip'
import { EarnDemo } from '#/components/blog/earn-demo'
import { MOVING } from '#/components/blog/moving-text'
import { ScrollPlant } from '#/components/blog/scroll-plant'
import { StoreQr } from '#/components/blog/store-qr'
import { icon } from '#/components/demo/data'
import { Footer } from '#/components/site/footer'
import { Nav } from '#/components/site/nav'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#/components/ui/accordion'
import { pageHead } from '#/lib/head'
import { useLocale } from '#/lib/locale'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'
import { getLocale, localizeHref } from '#/paraglide/runtime'

const PATH = '/blog/stop-scrolling-start-moving'
const PUBLISHED = '2026-12-19'

/** The activities left and right of the plant in the picture under the title. */
const HERO = [
  ['walk', 'workout'],
  ['yoga', 'cycling'],
]
/** Section ids, in the order of the text's `toc`. */
const SECTIONS = [
  { id: 'why', art: 'lock' },
  { id: 'benefits', art: 'sunrise' },
  { id: 'start', art: 'check' },
  { id: 'ways', art: 'walk' },
  { id: 'routine', art: 'workout' },
  { id: 'scrolling', art: 'winddown' },
  { id: 'try', art: 'coin' },
  { id: 'week', art: 'garden' },
]
/** The demo offers only the app's Move category. */
const MOVES = [{ category: 'move' as const, activities: ACTIVITIES.slice(0, 8) }]
const BENEFITS = [
  { Icon: SmileyIcon, color: 'bg-butter' },
  { Icon: BrainIcon, color: 'bg-lilac' },
  { Icon: WindIcon, color: 'bg-sky' },
  { Icon: MoonIcon, color: 'bg-peach' },
  { Icon: ClockIcon, color: 'bg-mint sm:col-span-2' },
]
const WAYS = [
  { art: ['walk', 'dogwalk'], color: 'bg-butter' },
  { art: ['workout', 'run'], color: 'bg-peach' },
  { art: ['yoga', 'stretch'], color: 'bg-lilac' },
  { art: ['cycling', 'swim'], color: 'bg-sky' },
]
/** Each day's activity and its minutes, matching the days' text. Together they make the 120 of the plant's second stage. */
const WEEK = [
  { art: 'walk', minutes: 10 },
  { art: 'stretch', minutes: 5 },
  { art: 'walk', minutes: 15 },
  { art: 'workout', minutes: 10 },
  { art: 'call', minutes: 20 },
  { art: 'cycling', minutes: 30 },
  { art: 'sunrise', minutes: 30 },
]
/** Lifetime earned minutes at which each plant stage starts (rootit: economy/ledger.ts). */
const STAGE_FROM = [0, 120, 500, 800, 1200]

export const Route = createFileRoute('/blog/stop-scrolling-start-moving')({
  head: () => {
    const locale = getLocale()
    const t = MOVING[locale]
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

const h2 = 'heading-4'
const p = 'mt-4 title-2 font-normal text-muted'
const section = 'mt-14'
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

// Each icon is drawn at a different height, so it is centred in a circle of one size.
const HeroColumn = ({ names }: { names: string[] }) => (
  <div className="flex flex-col gap-5 sm:gap-8">
    {names.map((name) => (
      <span key={name} className="flex size-14 items-center justify-center rounded-full bg-surface sm:size-20">
        <Art name={name} className="size-10 sm:size-14" />
      </span>
    ))}
  </div>
)

function Page() {
  const article = useRef<HTMLElement>(null)
  const locale = useLocale()
  const t = MOVING[locale]
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(PUBLISHED))

  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-[680px] px-6 pt-32 pb-16">
        <article ref={article}>
          <h1 className="heading-3 sm:heading-2">{t.title}</h1>
          <p className="mt-4 body-6 text-muted">
            <time dateTime={PUBLISHED}>{date}</time> · {t.readTime}
          </p>
          {/* The plant on white for contrast, with two activities on each side of it. */}
          <div aria-hidden className="mt-8 flex items-center justify-center gap-4 rounded-4xl bg-mint py-8 sm:gap-12 sm:py-12">
            <HeroColumn names={HERO[0]} />
            <div className="flex size-36 shrink-0 items-center justify-center rounded-full bg-surface shadow-xl shadow-forest/10 sm:size-56">
              <img src="/img/rootit_plant_stage_5.png" alt="" width={512} height={512} className="size-32 sm:size-48" />
            </div>
            <HeroColumn names={HERO[1]} />
          </div>
          {paragraphs(t.intro)}

          <nav aria-label={t.tocTitle} className="mt-8">
            <p className="title-3">{t.tocTitle}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SECTIONS.map(({ id, art }, i) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex items-center gap-2 rounded-full border border-line bg-surface py-2 pr-4 pl-3 button-sm transition-colors hover:bg-raised"
                  >
                    <Art name={art} className="size-6" />
                    {t.toc[i]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section id="why" className={section}>
            <h2 className={h2}>{t.why.title}</h2>
            {paragraphs(t.why.body)}
          </section>

          <section id="benefits" className={section}>
            <h2 className={h2}>{t.benefits.title}</h2>
            <p className={p}>{t.benefits.lead}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.benefits.items.map(([title, text], i) => {
                const { Icon, color } = BENEFITS[i]
                return (
                  <li key={title} className={`rounded-3xl p-6 ${color}`}>
                    <Icon weight="duotone" aria-hidden className="size-10 text-forest" />
                    <h3 className="mt-3 heading-6">{title}</h3>
                    <p className="mt-2 body-3 text-muted">{text}</p>
                  </li>
                )
              })}
            </ul>
          </section>

          <section id="start" className={section}>
            <h2 className={h2}>{t.start.title}</h2>
            <p className={p}>{t.start.lead}</p>
            <ol className="mt-6 flex flex-col gap-5">
              {t.start.steps.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span
                    aria-hidden
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest button-md text-surface"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="title-1">{title}</h3>
                    <p className="mt-1 body-3 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 rounded-3xl border border-line bg-surface p-6 body-3">{t.start.note}</p>
          </section>

          <section id="ways" className={section}>
            <h2 className={h2}>{t.ways.title}</h2>
            <p className={p}>{t.ways.lead}</p>
            <ul className="mt-6 flex flex-col gap-4">
              {t.ways.items.map(({ title, text, how }, i) => (
                <li key={title} className={`rounded-3xl p-6 ${WAYS[i].color}`}>
                  <div className="flex gap-2">
                    {WAYS[i].art.map((name) => (
                      <Art key={name} name={name} className="size-14" />
                    ))}
                  </div>
                  <h3 className="mt-3 heading-6">{title}</h3>
                  <p className="mt-2 body-3 text-muted">{text}</p>
                  <p className="mt-4 title-3">{t.ways.howLabel}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 body-3 text-muted marker:text-forest">
                    {how.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section id="routine" className={section}>
            <h2 className={h2}>{t.routine.title}</h2>
            <p className={p}>{t.routine.lead}</p>
            <ol className="mt-6 flex flex-col gap-2">
              {t.routine.rows.map(([time, title, text]) => (
                <li key={title} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
                  <span className="shrink-0 rounded-full bg-butter px-3 py-1 button-sm whitespace-nowrap">{time}</span>
                  <div>
                    <h3 className="title-3">{title}</h3>
                    <p className="body-6 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 caption-2 text-muted">{t.routine.note}</p>
          </section>

          <section id="scrolling" className={section}>
            <h2 className={h2}>{t.scrolling.title}</h2>
            {paragraphs(t.scrolling.body)}
            <ul className="mt-4 list-disc space-y-3 pl-5 title-2 font-normal text-muted marker:text-forest">
              {t.scrolling.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
            <Link to="/blog/how-to-stop-doomscrolling" className={`mt-4 inline-block ${textLink}`}>
              {t.scrolling.link}
            </Link>
          </section>

          <section id="try" className={section}>
            <h2 className={h2}>{t.demo.title}</h2>
            <p className={p}>{t.demo.lead}</p>
            <EarnDemo locale={locale} text={t.demo} groups={MOVES} />
          </section>

          <section id="week" className={section}>
            <h2 className={h2}>{t.week.title}</h2>
            <p className={p}>{t.week.lead}</p>
            <ol className="mt-6 flex flex-col gap-2">
              {t.week.days.map(([day, text], i) => {
                const { art, minutes } = WEEK[i]
                const total = WEEK.slice(0, i + 1).reduce((sum, d) => sum + d.minutes, 0)
                return (
                  <li key={day} className="flex items-center gap-4 rounded-2xl bg-raised p-4">
                    <Art name={art} className="size-12 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <h3 className="title-3">{day}</h3>
                      <p className="body-3 text-muted">{text}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="button-sm text-forest tabular-nums">
                        +{minutes} {t.week.min}
                      </p>
                      <p className="caption-5 text-muted tabular-nums">
                        {t.week.total} {total}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>
            <div className="mt-6 rounded-3xl bg-mint p-6">
              <h3 className="heading-6">{t.week.growth.title}</h3>
              <p className="mt-2 body-3 text-muted">{t.week.growth.body}</p>
              <ol className="mt-4 grid grid-cols-5 gap-1">
                {t.week.growth.stages.map((name, i) => (
                  <li key={name} className={`flex flex-col items-center rounded-2xl py-2 text-center ${i === 1 ? 'bg-surface' : ''}`}>
                    <img
                      src={`/img/rootit_plant_stage_${i + 1}.png`}
                      alt=""
                      width={512}
                      height={512}
                      loading="lazy"
                      className="size-12 sm:size-20"
                    />
                    <span className="mt-1 caption-4">{name}</span>
                    <span className="caption-5 text-muted tabular-nums">
                      {STAGE_FROM[i]} {t.week.min}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.feel.title}</h2>
            {paragraphs(t.feel.body)}
          </section>

          {/* The store card's words are the same in every article. */}
          <StoreQr />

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
              {[
                'https://www.who.int/news-room/fact-sheets/detail/physical-activity',
                'https://www.cdc.gov/physical-activity-basics/benefits/index.html',
              ].map((href, i) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noreferrer" className={textLink}>
                    {t.sources[i]}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
        <RelatedArticles current="/blog/stop-scrolling-start-moving" locale={locale} title={BREATHING[locale].moreTitle} />
        <div className="mt-10 flex flex-wrap gap-6">
          <Link to="/" className={textLink}>
            {m.back_home()}
          </Link>
        </div>
      </main>
      <Footer />
      <ScrollPlant target={article} label={t.progress} />
    </>
  )
}
