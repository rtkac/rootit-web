import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef } from 'react'

import { AppClip } from '#/components/blog/app-clip'
import { ARTICLE } from '#/components/blog/doomscrolling-text'
import { ScrollPlant } from '#/components/blog/scroll-plant'
import { StoreQr } from '#/components/blog/store-qr'
import { Footer } from '#/components/site/footer'
import { Nav } from '#/components/site/nav'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#/components/ui/accordion'
import { pageHead } from '#/lib/head'
import { useLocale } from '#/lib/locale'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'
import { getLocale, localizeHref } from '#/paraglide/runtime'

const PATH = '/blog/how-to-stop-doomscrolling'
const PUBLISHED = '2026-12-18'

// In the order of the text's `ideas`. `to` stays empty until that article is written; then the whole card turns into a link.
const CARDS: {
  icon: string
  color: string
  to?:
    | '/blog/stop-scrolling-start-moving'
    | '/blog/how-to-focus-and-stop-scrolling'
    | '/blog/stop-scrolling-start-breathing'
    | '/blog/stop-scrolling-start-reading'
}[] = [
  { icon: 'walk', color: 'bg-butter', to: '/blog/stop-scrolling-start-moving' },
  { icon: 'focus', color: 'bg-peach', to: '/blog/how-to-focus-and-stop-scrolling' },
  { icon: 'meditate', color: 'bg-lilac', to: '/blog/stop-scrolling-start-breathing' },
  { icon: 'reading', color: 'bg-sky', to: '/blog/stop-scrolling-start-reading' },
  { icon: 'winddown', color: 'bg-mint' },
  { icon: 'call', color: 'bg-butter' },
  { icon: 'practice', color: 'bg-peach' },
]

export const Route = createFileRoute('/blog/how-to-stop-doomscrolling')({
  head: () => {
    const locale = getLocale()
    const t = ARTICLE[locale]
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

const h2 = 'mt-14 heading-4'
const p = 'mt-4 title-2 font-normal text-muted'

const paragraphs = (body: string[]) =>
  body.map((text) => (
    <p key={text} className={p}>
      {text}
    </p>
  ))

function Page() {
  const article = useRef<HTMLElement>(null)
  const locale = useLocale()
  const t = ARTICLE[locale]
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
          {paragraphs(t.intro)}

          <h2 className={h2}>{t.what.title}</h2>
          {paragraphs(t.what.body)}

          <h2 className={h2}>{t.why.title}</h2>
          {paragraphs(t.why.body)}

          <h2 className={h2}>{t.how.title}</h2>
          <p className={p}>{t.how.lead}</p>
          <ul className="mt-4 list-disc space-y-3 pl-5 title-2 font-normal text-muted marker:text-forest">
            {t.how.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <p className={p}>{t.how.after}</p>

          <h2 className={h2}>{t.living.title}</h2>
          <p className={p}>{t.living.lead}</p>
          <ul className="mt-6 flex flex-col gap-4">
            {t.ideas.map(([title, text], i) => {
              const card = CARDS[i]
              return (
                <li
                  key={title}
                  className={`relative flex gap-4 rounded-3xl p-6 ${card.color} ${card.to ? 'transition-transform hover:-translate-y-0.5 active:translate-y-0' : ''}`}
                >
                  <img src={`/img/icons/${card.icon}.svg`} alt="" width={56} height={56} loading="lazy" className="size-14 shrink-0" />
                  <div>
                    <h3 className="heading-6">{title}</h3>
                    <p className="mt-2 body-3 text-muted">{text}</p>
                    {card.to && (
                      // The link is stretched over the card, so a click anywhere on it opens the article.
                      <Link
                        to={card.to}
                        className="mt-3 inline-block button-sm text-forest underline underline-offset-4 after:absolute after:inset-0 after:rounded-3xl"
                      >
                        {t.living.readGuide}
                      </Link>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>

          <h2 className={h2}>{t.earn.title}</h2>
          {paragraphs(t.earn.body)}
          <AppClip locale={locale} {...t.clip} />
          <StoreQr />

          <h2 className={h2}>{t.week.title}</h2>
          {paragraphs(t.week.body)}

          <h2 className={h2}>{t.faqTitle}</h2>
          <Accordion type="single" collapsible className="mt-6 flex flex-col gap-2">
            {t.faq.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger>{q}</AccordionTrigger>
                <AccordionContent>{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </article>
        <Link to="/" className="mt-10 inline-block button-sm text-forest underline underline-offset-4">
          {m.back_home()}
        </Link>
      </main>
      <Footer />
      <ScrollPlant target={article} label={t.progress} />
    </>
  )
}
