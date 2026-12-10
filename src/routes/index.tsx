import { createFileRoute } from '@tanstack/react-router'
import { CoinsIcon, HandPeaceIcon, HourglassIcon, PlantIcon } from '@phosphor-icons/react'

import { Demo } from '#/components/demo/demo'
import { Footer } from '#/components/site/footer'
import { HeroVisual } from '#/components/site/hero-visual'
import { Nav } from '#/components/site/nav'
import { Reveal } from '#/components/site/reveal'
import { RollingHeadline } from '#/components/site/rolling-headline'
import { StoreButton } from '#/components/site/store-button'
import { Tagline } from '#/components/site/tagline'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#/components/ui/accordion'
import { pageHead } from '#/lib/head'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'

const faq = () => [
  [m.q1(), m.a1()], [m.q2(), m.a2()], [m.q3(), m.a3()], [m.q4(), m.a4()], [m.q5(), m.a5()],
  [m.q6(), m.a6()], [m.q7(), m.a7()], [m.q8(), m.a8()], [m.q9(), m.a9()],
] as const

export const Route = createFileRoute('/')({
  head: () => ({
    ...pageHead('/'),
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'MobileApplication', name: 'Rootit', operatingSystem: 'iOS 18', applicationCategory: 'LifestyleApplication', url: SITE.url, description: m.meta_description() },
            { '@type': 'FAQPage', mainEntity: faq().map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
          ],
        }),
      },
    ],
  }),
  component: Home,
})

const title = 'heading-3 mx-auto max-w-[680px] text-center md:heading-2'
const card = 'rounded-2xl border border-line bg-surface p-6'
const section = 'mx-auto max-w-5xl px-6 py-16 md:py-24'

function Home() {
  const benefits = [
    { Icon: CoinsIcon, title: m.b1_title(), body: m.b1_body() },
    { Icon: HourglassIcon, title: m.b2_title(), body: m.b2_body() },
    { Icon: PlantIcon, title: m.b3_title(), body: m.b3_body() },
    { Icon: HandPeaceIcon, title: m.b4_title(), body: m.b4_body() },
  ]
  const steps = [
    [m.s1_title(), m.s1_body()],
    [m.s2_title(), m.s2_body()],
    [m.s3_title(), m.s3_body()],
  ]
  const trial = [
    [m.today(), m.today_body()],
    [m.day2(), m.day2_body()],
    [m.day3(), m.day3_body()],
  ]
  return (
    <>
      <Nav />
      <main id="main">
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-32 pb-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="mx-auto flex max-w-[680px] flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <RollingHeadline />
            <p className="title-2 max-w-[560px]">{m.hero_tagline()}</p>
            <p className="body-3 max-w-[560px] text-muted">{m.hero_sub()}</p>
            <div className="flex flex-col items-center gap-3 lg:items-start">
              <StoreButton />
              <p className="body-6 text-muted">{m.hero_note()}</p>
              <a href="#demo" className="button-sm rounded-lg py-2 text-mint underline underline-offset-4">
                {m.hero_try()}
              </a>
            </div>
          </div>
          <HeroVisual />
        </section>

        <Tagline />

        <section className={section}>
          <Reveal className="flex flex-col items-center gap-4">
            <h2 className={title}>{m.problem_title()}</h2>
            <p className="title-2 max-w-[680px] text-center text-muted">{m.problem_body()}</p>
          </Reveal>
        </section>

        <section className={section}>
          <Reveal className="flex flex-col gap-10">
            <h2 className={title}>{m.benefits_title()}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {benefits.map(({ Icon, ...b }) => (
                <li key={b.title} className={card}>
                  <Icon aria-hidden weight="duotone" className="size-8 text-mint" />
                  <h3 className="heading-6 mt-6">{b.title}</h3>
                  <p className="body-3 mt-2 text-muted">{b.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="how" className={section}>
          <Reveal className="flex flex-col gap-10">
            <h2 className={title}>{m.how_title()}</h2>
            <ol className="grid gap-4 md:grid-cols-3">
              {steps.map(([name, body], i) => (
                <li key={name} className={card}>
                  <span aria-hidden className="button-md flex size-10 items-center justify-center rounded-lg bg-raised text-lime">
                    {i + 1}
                  </span>
                  <h3 className="heading-6 mt-6">{name}</h3>
                  <p className="body-3 mt-2 text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section id="demo" className={section}>
          <Reveal className="flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4">
              <h2 className={title}>{m.demo_title()}</h2>
              <p className="body-3 max-w-[560px] text-center text-muted">{m.demo_body()}</p>
            </div>
            <div className="w-full">
              <Demo />
            </div>
          </Reveal>
        </section>

        <section className={section}>
          <Reveal className="flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4">
              <h2 className={title}>{m.trial_title()}</h2>
              <p className="body-3 max-w-[560px] text-center text-muted">{m.trial_body()}</p>
            </div>
            <ol className="grid w-full gap-4 md:grid-cols-3">
              {trial.map(([when, body]) => (
                <li key={when} className={card}>
                  <h3 className="heading-6 text-amber">{when}</h3>
                  <p className="body-3 mt-2 text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-6 py-16 md:py-24">
          <Reveal className="flex flex-col gap-10">
            <h2 className={title}>{m.faq_title()}</h2>
            <Accordion type="single" collapsible className="flex flex-col gap-2">
              {faq().map(([q, a]) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger>{q}</AccordionTrigger>
                  <AccordionContent>{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </section>

        <section className={section}>
          <Reveal className="flex flex-col items-center gap-6 rounded-3xl border border-line bg-surface px-6 py-16 text-center">
            <img src="/img/rootit_plant_stage_5.png" alt="" width={160} height={160} loading="lazy" className="size-40" />
            <h2 className={title}>{m.final_title()}</h2>
            <p className="title-2 max-w-[560px] text-muted">{m.final_body()}</p>
            <StoreButton />
            <p className="body-6 text-muted">{m.hero_note()}</p>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  )
}
