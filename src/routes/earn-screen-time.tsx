import { CheckIcon, XIcon } from '@phosphor-icons/react'
import { createFileRoute, Link } from '@tanstack/react-router'

import { RelatedArticles } from '#/components/blog/related-articles'
import { StoreQr } from '#/components/blog/store-qr'
import { BREATHING } from '#/components/blog/breathing-text'
import { icon } from '#/components/demo/data'
import { DayBuilder } from '#/components/earn/day-builder'
import { EARN } from '#/components/earn/earn-text'
import { Footer } from '#/components/site/footer'
import { Nav } from '#/components/site/nav'
import { StoreButton } from '#/components/site/store-button'
import { Tagline } from '#/components/site/tagline'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#/components/ui/accordion'
import { pageHead } from '#/lib/head'
import { useLocale } from '#/lib/locale'
import { articleSchema } from '#/lib/schema'
import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'

const PATH = '/earn-screen-time'
const PUBLISHED = '2026-12-23'
const STEPS = ['lock', 'walk', 'unlock']
const GUIDES = [
  { to: '/blog/stop-scrolling-start-reading', art: 'reading' },
  { to: '/blog/stop-scrolling-start-moving', art: 'walk' },
  { to: '/blog/stop-scrolling-start-breathing', art: 'breathe' },
  { to: '/blog/how-to-focus-and-stop-scrolling', art: 'focus' },
] as const

export const Route = createFileRoute('/earn-screen-time')({
  head: () => {
    const t = EARN[getLocale()]
    return {
      ...pageHead(PATH, `${t.metaTitle} | Rootit`, t.description),
      scripts: articleSchema({ path: PATH, title: t.title, description: t.description, published: PUBLISHED, faq: t.faq }),
    }
  },
  component: Page,
})

const h2 = 'heading-4 text-balance'
const p = 'mt-4 title-2 font-normal text-pretty text-muted'
const section = 'mt-16'

const paragraphs = (body: string[]) =>
  body.map((text) => (
    <p key={text} className={p}>
      {text}
    </p>
  ))

const Art = ({ name, className }: { name: string; className: string }) => (
  <img src={icon(name)} alt="" width={56} height={56} loading="lazy" className={className} />
)

function Page() {
  const locale = useLocale()
  const t = EARN[locale]
  // Today first, then tomorrow's plan, standing upright (public/img/earn-hero-{locale}-{width}.webp).
  const hero = `/img/earn-hero-${locale}`

  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-[680px] px-6 pt-28 pb-16">
        <article>
          <header className="flex flex-col items-center gap-6 text-center">
            <h1 className="heading-3 text-balance md:heading-2">{t.title}</h1>
            <p className="title-2 font-normal text-pretty text-muted">{t.answer}</p>
            <div className="flex flex-col items-center gap-3">
              <StoreButton />
              <p className="caption-5 text-muted">{m.hero_note()}</p>
            </div>
            <img
              src={`${hero}-568.webp`}
              srcSet={`${hero}-568.webp 568w, ${hero}-1136.webp 1136w`}
              sizes="(min-width: 616px) 568px, 100vw"
              alt={t.heroAlt}
              width={1136}
              height={1094}
              fetchPriority="high"
              className="w-full max-w-[568px]"
            />
          </header>

          <section className={section}>
            <h2 className={h2}>{t.what.title}</h2>
            {paragraphs(t.what.body)}
          </section>

          <section className={section}>
            <h2 className={h2}>{t.how.title}</h2>
            <p className={p}>{t.how.lead}</p>
            <ol className="mt-6 flex flex-col gap-2">
              {t.how.steps.map(([title, text], i) => (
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

          <section className={section}>
            <h2 className={h2}>{t.day.title}</h2>
            <p className={p}>{t.day.lead}</p>
            <DayBuilder key={locale} locale={locale} text={t.day} />
            <p className="mt-4 caption-5 text-muted">{t.day.note}</p>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.limits.title}</h2>
            {paragraphs(t.limits.body)}
          </section>

          <Tagline lines={t.tagline} className="min-h-0 px-0 py-24" />

          <section>
            <h2 className={h2}>{t.fit.title}</h2>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {[
                { title: t.fit.yesTitle, items: t.fit.yes, color: 'bg-mint', Icon: CheckIcon },
                { title: t.fit.noTitle, items: t.fit.no, color: 'bg-peach', Icon: XIcon },
              ].map(({ title, items, color, Icon }) => (
                <div key={title} className={`rounded-3xl p-6 ${color}`}>
                  <h3 className="title-3">{title}</h3>
                  <ul className="mt-4 flex flex-col gap-3">
                    {items.map((item) => (
                      <li key={item} className="flex gap-2 body-3">
                        <Icon weight="bold" aria-hidden className="mt-1 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className={section}>
            <h2 className={h2}>{t.guides.title}</h2>
            <p className={p}>{t.guides.lead}</p>
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {GUIDES.map(({ to, art }, i) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="flex h-full flex-col items-center gap-3 rounded-3xl border border-line bg-surface p-4 text-center transition-colors hover:bg-raised"
                  >
                    <Art name={art} className="size-12" />
                    <span className="title-4 text-balance">{t.guides.links[i]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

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

          {/* The same call to action as at the top, with the code to scan from a computer. */}
          <StoreQr />
        </article>

        <RelatedArticles current={PATH} locale={locale} title={BREATHING[locale].moreTitle} />
        <Link to="/" className="mt-10 inline-block button-sm text-forest underline underline-offset-4">
          {m.back_home()}
        </Link>
      </main>
      <Footer />
    </>
  )
}
