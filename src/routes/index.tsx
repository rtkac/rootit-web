import { ArrowRightIcon } from '@phosphor-icons/react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Demo } from '#/components/demo/demo'
import { Footer } from '#/components/site/footer'
import { Garden } from '#/components/site/garden'
import { HeroVisual } from '#/components/site/hero-visual'
import { Nav } from '#/components/site/nav'
import { QrCode } from '#/components/site/qr-code'
import { Reveal } from '#/components/site/reveal'
import { RollingHeadline } from '#/components/site/rolling-headline'
import { Shop } from '#/components/site/shop'
import { StoreButton } from '#/components/site/store-button'
import { Tagline } from '#/components/site/tagline'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#/components/ui/accordion'
import { pageHead } from '#/lib/head'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'

const faq = () =>
  [
    [m.q1(), m.a1()],
    [m.q2(), m.a2()],
    [m.q3(), m.a3()],
    [m.q4(), m.a4()],
    [m.q5(), m.a5()],
    [m.q6(), m.a6()],
    [m.q10(), m.a10()],
    [m.q7(), m.a7()],
    [m.q8(), m.a8()],
    [m.q9(), m.a9()],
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
            {
              '@type': 'MobileApplication',
              name: 'Rootit',
              operatingSystem: 'iOS 18',
              applicationCategory: 'LifestyleApplication',
              url: SITE.url,
              description: m.meta_description(),
            },
            {
              '@type': 'FAQPage',
              mainEntity: faq().map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
})

const title = 'heading-3 mx-auto max-w-[680px] text-center md:heading-2'
const card = 'rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 hover:rotate-0'
const section = 'mx-auto max-w-5xl px-6 py-16 md:py-24'
const TILTS = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1']

function Home() {
  const benefits = [
    { icon: '/img/icons/coin.svg', color: 'bg-butter', title: m.b1_title(), body: m.b1_body() },
    { icon: '/img/icons/focus.svg', color: 'bg-peach', title: m.b2_title(), body: m.b2_body() },
    { icon: '/img/rootit_plant_stage_5.png', color: 'bg-mint', title: m.b3_title(), body: m.b3_body() },
    { icon: '/img/icons/sunrise.svg', color: 'bg-lilac', title: m.b4_title(), body: m.b4_body() },
  ]
  const steps = [
    { icon: 'lock', color: 'bg-sky', title: m.s1_title(), body: m.s1_body() },
    { icon: 'walk', color: 'bg-butter', title: m.s2_title(), body: m.s2_body() },
    { icon: 'unlock', color: 'bg-mint', title: m.s3_title(), body: m.s3_body() },
  ]
  const trial = [
    [m.today(), m.today_body()],
    [m.day2(), m.day2_body()],
    [m.day3(), m.day3_body()],
  ]
  return (
    <>
      <Nav />
      <main id="main" className="overflow-x-clip">
        <section className="relative bg-[radial-gradient(80%_60%_at_50%_0%,var(--color-mint)_0%,transparent_100%)] pt-32 md:pt-36">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 pb-6 text-center">
            <RollingHeadline />
            <p className="max-w-[500px] body-3 text-muted md:text-lg md:leading-7">{m.hero_sub()}</p>
            <div className="mt-2 flex flex-col items-center gap-3">
              <StoreButton />
              <p className="caption-5 text-muted">{m.hero_note()}</p>
            </div>
          </div>
          <HeroVisual />
        </section>

        <div className="relative bg-background">
          <Tagline />
        </div>

        <section className={section}>
          <Reveal className="flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4">
              <h2 className={title}>{m.problem_title()}</h2>
              <p className="max-w-[680px] text-center title-2 text-muted">{m.problem_body()}</p>
            </div>
            <h3 className="text-center heading-4">{m.benefits_title()}</h3>
            <ul className="grid w-full gap-4 sm:grid-cols-2">
              {benefits.map((b, i) => (
                <li key={b.title} className={`${card} ${b.color} ${TILTS[i % 2]}`}>
                  <img src={b.icon} alt="" width={64} height={64} loading="lazy" className="size-16" />
                  <h4 className="mt-4 heading-5">{b.title}</h4>
                  <p className="mt-2 body-3 text-muted">{b.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="how" className={section}>
          <Reveal className="flex flex-col gap-10">
            <h2 className={title}>{m.how_title()}</h2>
            <ol className="grid gap-4 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.title} className={`${card} ${step.color} ${TILTS[i]}`}>
                  <div className="flex items-center justify-between">
                    <img src={`/img/icons/${step.icon}.svg`} alt="" width={80} height={80} loading="lazy" className="size-20" />
                    <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-surface heading-5">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 heading-5">{step.title}</h3>
                  <p className="mt-2 body-3 text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section id="demo" className="mx-auto max-w-5xl px-2 py-16 sm:px-6">
          <Reveal className="flex flex-col items-center gap-10 rounded-4xl bg-mint px-2 py-12 sm:px-6">
            <div className="flex flex-col items-center gap-4 px-4">
              <h2 className={title}>{m.demo_title()}</h2>
              <p className="max-w-[560px] text-center body-3 text-muted">{m.demo_body()}</p>
            </div>
            <div className="w-full">
              <Demo />
            </div>
          </Reveal>
        </section>

        <section id="plant" className={section}>
          <Reveal className="flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4">
              <h2 className={title}>{m.shop_title()}</h2>
              <p className="max-w-[560px] text-center body-3 text-muted">{m.shop_body()}</p>
            </div>
            <Shop />
          </Reveal>
        </section>

        <section className={section}>
          <Reveal className="flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4">
              <h2 className={title}>{m.trial_title()}</h2>
              <p className="max-w-[560px] text-center body-3 text-muted">{m.trial_body()}</p>
            </div>
            <ol className="grid w-full gap-4 md:grid-cols-3">
              {trial.map(([when, body]) => (
                <li key={when} className="rounded-3xl border border-line bg-surface p-6">
                  <h3 className="heading-5 text-ember">{when}</h3>
                  <p className="mt-2 body-3 text-muted">{body}</p>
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

        <section className="mx-auto max-w-3xl px-6 pb-8">
          <Reveal>
            <Link
              to="/blog/how-to-stop-doomscrolling"
              className="group flex flex-col gap-4 rounded-3xl bg-lilac p-6 transition-transform duration-500 ease-out-soft hover:-translate-y-1 active:translate-y-0 sm:flex-row sm:items-center sm:gap-6"
            >
              <img src="/img/icons/winddown.svg" alt="" width={80} height={80} loading="lazy" className="size-20 shrink-0" />
              <div>
                <h2 className="heading-5">{m.guide_title()}</h2>
                <p className="mt-2 body-3 text-muted">{m.guide_body()}</p>
                <span className="mt-3 inline-flex items-center gap-2 button-sm text-forest">
                  {m.guide_link()}
                  <ArrowRightIcon
                    aria-hidden
                    weight="bold"
                    className="transition-transform duration-500 ease-out-soft group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        </section>

        <section className="mx-auto max-w-5xl px-2 py-16 sm:px-6">
          <Reveal className="flex flex-col items-center gap-6 overflow-hidden rounded-4xl bg-sky px-6 pt-16 pb-8 text-center">
            <h2 className={title}>{m.final_title()}</h2>
            <p className="max-w-[560px] title-2 text-muted">{m.final_body()}</p>
            <StoreButton />
            <p className="body-6 text-muted">{m.hero_note()}</p>
            {/* Desktop only: a phone cannot scan its own screen, and has the button above. */}
            <div className="hidden flex-col items-center gap-3 md:flex">
              <QrCode className="size-32" />
              <p className="max-w-[320px] caption-2 text-muted">{SITE.appStoreUrl ? m.qr_scan() : m.qr_soon()}</p>
            </div>
            <Garden />
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  )
}
